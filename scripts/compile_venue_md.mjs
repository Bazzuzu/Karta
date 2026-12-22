#!/usr/bin/env node
/**
 * Compiles human-readable base_context.md (Source of Truth, ADR-0009 / ADR-0014)
 * into base_context.json and runs strict validation via scripts/validate_venue.mjs.
 *
 * Automatically strips:
 * - HTML comments <!-- ... -->
 * - Entire "## Internal TODO" section (never leaks into JSON or llms.txt)
 *
 * INTENTIONAL ANONYMIZATION (ADR-0012 / ADR-0015):
 * Do NOT restore restaurant name, address, phone, or external links into compiled
 * llms.txt / AI handoff text. External LLMs use web search if they identify a venue.
 *
 * Also fails fast on:
 * - Legacy "verified=true" lines with uncertainty markers
 * - References to "телефон" inside AI-visible schedule/logistics/offers/items fields
 * - MenuOffer entries with empty rendered dish composition
 * - Optional `--check-txt <llms.txt>` post-build audit on the rendered .txt file
 *
 * Usage:
 *   node scripts/compile_venue_md.mjs <base_context.md> [output_base_context.json] [--check-txt <llms.txt>]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const DAYS = new Set(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
const DOGS_ALLOWED = new Set(["inside", "terrace_only", "no", "unknown"]);
const MENU_COVERAGE = new Set(["partial", "full_food_partial_drinks", "full"]);
const LLMS_WARN_BYTES = 30 * 1024;
const LLMS_MAX_BYTES = 45 * 1024;
const UNCERTAINTY_RE = /(?:^|[^\p{L}])(или|вероятно|может|уточн\p{L}*)(?:[^\p{L}]|$)/iu;

function stripTicks(s) {
  const t = s.trim();
  if (t.startsWith("`") && t.endsWith("`") && t.length >= 2) return t.slice(1, -1);
  return t;
}

function parseBool(s, lineNo) {
  const v = s.trim().toLowerCase();
  if (v === "да" || v === "true" || v === "yes") return true;
  if (v === "нет" || v === "false" || v === "no") return false;
  if (v === "неизвестно" || v === "null" || v === "—" || v === "-") return null;
  throw new Error(`Line ${lineNo}: expected да/нет/неизвестно/null, got "${s}"`);
}

function parseNullableText(s) {
  const t = s.trim();
  if (t === "" || t === "—" || t === "null") return null;
  return t;
}

function parsePrice(s, lineNo, allowNull = false) {
  const raw = s.trim();
  if (allowNull && /^(уточнить в карте|уточнить|check card|null|—|-)$/i.test(raw)) {
    return null;
  }
  const cleaned = raw.replace("€", "").trim().replace(",", ".");
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Line ${lineNo}: invalid price "${s}"`);
  }
  return n;
}

function parseInlineList(s) {
  const t = s.trim();
  if (t === "" || t === "—" || t === "none" || t === "[]") return [];
  return t
    .split(",")
    .map((x) => stripTicks(x))
    .filter((x) => x.length > 0 && x !== "—");
}

function parseSlots(s, lineNo) {
  const t = s.trim();
  if (t === "" || t === "—" || t.toLowerCase() === "выходной" || t.toLowerCase() === "closed") {
    return [];
  }
  return t.split(";").map((part) => {
    const p = part.trim();
    const m = p.match(/^(\d{2}:\d{2})[–-](\d{2}:\d{2})(?:\s+\((.+)\))?$/);
    if (!m) {
      throw new Error(`Line ${lineNo}: invalid time slot "${p}" (expected "HH:MM–HH:MM" or "HH:MM–HH:MM (Label)")`);
    }
    const slot = { start: m[1], end: m[2] };
    if (m[3]) slot.label = m[3];
    return slot;
  });
}

function parseKeyValue(line) {
  const m = line.match(/^-\s+\*\*([^*:]+):\*\*\s*(.*)$/);
  if (!m) return null;
  return { key: m[1].trim(), value: m[2].trim() };
}

function stripHtmlComments(text) {
  // Preserve line count so error line numbers remain accurate
  return text.replace(/<!--[\s\S]*?-->/g, (match) => match.replace(/[^\n]/g, ""));
}

function compileMarkdown(mdText) {
  const cleanedText = stripHtmlComments(mdText);
  const lines = cleanedText.split(/\r?\n/);

  const venue = {
    id: "",
    slug: "",
    name: "",
    timezone: "",
    menu_language: "",
    content_language: "",
    menu_coverage: "partial",
    schedule: {
      weekly: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
      kitchen_last_order_minutes_before_close: null,
      holiday_notes: null,
    },
    logistics: {
      address: null,
      phone: null,
      geo: null,
      price_range: null,
      reservations_policy: null,
      wheelchair_accessible: null,
      wifi: null,
      source_menu_url: null,
      terrace: null,
      high_chairs: null,
      dogs_allowed: "unknown",
      card_payment: null,
      takeaway: null,
      delivery: null,
      parking: null,
      notes: null,
    },
    story: "",
    last_updated_at: "",
  };
  const offers = [];
  const items = [];

  let section = null;
  let currentCategory = null;
  let currentOffer = null;
  let currentItem = null;
  let currentListKey = null;
  let currentGroup = null;

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1;
    const raw = lines[i];
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith(">")) continue;

    // Top-level title = venue name
    if (trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      venue.name = trimmed.slice(2).trim();
      continue;
    }

    // Major sections
    if (trimmed.startsWith("## ")) {
      const h = trimmed.slice(3).trim();
      currentOffer = null;
      currentItem = null;
      currentListKey = null;
      currentGroup = null;
      if (h.startsWith("Internal TODO")) section = "internal_todo";
      else if (h.startsWith("Паспорт")) section = "passport";
      else if (h.startsWith("Расписание")) section = "schedule";
      else if (h.startsWith("Логистика")) section = "logistics";
      else if (h.startsWith("Спецпредложения")) section = "offers";
      else if (h.startsWith("Меню")) section = "menu";
      else section = "other";
      continue;
    }

    // Strictly skip Internal TODO section (never emitted to JSON or llms.txt)
    if (section === "internal_todo") continue;

    // Offer or Menu Category heading
    if (trimmed.startsWith("### ")) {
      const h = trimmed.slice(4).trim();
      currentListKey = null;
      currentGroup = null;
      currentItem = null;
      if (section === "offers") {
        const m = h.match(/^(.+?)\s+\(`([^`]+)`\)\s+·\s+(.+)$/);
        if (!m) {
          throw new Error(`Line ${lineNo}: invalid offer header "${h}" (expected "Name (\`id\`) · 13.00 €")`);
        }
        currentOffer = {
          id: m[2].trim(),
          name: m[1].trim(),
          price: parsePrice(m[3], lineNo),
          selection_mode: null,
          included_groups: [],
          includes_extras: [],
          availability_rules: { status: null, days: [], time_slots: [], excluded_holidays: [], notes: null },
        };
        offers.push(currentOffer);
      } else if (section === "menu") {
        currentCategory = h;
      }
      continue;
    }

    // MenuItem heading
    if (trimmed.startsWith("#### ") && section === "menu") {
      if (!currentCategory) throw new Error(`Line ${lineNo}: menu item appears before any ### category heading`);
      const h = trimmed.slice(5).trim();
      const m = h.match(/^(?:№([^\s—]+)\s+—\s+)?(.+?)\s+·\s+(.+?)\s+\(`([^`]+)`\)$/);
      if (!m) {
        throw new Error(`Line ${lineNo}: invalid menu item header "${h}" (expected "[№N — ]Name · 7.95 € (\`id\`)")`);
      }
      currentListKey = null;
      currentItem = {
        id: m[4].trim(),
        dish_number: m[1] ? m[1].trim() : null,
        category: currentCategory,
        name_original: m[2].trim(),
        price: parsePrice(m[3], lineNo, true),
        venue_facts: [],
        allergens: { contains: [], verified_free: [], notes: null },
      };
      items.push(currentItem);
      continue;
    }

    // Nested list lines (4+ spaces)
    if (/^\s{4}-\s+/.test(raw) && section === "offers" && currentGroup) {
      currentGroup.options_text.push(raw.replace(/^\s+-\s+/, "").trim());
      continue;
    }
    if (/^\s{2}-\s+/.test(raw)) {
      const content = raw.replace(/^\s+-\s+/, "").trim();
      if (section === "menu" && currentItem && currentListKey === "venue_facts") {
        currentItem.venue_facts.push(content);
        continue;
      }
      if (section === "menu" && currentItem && currentListKey === "ingredients") {
        const segs = content.split("|").map((s) => s.trim());
        const ing = { name: segs[0], source: "" };
        let sawLegacyVerifiedTrue = false;
        for (const seg of segs.slice(1)) {
          if (seg === "verified=true") {
            sawLegacyVerifiedTrue = true;
            if (UNCERTAINTY_RE.test(content)) {
              throw new Error(`Line ${lineNo}: false verified=true with uncertainty marker in "${content}"`);
            }
            throw new Error(`Line ${lineNo}: legacy "verified=true" is deprecated (ADR-0014) — use source=menu_card, source=ai_typical, or source=owner_confirmed`);
          } else if (seg === "verified=false") {
            throw new Error(`Line ${lineNo}: legacy "verified=false" is deprecated (ADR-0014) — use source=ai_typical`);
          } else if (seg.startsWith("source=")) {
            ing.source = seg.slice("source=".length).trim();
          } else if (seg.startsWith("components=")) {
            ing.components = seg
              .slice("components=".length)
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean);
          } else if (seg.startsWith("notes=")) {
            ing.notes = seg.slice("notes=".length).trim() || null;
          }
        }
        if (!ing.source && !sawLegacyVerifiedTrue) {
          throw new Error(`Line ${lineNo}: ingredient missing required source=menu_card|ai_typical|owner_confirmed in "${content}"`);
        }
        if (ing.source === "owner_confirmed" && UNCERTAINTY_RE.test(content)) {
          throw new Error(`Line ${lineNo}: false owner_confirmed with uncertainty marker in "${content}"`);
        }
        if (!currentItem.ingredients) currentItem.ingredients = [];
        currentItem.ingredients.push(ing);
        continue;
      }
      if (section === "offers" && currentOffer && currentListKey === "includes_extras") {
        currentOffer.includes_extras.push(content);
        continue;
      }
      if (section === "offers" && currentOffer && currentListKey === "included_groups") {
        const parts = content.split("|").map((p) => p.trim());
        const labelMatch = parts[0].match(/^\*\*(.+)\*\*$/);
        if (!labelMatch) throw new Error(`Line ${lineNo}: invalid included group "${content}"`);
        const g = { label: labelMatch[1].trim(), item_ids: [], options_text: [] };
        for (const p of parts.slice(1)) {
          if (p.startsWith("pick_count:")) {
            const pc = Number(p.slice("pick_count:".length).trim());
            if (!Number.isInteger(pc) || pc < 1) throw new Error(`Line ${lineNo}: invalid pick_count "${p}"`);
            g.pick_count = pc;
          } else if (p.startsWith("item_ids:")) {
            g.item_ids = parseInlineList(p.slice("item_ids:".length));
          } else if (p.startsWith("unlinked_options:")) {
            const ul = parseInlineList(p.slice("unlinked_options:".length));
            if (ul.length > 0) g.unlinked_options = ul;
          }
        }
        currentOffer.included_groups.push(g);
        currentGroup = g;
        continue;
      }
    }

    // Top-level bullet key-values
    const kv = parseKeyValue(trimmed);
    if (!kv) {
      throw new Error(`Line ${lineNo}: unrecognized line "${trimmed}"`);
    }

    if (section === "passport") {
      if (kv.key === "id") venue.id = stripTicks(kv.value);
      else if (kv.key === "slug") venue.slug = stripTicks(kv.value);
      else if (kv.key === "timezone") venue.timezone = stripTicks(kv.value);
      else if (kv.key === "menu_language") venue.menu_language = stripTicks(kv.value);
      else if (kv.key === "content_language") venue.content_language = stripTicks(kv.value);
      else if (kv.key === "menu_coverage") {
        const mc = stripTicks(kv.value);
        if (!MENU_COVERAGE.has(mc)) {
          throw new Error(`Line ${lineNo}: invalid menu_coverage "${mc}" (expected partial|full_food_partial_drinks|full)`);
        }
        venue.menu_coverage = mc;
      }
      else if (kv.key === "last_updated_at") venue.last_updated_at = stripTicks(kv.value);
      else if (kv.key === "story") venue.story = kv.value;
      else throw new Error(`Line ${lineNo}: unknown passport field "${kv.key}"`);
    } else if (section === "schedule") {
      const dayMatch = kv.key.match(/\(`([a-z]{3})`\)/);
      if (dayMatch && DAYS.has(dayMatch[1])) {
        venue.schedule.weekly[dayMatch[1]] = parseSlots(kv.value, lineNo);
      } else if (kv.key === "kitchen_last_order_minutes_before_close") {
        const v = kv.value.trim();
        venue.schedule.kitchen_last_order_minutes_before_close = v === "null" || v === "—" ? null : Number(v);
      } else if (kv.key === "holiday_notes") {
        venue.schedule.holiday_notes = parseNullableText(kv.value);
      } else {
        throw new Error(`Line ${lineNo}: unknown schedule field "${kv.key}"`);
      }
    } else if (section === "logistics") {
      if (["terrace", "high_chairs", "card_payment", "takeaway", "delivery"].includes(kv.key)) {
        venue.logistics[kv.key] = parseBool(kv.value, lineNo);
      } else if (kv.key === "dogs_allowed") {
        const dv = stripTicks(kv.value);
        if (!DOGS_ALLOWED.has(dv)) {
          throw new Error(`Line ${lineNo}: invalid dogs_allowed "${dv}" (expected inside|terrace_only|no|unknown)`);
        }
        venue.logistics.dogs_allowed = dv;
      } else if (kv.key === "geo") {
        const gv = kv.value.trim();
        if (gv === "—" || gv === "null" || gv === "") {
          venue.logistics.geo = null;
        } else {
          try {
            venue.logistics.geo = JSON.parse(stripTicks(gv));
          } catch (err) {
            throw new Error(`Line ${lineNo}: invalid geo JSON (${err.message})`);
          }
        }
      } else if (["parking", "notes", "address", "phone", "price_range", "reservations_policy", "wheelchair_accessible", "wifi", "source_menu_url"].includes(kv.key)) {
        venue.logistics[kv.key] = parseNullableText(stripTicks(kv.value));
      } else {
        throw new Error(`Line ${lineNo}: unknown logistics field "${kv.key}"`);
      }
    } else if (section === "offers" && currentOffer) {
      currentListKey = null;
      currentGroup = null;
      if (kv.key === "selection_mode") currentOffer.selection_mode = parseNullableText(stripTicks(kv.value));
      else if (kv.key === "availability") currentOffer.availability_rules.status = parseNullableText(stripTicks(kv.value));
      else if (kv.key === "days") currentOffer.availability_rules.days = parseInlineList(kv.value);
      else if (kv.key === "time_slots") currentOffer.availability_rules.time_slots = parseSlots(kv.value, lineNo);
      else if (kv.key === "excluded_holidays") currentOffer.availability_rules.excluded_holidays = parseInlineList(kv.value);
      else if (kv.key === "notes") currentOffer.availability_rules.notes = parseNullableText(kv.value);
      else if (kv.key === "includes_extras") {
        if (kv.value === "") currentListKey = "includes_extras";
        else if (kv.value !== "—") currentOffer.includes_extras = parseInlineList(kv.value);
      } else if (kv.key === "included_groups") {
        if (kv.value === "") currentListKey = "included_groups";
      } else {
        throw new Error(`Line ${lineNo}: unknown offer field "${kv.key}"`);
      }
    } else if (section === "menu" && currentItem) {
      currentListKey = null;
      if (kv.key === "display_name") {
        currentItem.display_name = parseNullableText(kv.value);
      } else if (kv.key === "source") {
        currentItem.source = parseNullableText(stripTicks(kv.value));
      } else if (kv.key === "venue_facts") {
        if (kv.value === "") currentListKey = "venue_facts";
        else if (kv.value !== "—") currentItem.venue_facts = [kv.value];
      } else if (kv.key === "highlight_story") {
        currentItem.highlight_story = parseNullableText(kv.value);
      } else if (kv.key === "description_source") {
        currentItem.description_source = parseNullableText(stripTicks(kv.value));
      } else if (kv.key === "portion") {
        const v = kv.value.trim();
        if (v === "—" || v === "null" || v === "") {
          currentItem.portion = null;
        } else {
          try {
            currentItem.portion = JSON.parse(stripTicks(v));
          } catch (err) {
            throw new Error(`Line ${lineNo}: invalid portion JSON (${err.message})`);
          }
        }
      } else if (kv.key === "nutrition") {
        const v = kv.value.trim();
        if (v === "—" || v === "null" || v === "") {
          currentItem.nutrition = null;
        } else {
          try {
            currentItem.nutrition = JSON.parse(stripTicks(v));
          } catch (err) {
            throw new Error(`Line ${lineNo}: invalid nutrition JSON (${err.message})`);
          }
        }
      } else if (kv.key === "image_url") {
        currentItem.image_url = parseNullableText(stripTicks(kv.value));
      } else if (kv.key === "ingredients") {
        if (kv.value === "") currentListKey = "ingredients";
        else if (kv.value === "—") currentItem.ingredients = [];
      } else if (kv.key === "paired_with") {
        currentItem.paired_with = parseInlineList(kv.value);
      } else if (kv.key === "contains") {
        currentItem.allergens.contains = parseInlineList(kv.value);
      } else if (kv.key === "verified_free") {
        currentItem.allergens.verified_free = parseInlineList(kv.value);
      } else if (kv.key === "allergens_notes") {
        currentItem.allergens.notes = parseNullableText(kv.value);
      } else if (kv.key === "facets") {
        try {
          currentItem.facets = JSON.parse(stripTicks(kv.value));
        } catch (err) {
          throw new Error(`Line ${lineNo}: invalid facets JSON (${err.message})`);
        }
      } else {
        throw new Error(`Line ${lineNo}: unknown menu item field "${kv.key}"`);
      }
    }
  }

  return { venue, items, offers };
}

function lintAiExport(compiled) {
  const { venue, items, offers } = compiled;
  const itemById = new Map(items.map((i) => [i.id, i]));
  const aiErrors = [];

  // 1. No "телефон" references in AI-visible text (guests are already seated at the table)
  const aiFields = [
    ["venue.story", venue.story],
    ["venue.schedule.holiday_notes", venue.schedule.holiday_notes],
    ["venue.logistics.price_range", venue.logistics.price_range],
    ["venue.logistics.reservations_policy", venue.logistics.reservations_policy],
    ["venue.logistics.wheelchair_accessible", venue.logistics.wheelchair_accessible],
    ["venue.logistics.wifi", venue.logistics.wifi],
    ["venue.logistics.parking", venue.logistics.parking],
    ["venue.logistics.notes", venue.logistics.notes],
  ];
  for (const o of offers) {
    aiFields.push([`offer:${o.id}.name`, o.name]);
    aiFields.push([`offer:${o.id}.availability_rules.notes`, o.availability_rules.notes]);
    for (const ex of o.includes_extras) aiFields.push([`offer:${o.id}.includes_extras`, ex]);
    for (const g of o.included_groups) {
      aiFields.push([`offer:${o.id}.group:${g.label}`, g.label]);
      for (const opt of g.unlinked_options ?? []) aiFields.push([`offer:${o.id}.unlinked_options`, opt]);
      for (const opt of g.options_text ?? []) aiFields.push([`offer:${o.id}.options_text`, opt]);
    }
  }
  for (const item of items) {
    aiFields.push([`item:${item.id}.display_name`, item.display_name]);
    aiFields.push([`item:${item.id}.highlight_story`, item.highlight_story]);
    aiFields.push([`item:${item.id}.allergens.notes`, item.allergens.notes]);
    for (const vf of item.venue_facts) aiFields.push([`item:${item.id}.venue_facts`, vf]);
  }
  for (const [field, val] of aiFields) {
    if (typeof val === "string" && /телефон/iu.test(val)) {
      aiErrors.push(`${field}: forbidden "телефон" reference in AI-visible text ("${val}") — use "у официанта" / "у персонала"`);
    }
  }

  // 2. Every MenuOffer must render a non-empty dish composition
  for (const o of offers) {
    let renderedEntries = 0;
    for (const g of o.included_groups ?? []) {
      const linked = (g.item_ids ?? []).filter((id) => itemById.has(id)).length;
      const unlinked = (g.unlinked_options ?? []).length;
      const fallback = linked === 0 && unlinked === 0 ? (g.options_text ?? []).length : 0;
      renderedEntries += linked + unlinked + fallback;
    }
    if (renderedEntries === 0) {
      aiErrors.push(`offer:${o.id}: empty rendered composition (add item_ids, unlinked_options, or options_text)`);
    }
  }

  if (aiErrors.length > 0) {
    console.error(`\nFAIL: ${aiErrors.length} AI export lint error(s):`);
    for (const e of aiErrors) console.error(`  - ${e}`);
    process.exit(1);
  }
}

function lintRenderedTxt(txtPath, offers) {
  const buf = fs.readFileSync(path.resolve(txtPath));
  const bytes = buf.byteLength;
  const txt = buf.toString("utf8");
  const txtErrors = [];

  if (bytes > LLMS_MAX_BYTES) {
    txtErrors.push(`${txtPath}: size ${bytes} bytes exceeds hard budget ${LLMS_MAX_BYTES} bytes (45 KB)`);
  } else if (bytes > LLMS_WARN_BYTES) {
    console.warn(`WARN: ${txtPath}: size ${bytes} bytes exceeds soft target ${LLMS_WARN_BYTES} bytes (30 KB)`);
  }

  for (const [label, re] of [
    ["телефон", /телефон/iu],
    ["owner confirmed", /owner\s+confirmed/iu],
    ["владелец подтвердил", /владелец\s+подтвердил/iu],
    ["на фото", /на\s+фото/iu],
  ]) {
    if (re.test(txt)) {
      txtErrors.push(`${txtPath}: contains forbidden schema/legacy leak "${label}"`);
    }
  }

  for (const o of offers) {
    const escapedName = o.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const offerLineRe = new RegExp(`^- ${escapedName}:.*$`, "m");
    const m = txt.match(offerLineRe);
    if (!m) {
      txtErrors.push(`${txtPath}: missing offer line for "${o.name}"`);
    } else if (!txt.includes(`${m[0]}\n  - `) && !m[0].includes(" | items:")) {
      txtErrors.push(`${txtPath}: offer "${o.name}" is missing rendered dish composition`);
    }
  }
  if (txtErrors.length > 0) {
    console.error(`\nFAIL: ${txtErrors.length} rendered .txt lint error(s):`);
    for (const e of txtErrors) console.error(`  - ${e}`);
    process.exit(1);
  }
  const approxTokens = Math.round(txt.length / 3.5);
  console.log(`OK: ${txtPath} passed AI export .txt checks (${bytes} bytes, ~${approxTokens} tokens, ${offers.length} offer(s) with composition).`);
}

const rawArgs = process.argv.slice(2);
const positional = [];
let checkTxtPath = null;
for (let i = 0; i < rawArgs.length; i++) {
  if (rawArgs[i] === "--check-txt" && rawArgs[i + 1]) {
    checkTxtPath = rawArgs[++i];
  } else {
    positional.push(rawArgs[i]);
  }
}
if (positional.length < 1 || positional.length > 2) {
  console.error("Usage: node scripts/compile_venue_md.mjs <base_context.md> [output_base_context.json] [--check-txt <llms.txt>]");
  process.exit(2);
}

const mdPath = path.resolve(positional[0]);
const outPath = positional[1] ? path.resolve(positional[1]) : path.join(path.dirname(mdPath), "base_context.json");
const compiled = compileMarkdown(fs.readFileSync(mdPath, "utf8"));

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(compiled, null, 2) + "\n", "utf8");
console.log(`Compiled ${positional[0]} -> ${path.relative(process.cwd(), outPath)} (${compiled.items.length} items, ${compiled.offers.length} offers)`);

const validatorPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "validate_venue.mjs");
const overridesCandidate = path.join(path.dirname(mdPath), "daily_overrides.json");
const valArgs = [validatorPath, outPath];
if (fs.existsSync(overridesCandidate)) valArgs.push(overridesCandidate);
execFileSync(process.execPath, valArgs, { stdio: "inherit" });

lintAiExport(compiled);
if (checkTxtPath) lintRenderedTxt(checkTxtPath, compiled.offers);
