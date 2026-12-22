#!/usr/bin/env node
/**
 * One-time / helper exporter: converts a validated base_context.json into
 * the human-readable Source of Truth format (base_context.md, ADR-0009).
 *
 * Usage:
 *   node scripts/export_venue_md.mjs <base_context.json> <output_base_context.md>
 */

import fs from "node:fs";
import path from "node:path";

const DAY_LABELS = {
  mon: "Пн",
  tue: "Вт",
  wed: "Ср",
  thu: "Чт",
  fri: "Пт",
  sat: "Сб",
  sun: "Вс",
};
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

function fmtBool(v) {
  if (v === true) return "да";
  if (v === false) return "нет";
  return "неизвестно";
}

function fmtPrice(p) {
  return `${Number(p).toFixed(2)} €`;
}

function fmtSlots(slots) {
  if (!slots || slots.length === 0) return "выходной";
  return slots.map((s) => (s.label ? `${s.start}–${s.end} (${s.label})` : `${s.start}–${s.end}`)).join("; ");
}

function fmtInlineList(arr, tick = false) {
  if (!arr || arr.length === 0) return "—";
  return arr.map((x) => (tick ? `\`${x}\`` : x)).join(", ");
}

function fmtFacets(facets) {
  return JSON.stringify(facets);
}

const args = process.argv.slice(2);
if (args.length !== 2) {
  console.error("Usage: node scripts/export_venue_md.mjs <base_context.json> <output_base_context.md>");
  process.exit(2);
}

const data = JSON.parse(fs.readFileSync(path.resolve(args[0]), "utf8"));
const { venue, items, offers } = data;
const out = [];

out.push(`# ${venue.name}`);
out.push("");
out.push("> **Основной источник правды для постоянных данных заведения (ADR-0009).**");
out.push(`> Этот файл автоматически компилируется в \`base_context.json\` командой \`node scripts/compile_venue_md.mjs data/venues/${venue.slug}/base_context.md\`. Не редактируйте JSON вручную.`);
out.push("> Временные правки (стоп-лист на день, временные цены) хранятся отдельно в `daily_overrides.json`.");
out.push("");

// Venue passport
out.push("## Паспорт заведения");
out.push(`- **id:** \`${venue.id}\``);
out.push(`- **slug:** \`${venue.slug}\``);
out.push(`- **timezone:** \`${venue.timezone}\``);
out.push(`- **base_language:** \`${venue.base_language}\``);
out.push(`- **last_updated_at:** \`${venue.last_updated_at}\``);
out.push(`- **story:** ${venue.story}`);
out.push("");

// Schedule
out.push("## Расписание");
for (const d of DAYS) {
  out.push(`- **${DAY_LABELS[d]} (\`${d}\`):** ${fmtSlots(venue.schedule.weekly[d])}`);
}
out.push(
  `- **kitchen_last_order_minutes_before_close:** ${
    venue.schedule.kitchen_last_order_minutes_before_close === null ||
    venue.schedule.kitchen_last_order_minutes_before_close === undefined
      ? "null"
      : venue.schedule.kitchen_last_order_minutes_before_close
  }`,
);
out.push(`- **holiday_notes:** ${venue.schedule.holiday_notes ?? "—"}`);
out.push("");

// Logistics
out.push("## Логистика");
for (const key of ["terrace", "high_chairs", "dogs_allowed", "card_payment", "takeaway", "delivery"]) {
  out.push(`- **${key}:** ${fmtBool(venue.logistics[key])}`);
}
out.push(`- **parking:** ${venue.logistics.parking ?? "—"}`);
out.push(`- **notes:** ${venue.logistics.notes ?? "—"}`);
out.push("");

