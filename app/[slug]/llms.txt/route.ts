import { NextResponse } from "next/server";
import { formatCoverageLine, GUEST_ASSISTANT_INSTRUCTIONS_LINES } from "@/lib/guestPrompt";
import type { MenuItem } from "@/lib/types";
import {
  DAY_ORDER,
  getDisplayTitle,
  getEffectiveState,
  listVenueSlugs,
  loadVenueContext,
} from "@/lib/venue";

export const dynamic = "force-static";

export function generateStaticParams() {
  return listVenueSlugs().map((slug) => ({ slug }));
}

interface RouteContext {
  params: Promise<{ slug: string }>;
}

/**
 * INTENTIONAL ANONYMIZATION & PURE-ENGLISH COMPACT FORMAT (ADR-0012 / ADR-0017 / ADR-0018):
 * Never emit restaurant name, address, phone, or external links into llms.txt.
 * Drops [ai_typical] ingredients and [ai_draft] descriptions so full menus stay
 * well under the 30 KB soft / 45 KB hard budget.
 */
function sanitizeVenueMentions(text: string, slug: string, replacement: string): string {
  return text.replace(new RegExp(`\\b${slug}\\b`, "gi"), replacement);
}

function sanitizeStoryForAi(story: string, venueName: string): string {
  const escaped = venueName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const out = story
    .replace(new RegExp(escaped, "gi"), "restaurant")
    .replace(/\bYaho\s+Restaurant\s+D[eé]nia\b/gi, "restaurant")
    .replace(/\bYaho\b/gi, "restaurant")
    .replace(/\(Carrer de[^)]*\)/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return out.length > 0 ? out[0].toUpperCase() + out.slice(1) : out;
}

function formatEurEn(amount: number | null): string {
  if (amount === null) return "check card";
  return `${amount.toFixed(2).replace(".", ",")} €`;
}

function formatMadridIso(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const f = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${f.format(d)} Europe/Madrid`;
}

function formatTagsCompact(item: MenuItem): string | null {
  const f = item.facets;
  if (!f) return null;
  const tags: string[] = [];
  if (typeof f.spiciness === "number" && f.spiciness > 0) tags.push(`spicy:${f.spiciness}/3`);
  if (f.kid_friendly === true) tags.push("kids");
  if (f.shareable === true) tags.push("share");
  if (f.dietary_tags?.length) tags.push(...f.dietary_tags);
  return tags.length ? tags.join(", ") : null;
}

function formatPairRef(item: MenuItem, slug: string): string {
  if (item.dish_number !== null) return `#${item.dish_number}`;
  const safeOriginal = sanitizeVenueMentions(item.name_original, slug, "de la casa");
  return `${safeOriginal} (no #)`;
}

function formatOfferRef(item: MenuItem, slug: string): string {
  const safeOriginal = sanitizeVenueMentions(item.name_original, slug, "de la casa");
  return item.dish_number !== null
    ? `#${item.dish_number} ${safeOriginal}`
    : `${safeOriginal} (no #)`;
}

const DOGS_EN: Record<string, string> = {
  inside: "inside & terrace",
  terrace_only: "terrace only",
  no: "no",
  unknown: "unknown",
};

const SHORT_DAY_EN: Record<(typeof DAY_ORDER)[number], string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

