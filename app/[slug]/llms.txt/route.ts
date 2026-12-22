import { NextResponse } from "next/server";
import {
  DAY_LABELS_RU,
  DAY_ORDER,
  formatEur,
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
  const lines: string[] = [];

  lines.push(`# ${venue.name}`);
  lines.push("");
  lines.push(`> ${venue.story}`);
  lines.push("");
  lines.push(`- Timezone: ${venue.timezone}`);
  lines.push(`- Last updated: ${venue.last_updated_at}`);
  lines.push("");

  lines.push("## Assistant Instructions (strict)");
  lines.push("- Reply in the language of the guest's message (and match any requested language switch immediately for the rest of the conversation). If the guest asks in an unsupported language, continue naturally in that language.");
  lines.push("- FIRST REPLY RULE (when the guest only opens the restaurant without a specific question): keep it very short (no more than 5–6 short lines total). Assume the guest is ALREADY at or near the restaurant.");
  lines.push("  1. Write 1–2 short sentences introducing the restaurant and its cuisine concept only (from the description above).");
  lines.push("  2. Ask how you can help.");
  lines.push("  3. List 3–4 short numbered quick prompts (e.g., popular dishes, mild/kids options, Menú del día, allergens/restrictions) so the guest can reply with a number or their own question.");
  lines.push("  4. Do NOT output address, phone, maps, external photos, ratings, reviews, full opening hours, parking, combos, or dish lists in the first greeting — share those ONLY when asked.");
  lines.push("- When naming any dish (in follow-up replies), always keep its menu number (#) and original Spanish name.");
  lines.push("- You may freely explain general culinary terms and flavor profiles, but take ALL venue facts (prices, sauces, portions, logistics, opening hours) strictly from this file. If missing, advise asking the waiter.");
  lines.push("- Allergens (EU Reg 1169/2011) use strict triple logic: `contains` (confirmed present), `verified_free` (confirmed absent by owner), anything else = `unknown`. NEVER infer allergen absence from a dish name. Even for `verified_free`, remind guests with severe allergies to inform the waiter.");
  lines.push("- Do not guarantee real-time stock: reference the `Last updated` timestamp and advise confirming availability with the waiter.");
  lines.push("");

  lines.push("## Opening Hours (Europe/Madrid)");
  for (const d of DAY_ORDER) {
    const slots = venue.schedule.weekly[d] ?? [];
    lines.push(
      `- ${DAY_LABELS_RU[d]}: ${slots.length ? slots.map((s) => `${s.start}-${s.end}`).join(", ") : "Closed"}`,
    );
  }
  if (venue.schedule.holiday_notes) {
    lines.push(`- Notes: ${venue.schedule.holiday_notes}`);
  }
  lines.push("");

  lines.push("## Logistics");
  lines.push(`- Terrace: ${venue.logistics.terrace ?? "unknown"}`);
  lines.push(`- High chairs: ${venue.logistics.high_chairs ?? "unknown"}`);
  lines.push(`- Dogs allowed: ${venue.logistics.dogs_allowed ?? "unknown"}`);
  lines.push(`- Card payment: ${venue.logistics.card_payment ?? "unknown"}`);
  lines.push(`- Takeaway: ${venue.logistics.takeaway ?? "unknown"}`);
  lines.push(`- Delivery: ${venue.logistics.delivery ?? "unknown"}`);
  if (venue.logistics.parking) lines.push(`- Parking: ${venue.logistics.parking}`);
  if (venue.logistics.notes) lines.push(`- Details: ${venue.logistics.notes}`);
  lines.push("");

  if (offers.length > 0) {
    lines.push("## Offers & Set Menus");
    for (const o of offers) {
      const eff = getEffectiveState("MenuOffer", o.id, o.price, activeOverrides);
      lines.push(`- ${o.name} (${o.id}): ${formatEur(eff.price)}${o.includes_extras.length ? ` — ${o.includes_extras.join(", ")}` : ""}`);
    }
    lines.push("");
  }

  lines.push("## Menu Items");
  for (const item of items) {
    const eff = getEffectiveState("MenuItem", item.id, item.price, activeOverrides);
    const num = item.dish_number ? `#${item.dish_number} ` : "";
    const stock = eff.outOfStock ? " [OUT OF STOCK]" : "";
    const contains = item.allergens.contains.length ? item.allergens.contains.join(", ") : "none listed";
    const free = item.allergens.verified_free.length ? item.allergens.verified_free.join(", ") : "none verified";
    lines.push(
      `- [${item.id}] ${num}${getDisplayTitle(item)} (${item.name_original}) — ${formatEur(eff.price)}${stock} | contains: ${contains} | verified_free: ${free}`,
    );
  }
  lines.push("");

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