// Offers
out.push("## Спецпредложения и комбо");
out.push("");
for (const offer of offers) {
  out.push(`### ${offer.name} (\`${offer.id}\`) · ${fmtPrice(offer.price)}`);
  out.push(`- **days:** ${fmtInlineList(offer.availability_rules.days)}`);
  out.push(`- **time_slots:** ${offer.availability_rules.time_slots.length ? fmtSlots(offer.availability_rules.time_slots) : "—"}`);
  out.push(`- **excluded_holidays:** ${fmtInlineList(offer.availability_rules.excluded_holidays)}`);
  out.push(`- **notes:** ${offer.availability_rules.notes ?? "—"}`);
  if (offer.includes_extras.length === 0) {
    out.push("- **includes_extras:** —");
  } else {
    out.push("- **includes_extras:**");
    for (const ex of offer.includes_extras) out.push(`  - ${ex}`);
  }
  if (offer.included_groups.length === 0) {
    out.push("- **included_groups:** —");
  } else {
    out.push("- **included_groups:**");
    for (const g of offer.included_groups) {
      const pick = g.pick_count !== undefined ? ` | pick_count: ${g.pick_count}` : "";
      const ids = g.item_ids.length ? ` | item_ids: ${fmtInlineList(g.item_ids, true)}` : " | item_ids: —";
      out.push(`  - **${g.label}**${pick}${ids}`);
      for (const opt of g.options_text) {
        out.push(`    - ${opt}`);
      }
    }
  }
  out.push("");
}

// Menu items grouped by category in original order
out.push("## Меню");
out.push("");
const catOrder = [];
const byCat = new Map();
for (const item of items) {
  if (!byCat.has(item.category)) {
    catOrder.push(item.category);
    byCat.set(item.category, []);
  }
  byCat.get(item.category).push(item);
}

for (const cat of catOrder) {
  out.push(`### ${cat}`);
  out.push("");
  for (const item of byCat.get(cat)) {
    const numPrefix = item.dish_number !== null ? `№${item.dish_number} — ` : "";
    out.push(`#### ${numPrefix}${item.name_original} · ${fmtPrice(item.price)} (\`${item.id}\`)`);
    if (item.display_name) {
      out.push(`- **display_name:** ${item.display_name}`);
    }
    if (item.venue_facts.length === 0) {
      out.push("- **venue_facts:** —");
    } else {
      out.push("- **venue_facts:**");
      for (const f of item.venue_facts) out.push(`  - ${f}`);
    }
    out.push(`- **highlight_story:** ${item.highlight_story ?? "—"}`);
    if (item.description_source) {
      out.push(`- **description_source:** ${item.description_source}`);
    }
    if (item.portion) {
      out.push(`- **portion:** \`${JSON.stringify(item.portion)}\``);
    }
    if (item.ingredients && item.ingredients.length > 0) {
      out.push("- **ingredients:**");
      for (const ing of item.ingredients) {
        const segs = [ing.name];
        if (ing.verified === true) segs.push("verified=true");
        if (ing.verified === false) segs.push("verified=false");
        if (ing.components && ing.components.length > 0) {
          segs.push(`components=${ing.components.join(", ")}`);
        }
        if (ing.notes) segs.push(`notes=${ing.notes}`);
        out.push(`  - ${segs.join(" | ")}`);
      }
    }
    out.push(`- **paired_with:** ${fmtInlineList(item.paired_with, true)}`);
    out.push(`- **contains:** ${fmtInlineList(item.allergens.contains)}`);
    out.push(`- **verified_free:** ${fmtInlineList(item.allergens.verified_free)}`);
    out.push(`- **allergens_notes:** ${item.allergens.notes ?? "—"}`);
    out.push(`- **facets:** \`${fmtFacets(item.facets)}\``);
    out.push("");
  }
}

fs.mkdirSync(path.dirname(path.resolve(args[1])), { recursive: true });
fs.writeFileSync(path.resolve(args[1]), out.join("\n").trimEnd() + "\n", "utf8");
console.log(`OK: Exported ${items.length} items and ${offers.length} offers to ${args[1]}`);
