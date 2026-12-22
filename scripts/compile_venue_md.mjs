#!/usr/bin/env node
/**
 * Compiles human-readable base_context.md (Source of Truth, ADR-0009)
 * into base_context.json and validates it with scripts/validate_venue.mjs rules.
 *
 * Usage:
 *   node scripts/compile_venue_md.mjs <base_context.md> [output_base_context.json]
 * If output path is omitted, writes base_context.json next to base_context.md.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const DAYS = new Set(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);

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

function parsePrice(s, lineNo) {
  const cleaned = s.replace("€", "").trim().replace(",", ".");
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

function compileMarkdown(mdText) {
  const lines = mdText.split(/\r?\n/);

  const venue = {
    id: "",
    slug: "",
    name: "",
    timezone: "",
    base_language: "",
    schedule: {
      weekly: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
      kitchen_last_order_minutes_before_close: null,
      holiday_notes: null,
    },
    logistics: {
      terrace: null,
      high_chairs: null,
      dogs_allowed: null,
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
  let currentListKey = null; // "venue_facts" | "includes_extras" | "included_groups"
  let currentGroup = null;

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1;
    const raw = lines[i];
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed.startsWith(">")) continue;

    // Top-level title = venue name
    if (trimmed.startsWith("# ")) {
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
      if (h.startsWith("Паспорт")) section = "passport";
      else if (h.startsWith("Расписание")) section = "schedule";
      else if (h.startsWith("Логистика")) section = "logistics";
      else if (h.startsWith("Спецпредложения")) section = "offers";
      else if (h.startsWith("Меню")) section = "menu";
      else section = "other";
      continue;
    }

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
          included_groups: [],
          includes_extras: [],
          availability_rules: { days: [], time_slots: [], excluded_holidays: [], notes: null },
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
        price: parsePrice(m[3], lineNo),
        venue_facts: [],
        highlight_story: null,
        paired_with: [],
        allergens: { contains: [], verified_free: [], notes: null },
        facets: {},
      };
      items.push(currentItem);
      continue;
    }

    // Nested list lines (2+ or 4+ spaces)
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
        const ing = { name: segs[0] };
        for (const seg of segs.slice(1)) {
          if (seg === "verified=true") ing.verified = true;
          else if (seg === "verified=false") ing.verified = false;
          else if (seg.startsWith("components=")) {
            ing.components = seg
              .slice("components=".length)
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean);
          } else if (seg.startsWith("notes=")) {
            ing.notes = seg.slice("notes=".length).trim() || null;
          }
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
      else if (kv.key === "base_language") venue.base_language = stripTicks(kv.value);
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
      if (["terrace", "high_chairs", "dogs_allowed", "card_payment", "takeaway", "delivery"].includes(kv.key)) {
        venue.logistics[kv.key] = parseBool(kv.value, lineNo);
      } else if (kv.key === "parking" || kv.key === "notes") {
        venue.logistics[kv.key] = parseNullableText(kv.value);
      } else {
        throw new Error(`Line ${lineNo}: unknown logistics field "${kv.key}"`);
      }
    } else if (section === "offers" && currentOffer) {
      currentListKey = null;
      currentGroup = null;
      if (kv.key === "days") currentOffer.availability_rules.days = parseInlineList(kv.value);
      else if (kv.key === "time_slots") currentOffer.availability_rules.time_slots = parseSlots(kv.value, lineNo);
      else if (kv.key === "excluded_holidays") currentOffer.availability_rules.excluded_holidays = parseInlineList(kv.value);
      else if (kv.key === "notes") currentOffer.availability_rules.notes = parseNullableText(kv.value);
      else if (kv.key === "includes_extras") {
        if (kv.value === "" ) currentListKey = "includes_extras";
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
      } else if (kv.key === "venue_facts") {
        if (kv.value === "") currentListKey = "venue_facts";
        else if (kv.value !== "—") currentItem.venue_facts = [kv.value];
      } else if (kv.key === "highlight_story") {
        currentItem.highlight_story = parseNullableText(kv.value);
      } else if (kv.key === "description_source") {
        currentItem.description_source = parseNullableText(kv.value);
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

const args = process.argv.slice(2);
if (args.length < 1 || args.length > 2) {
  console.error("Usage: node scripts/compile_venue_md.mjs <base_context.md> [output_base_context.json]");
  process.exit(2);
}

const mdPath = path.resolve(args[0]);
const outPath = args[1] ? path.resolve(args[1]) : path.join(path.dirname(mdPath), "base_context.json");
const compiled = compileMarkdown(fs.readFileSync(mdPath, "utf8"));

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(compiled, null, 2) + "\n", "utf8");
console.log(`Compiled ${args[0]} -> ${path.relative(process.cwd(), outPath)} (${compiled.items.length} items, ${compiled.offers.length} offers)`);

// Immediately validate with validate_venue.mjs (and daily_overrides.json if present alongside)
const validatorPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "validate_venue.mjs");
const overridesCandidate = path.join(path.dirname(mdPath), "daily_overrides.json");
const valArgs = [validatorPath, outPath];
if (fs.existsSync(overridesCandidate)) valArgs.push(overridesCandidate);
execFileSync(process.execPath, valArgs, { stdio: "inherit" });
