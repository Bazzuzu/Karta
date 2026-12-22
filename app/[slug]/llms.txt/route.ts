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
  lines.push(
    "- Allergen policy (EU Reg 1169/2011): triple logic (contains / verified_free / unknown). Never infer allergen absence from dish name.",
  );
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
