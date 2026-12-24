import { formatCoverageLine, GUEST_ASSISTANT_INSTRUCTIONS_LINES } from "./guestPrompt";
import { DOGS_LABELS, type DayOfWeek, type MenuItem, type MenuOffer, type Override, type Venue } from "./types";

const DAY_LABELS_SHORT: Record<DayOfWeek, string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

const DAYS: DayOfWeek[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export type HandoffLang = "ru" | "es" | "en" | "de" | "fr";

export const HANDOFF_LANGUAGES: { code: HandoffLang; label: string; nativeName: string }[] = [
  { code: "ru", label: "RU", nativeName: "Русский" },
  { code: "es", label: "ES", nativeName: "Español" },
  { code: "en", label: "EN", nativeName: "English" },
  { code: "de", label: "DE", nativeName: "Deutsch" },
  { code: "fr", label: "FR", nativeName: "Français" },
];

export function detectDeviceHandoffLang(): HandoffLang {
  if (typeof navigator === "undefined") return "en";
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  for (const raw of candidates) {
    const base = raw?.toLowerCase().split("-")[0];
    if (base === "ru" || base === "es" || base === "en" || base === "de" || base === "fr") {
      return base;
    }
  }
  return "en";
}

function getLangName(lang: HandoffLang): string {
  return HANDOFF_LANGUAGES.find((l) => l.code === lang)?.nativeName ?? "English";
}

function getMadridNowDisplay(now: Date): string {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${formatter.format(now)} (Europe/Madrid)`;
}

function fmtPrice(v: number | null): string {
  if (v === null) return "check card";
  return `${v.toFixed(2).replace(".", ",")} €`;
}

function itemTitle(item: MenuItem): string {
  return item.display_name && item.display_name.trim().length > 0
    ? item.display_name
    : item.name_original;
}

export function buildShortDeepLinkPrompt(
  contextUrl: string,
  focusedItem: MenuItem | null,
  lang: HandoffLang = "ru",
): string {
  const dishRef = focusedItem
    ? `${focusedItem.dish_number ? `#${focusedItem.dish_number} ` : ""}${focusedItem.name_original}`
    : "";

  if (lang === "en") {
    const tail = focusedItem
      ? `Tell me about ${dishRef} using only this menu (no web search) — warm and concise, like a friend at the table.`
      : "Use only this menu (no web search) and factor in my tastes — keep it warm and concise, like a friend at the table.";
    return ["I'm at a restaurant, help me navigate the menu:", contextUrl, tail].join("\n");
  }
  if (lang === "es") {
    const tail = focusedItem
      ? `Cuéntame sobre ${dishRef} usando solo esta carta (sin buscar en internet) — de forma cercana y al grano, como un amigo en la mesa.`
      : "Usa solo esta carta (sin buscar en internet) y ten en cuenta mis gustos — responde de forma cercana y al grano, como un amigo en la mesa.";
    return ["Estoy en un restaurante, ayúdame con la carta:", contextUrl, tail].join("\n");
  }
  if (lang === "de") {
    const tail = focusedItem
      ? `Erzähl mir kurz von ${dishRef} — nur anhand dieser Karte (ohne Websuche), herzlich und auf den Punkt wie ein Freund am Tisch.`
      : "Nutze nur diese Karte (ohne Websuche) und berücksichtige meine Vorlieben — herzlich und knapp wie ein Freund am Tisch.";
    return ["Ich bin in einem Restaurant, hilf mir bei der Speisekarte:", contextUrl, tail].join("\n");
  }
  if (lang === "fr") {
    const tail = focusedItem
      ? `Parle-moi de ${dishRef} en utilisant uniquement cette carte (sans recherche web) — chaleureux et concis, comme un ami à table.`
      : "Utilise uniquement cette carte (sans recherche web) et tiens compte de mes goûts — chaleureux et concis, comme un ami à table.";
    return ["Je suis au restaurant, aide-moi avec la carte :", contextUrl, tail].join("\n");
  }
  const tail = focusedItem
    ? `Расскажи про ${dishRef} только по этой карте (без поиска в сети) — живо и по делу, как друг за столом.`
    : "Опирайся только на эту карту (без поиска в сети) и учти мои вкусы — отвечай живо и по делу, как друг за столом.";
  return ["Я в ресторане, помоги сориентироваться по меню:", contextUrl, tail].join("\n");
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

export function buildFullHandoffContext(params: {
  venue: Venue;
  items: MenuItem[];
  offers: MenuOffer[];
  activeOverrides: Override[];
  llmsUrl: string;
  focusedItem: MenuItem | null;
  lang?: HandoffLang;
  now?: Date;
}): string {
  const {
    venue,
    items,
    offers,
    activeOverrides,
    llmsUrl,
    focusedItem,
    lang = "en",
    now = new Date(),
  } = params;
  const nowMs = now.getTime();
  const liveOverrides = activeOverrides.filter((ov) => {
    const exp = Date.parse(ov.expires_at);
    return Number.isFinite(exp) && exp > nowMs;
  });

  const lines: string[] = [];
  lines.push("# Restaurant in Dénia");
  lines.push(`Data source (llms.txt): ${llmsUrl}`);
  lines.push(`Preferred reply language: ${getLangName(lang)} (${lang})`);
  lines.push(`Current time: ${getMadridNowDisplay(now)}`);
  lines.push(`Menu coverage: ${formatCoverageLine(venue.menu_coverage)}`);
  lines.push(`Last updated: ${venue.last_updated_at}`);
  lines.push("");

  lines.push(...GUEST_ASSISTANT_INSTRUCTIONS_LINES);
  lines.push("");

  if (focusedItem) {
    lines.push("## Focused dish");
    lines.push(
      `Dish: ${focusedItem.dish_number ? `#${focusedItem.dish_number} — ` : "(no #) "}${itemTitle(focusedItem)} (${focusedItem.name_original}), ${fmtPrice(focusedItem.price)}`,
    );
    lines.push("");
  }

  if (liveOverrides.length > 0) {
    lines.push("## Today's Overrides");
    for (const ov of liveOverrides) {
      lines.push(`- ${ov.target_type} ${ov.target_id}: ${ov.action} ${JSON.stringify(ov.payload)} | valid_until: ${ov.expires_at}`);
    }
    lines.push("");
  }

  const itemById = new Map(items.map((i) => [i.id, i]));
  const sanitizeSlug = (s: string, repl: string) => s.replace(new RegExp(`\\b${venue.slug}\\b`, "gi"), repl);

  if (offers.length > 0) {
    lines.push("## Offers & Set Menus");
    for (const o of offers) {
      lines.push(`- ${o.name} — ${fmtPrice(o.price)}${o.includes_extras.length ? ` | extras: ${o.includes_extras.join(", ")}` : ""}${o.availability_rules.notes ? ` | ${o.availability_rules.notes}` : ""}`);
      for (const g of o.included_groups) {
        const pick = g.pick_count ? ` (pick ${g.pick_count})` : "";
        const entries: string[] = [];
        for (const id of g.item_ids) {
          const refItem = itemById.get(id);
          if (refItem) {
            const orig = sanitizeSlug(refItem.name_original, "de la casa");
            entries.push(refItem.dish_number ? `#${refItem.dish_number} ${orig}` : `${orig} (no #)`);
          }
        }
        for (const ul of g.unlinked_options ?? []) entries.push(`${ul} (no #)`);
        if (entries.length === 0) for (const opt of g.options_text) entries.push(`${opt} (no #)`);
        if (entries.length > 0) lines.push(`  - ${g.label}${pick}: ${entries.join(", ")}`);
      }
    }
    lines.push("");
  }

  lines.push("## Menu Items");
  let currentCat = "";
  for (const item of items) {
    if (item.category !== currentCat) {
      currentCat = item.category;
      lines.push(`\n### ${currentCat}`);
    }
    const num = item.dish_number ? `#${item.dish_number}` : "(no #)";
    const parts: string[] = [];
    if (item.source === "preview_placeholder") parts.push("placeholder");
    if (item.portion) {
      const pp: string[] = [];
      if (item.portion.pieces != null) pp.push(`${item.portion.pieces} pcs`);
      if (item.portion.servings != null) pp.push(`${item.portion.servings} pax`);
      if (item.portion.notes) pp.push(item.portion.notes);
      if (pp.length) parts.push(`portion: ${pp.join(", ")}`);
    }
    if (item.venue_facts.length > 0) parts.push(`facts: ${item.venue_facts.join("; ")}`);
    if (item.facets?.spiciness !== undefined && item.facets.spiciness !== "unknown" && item.facets.spiciness > 0) {
      parts.push(`spicy:${item.facets.spiciness}/3`);
    }
    if (item.facets?.kid_friendly === true) parts.push("kids");
    if (item.facets?.dietary_tags?.length) parts.push(item.facets.dietary_tags.join(", "));
    if (item.allergens.contains.length > 0) parts.push(`icons: ${item.allergens.contains.join(", ")}`);
    if (item.allergens.verified_free.length > 0) parts.push(`free: ${item.allergens.verified_free.join(", ")}`);
    if (item.allergens.notes) parts.push(`warn: ${item.allergens.notes}`);
    if (item.paired_with && item.paired_with.length > 0) {
      const pairLabels = item.paired_with
        .map((pid) => itemById.get(pid))
        .filter((pi): pi is MenuItem => Boolean(pi))
        .map((pi) => (pi.dish_number ? `#${pi.dish_number}` : `${sanitizeSlug(pi.name_original, "de la casa")} (no #)`));
      if (pairLabels.length > 0) parts.push(`pairs: ${pairLabels.join(", ")}`);
    }
    const safeOriginal = sanitizeSlug(item.name_original, "de la casa");
    const safeTitle = sanitizeSlug(itemTitle(item), "house");
    const titleSeg = safeTitle && safeTitle.toLowerCase() !== safeOriginal.toLowerCase() ? ` | ${safeTitle}` : "";
    lines.push(`- ${num} "${safeOriginal}" — ${fmtPrice(item.price)}${titleSeg}${parts.length ? ` | ${parts.join(" | ")}` : ""}`);
  }
  lines.push("");

  lines.push("## Opening Hours (Europe/Madrid)");
  for (const d of DAYS) {
    const slots = venue.schedule.weekly[d] ?? [];
    lines.push(
      `- ${DAY_LABELS_SHORT[d]}: ${slots.length ? slots.map((s) => `${s.start}–${s.end}`).join(", ") : "Closed"}`,
    );
  }
  if (venue.schedule.holiday_notes) lines.push(`Holiday notes: ${venue.schedule.holiday_notes}`);
  lines.push("");

  lines.push("## About & Logistics");
  lines.push(sanitizeStoryForAi(venue.story, venue.name));
  lines.push(
    `Terrace: ${venue.logistics.terrace ?? "unknown"} | High chairs: ${venue.logistics.high_chairs ?? "unknown"} | Dogs: ${DOGS_LABELS[venue.logistics.dogs_allowed]} | Card payment: ${venue.logistics.card_payment ?? "unknown"} | Takeaway: ${venue.logistics.takeaway ?? "unknown"} | Delivery: ${venue.logistics.delivery ?? "unknown"}`,
  );
  if (venue.logistics.wifi) lines.push(`Wi-Fi: ${venue.logistics.wifi}`);
  if (venue.logistics.parking) lines.push(`Parking: ${venue.logistics.parking}`);
  if (venue.logistics.wheelchair_accessible) lines.push(`Accessibility: ${venue.logistics.wheelchair_accessible}`);
  if (venue.logistics.price_range) lines.push(`Price range: ${venue.logistics.price_range}`);
  if (venue.logistics.reservations_policy) lines.push(`Reservations: ${venue.logistics.reservations_policy}`);
  if (venue.logistics.notes) lines.push(`Details: ${venue.logistics.notes}`);

  lines.push("");
  lines.push("Help me navigate this menu based on my request:");
  return lines.join("\n");
}