export async function GET(_req: Request, { params }: RouteContext) {
  const { slug } = await params;
  const ctx = loadVenueContext(slug);
  if (!ctx) {
    return new NextResponse("Venue not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const { venue, items, offers, activeOverrides } = ctx;
  const itemById = new Map(items.map((i) => [i.id, i]));
  const lines: string[] = [];

  // 1. Anonymized Header (EN)
  lines.push("# Restaurant in Dénia");
  lines.push("");
  lines.push(`> ${sanitizeStoryForAi(venue.story, venue.name)}`);
  lines.push("");
  lines.push(`- Timezone: ${venue.timezone} | Menu language: ${venue.menu_language} | Instructions: en`);
  lines.push(`- Menu coverage: ${formatCoverageLine(venue.menu_coverage)}`);
  lines.push(`- Last updated: ${venue.last_updated_at}`);
  lines.push("");

  // 2. Today's Overrides (TTL protection in static export)
  if (activeOverrides.length > 0) {
    lines.push("## Today's Overrides");
    lines.push("Apply ONLY if current date/time in Europe/Madrid is before `valid_until`. Otherwise ignore.");
    for (const ov of activeOverrides) {
      const target =
        ov.target_type === "MenuItem"
          ? (() => {
              const ref = itemById.get(ov.target_id);
              return ref ? formatOfferRef(ref, venue.slug) : ov.target_id;
            })()
          : ov.target_id;
      lines.push(
        `- ${target}: ${ov.action} ${JSON.stringify(ov.payload)} | valid_until: ${formatMadridIso(ov.expires_at)}`,
      );
    }
    lines.push("");
  }

  // 3. Single Source of Truth Assistant Instructions (pure EN)
  lines.push(...GUEST_ASSISTANT_INSTRUCTIONS_LINES);
  lines.push("");

  // 4. Offers & Set Menus
  if (offers.length > 0) {
    lines.push("## Offers & Set Menus");
    for (const o of offers) {
      const eff = getEffectiveState("MenuOffer", o.id, o.price, activeOverrides);
      const mode = o.selection_mode ? ` | mode: ${o.selection_mode}` : "";
      const avail = o.availability_rules.status ? ` | availability: ${o.availability_rules.status}` : "";
      lines.push(
        `- ${o.name}: ${formatEurEn(eff.price)}${mode}${avail}${o.includes_extras.length ? ` | extras: ${o.includes_extras.join(", ")}` : ""}${o.availability_rules.notes ? ` | ${o.availability_rules.notes}` : ""}`,
      );
      for (const g of o.included_groups) {
        const pick = g.pick_count ? ` (pick ${g.pick_count})` : "";
        const entries: string[] = [];
        for (const id of g.item_ids) {
          const refItem = itemById.get(id);
          if (refItem) entries.push(formatOfferRef(refItem, venue.slug));
        }
        for (const ul of g.unlinked_options ?? []) {
          entries.push(`${sanitizeVenueMentions(ul, venue.slug, "house")} (no #)`);
        }
        if (entries.length === 0) {
          for (const opt of g.options_text) {
            entries.push(`${sanitizeVenueMentions(opt, venue.slug, "house")} (no #)`);
          }
        }
        if (entries.length > 0) {
          lines.push(`  - ${g.label}${pick}: ${entries.join(", ")}`);
        }
      }
    }
    lines.push("");
  }

  // 5. Compact Menu Items
  lines.push("## Menu Items");
  let currentCat = "";
  for (const item of items) {
    if (item.category !== currentCat) {
      currentCat = item.category;
      lines.push(`\n### ${currentCat}`);
    }
    const eff = getEffectiveState("MenuItem", item.id, item.price, activeOverrides);
    const numLabel = item.dish_number !== null ? `#${item.dish_number}` : "(no #)";
    const safeOriginal = sanitizeVenueMentions(item.name_original, venue.slug, "de la casa");
    const safeTitle = sanitizeVenueMentions(getDisplayTitle(item), venue.slug, "house");
    const stock = eff.outOfStock ? " [OUT OF STOCK]" : "";

    const parts: string[] = [];
    if (safeTitle && safeTitle.toLowerCase() !== safeOriginal.toLowerCase()) parts.push(safeTitle);
    if (item.source === "preview_placeholder") parts.push("placeholder");
    if (item.allergens.contains.length > 0) parts.push(`icons: ${item.allergens.contains.join(", ")}`);
    if (item.allergens.verified_free.length > 0) parts.push(`free: ${item.allergens.verified_free.join(", ")}`);
    if (item.allergens.notes) parts.push(`warn: ${item.allergens.notes}`);
    const tagsStr = formatTagsCompact(item);
    if (tagsStr) parts.push(tagsStr);
    if (item.portion?.pieces != null) parts.push(`${item.portion.pieces} pcs`);
    else if (item.portion?.servings != null) parts.push(`${item.portion.servings} pax`);
    if (item.venue_facts.length > 0) {
      const factsStr = item.venue_facts.join("; ").trim();
      if (factsStr.toLowerCase() !== safeTitle.trim().toLowerCase()) {
        parts.push(factsStr);
      }
    }
    const pairs = (item.paired_with ?? [])
      .map((pid) => itemById.get(pid))
      .filter((pi): pi is MenuItem => Boolean(pi))
      .map((pi) => formatPairRef(pi, venue.slug));
    if (pairs.length > 0) parts.push(`pairs: ${pairs.join(", ")}`);

    lines.push(
      `- ${numLabel} "${safeOriginal}" — ${formatEurEn(eff.price)}${stock}${parts.length ? ` | ${parts.join(" | ")}` : ""}`,
    );
  }
  lines.push("");

  // 6. Opening Hours (collapsed identical days)
  lines.push("## Opening Hours (Europe/Madrid)");
  const groupOrder: string[] = [];
  const dayIndicesByHours = new Map<string, number[]>();
  DAY_ORDER.forEach((d, idx) => {
    const slots = venue.schedule.weekly[d] ?? [];
    const label = slots.length ? slots.map((s) => `${s.start}–${s.end}`).join(", ") : "Closed";
    if (!dayIndicesByHours.has(label)) {
      groupOrder.push(label);
      dayIndicesByHours.set(label, []);
    }
    dayIndicesByHours.get(label)!.push(idx);
  });
  for (const label of groupOrder) {
    const idxs = dayIndicesByHours.get(label)!;
    const ranges: string[] = [];
    let s = 0;
    while (s < idxs.length) {
      let e = s;
      while (e + 1 < idxs.length && idxs[e + 1] === idxs[e] + 1) e++;
      if (e - s >= 2) ranges.push(`${SHORT_DAY_EN[DAY_ORDER[idxs[s]]]}–${SHORT_DAY_EN[DAY_ORDER[idxs[e]]]}`);
      else if (e - s === 1) ranges.push(`${SHORT_DAY_EN[DAY_ORDER[idxs[s]]]}, ${SHORT_DAY_EN[DAY_ORDER[idxs[e]]]}`);
      else ranges.push(SHORT_DAY_EN[DAY_ORDER[idxs[s]]]);
      s = e + 1;
    }
    lines.push(`- ${ranges.join(", ")}: ${label}`);
  }
  if (venue.schedule.holiday_notes) lines.push(`- ${venue.schedule.holiday_notes}`);
  lines.push("");

  // 7. Logistics (compact, no phone/address)
  lines.push("## Logistics");
  if (venue.logistics.wifi) lines.push(`- Wi-Fi: ${venue.logistics.wifi}`);
  lines.push(
    `- Card: ${venue.logistics.card_payment === true ? "yes" : venue.logistics.card_payment === false ? "no" : "unknown"} | Terrace: ${venue.logistics.terrace === true ? "yes" : venue.logistics.terrace === false ? "no" : "unknown"} | High chairs: ${venue.logistics.high_chairs === true ? "yes" : venue.logistics.high_chairs === false ? "no" : "unknown"} | Dogs: ${DOGS_EN[venue.logistics.dogs_allowed] ?? "unknown"}`,
  );
  lines.push(
    `- Takeaway: ${venue.logistics.takeaway === true ? "yes" : venue.logistics.takeaway === false ? "no" : "unknown"} | Delivery: ${venue.logistics.delivery === true ? "yes" : venue.logistics.delivery === false ? "no" : "unknown"}${venue.logistics.price_range ? ` | Price: ${venue.logistics.price_range}` : ""}`,
  );
  if (venue.logistics.parking) lines.push(`- Parking: ${venue.logistics.parking}`);
  if (venue.logistics.wheelchair_accessible) lines.push(`- Accessibility: ${venue.logistics.wheelchair_accessible}`);
  if (venue.logistics.reservations_policy) lines.push(`- Reservations: ${venue.logistics.reservations_policy}`);
  if (venue.logistics.notes) lines.push(`- ${venue.logistics.notes}`);
  lines.push("");

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
