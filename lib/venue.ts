import fs from "node:fs";
import path from "node:path";
import type {
  BaseContextFile,
  DailyOverridesFile,
  DayOfWeek,
  EffectiveState,
  MenuItem,
  Override,
  TimeSlot,
  Venue,
  VenueContextLoaded,
  VenueOpenStatus,
} from "./types";

const VENUES_DIR = path.join(process.cwd(), "data", "venues");
const MADRID_TZ = "Europe/Madrid";

const WEEKDAY_MAP: Record<string, DayOfWeek> = {
  Mon: "mon",
  Tue: "tue",
  Wed: "wed",
  Thu: "thu",
  Fri: "fri",
  Sat: "sat",
  Sun: "sun",
};

export const DAY_LABELS_RU: Record<DayOfWeek, string> = {
  mon: "Понедельник",
  tue: "Вторник",
  wed: "Среда",
  thu: "Четверг",
  fri: "Пятница",
  sat: "Суббота",
  sun: "Воскресенье",
};

export const DAY_ORDER: DayOfWeek[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export function listVenueSlugs(): string[] {
  if (!fs.existsSync(VENUES_DIR)) return [];
  return fs
    .readdirSync(VENUES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^[a-z0-9-]+$/.test(d.name))
    .map((d) => d.name)
    .filter((slug) =>
      fs.existsSync(path.join(VENUES_DIR, slug, "base_context.json")),
    );
}

function getMadridParts(date: Date): {
  day: DayOfWeek;
  minutes: number;
  hhmm: string;
  dateIso: string;
  display: string;
} {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: MADRID_TZ,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((p) => [p.type, p.value]),
  );
  const hour = parts.hour === "24" ? 0 : Number(parts.hour);
  const minute = Number(parts.minute);
  const day = WEEKDAY_MAP[parts.weekday] ?? "mon";
  const hhmm = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const dateIso = `${parts.year}-${parts.month}-${parts.day}`;
  const display = `${parts.day}.${parts.month}.${parts.year}, ${hhmm} (Europe/Madrid)`;
  return { day, minutes: hour * 60 + minute, hhmm, dateIso, display };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function isInsideSlot(nowMin: number, slot: TimeSlot): boolean {
  const s = toMinutes(slot.start);
  const e = slot.end === "00:00" ? 1440 : toMinutes(slot.end);
  if (e >= s) return nowMin >= s && nowMin < e;
  // Overnight slot (e.g. 19:00-00:30)
  return nowMin >= s || nowMin < e;
}

export function getVenueOpenStatus(venue: Venue, now: Date = new Date()): VenueOpenStatus {
  const { day, minutes } = getMadridParts(now);
  const todaySlots = venue.schedule.weekly[day] ?? [];
  const allEmpty = DAY_ORDER.every((d) => (venue.schedule.weekly[d] ?? []).length === 0);

  if (allEmpty) {
    return {
      state: "unknown",
      label: "Часы работы не подтверждены",
      detail: venue.schedule.holiday_notes ?? "Уточните график у ресторана.",
    };
  }

  if (todaySlots.length === 0) {
    // Find next open day
    const idx = DAY_ORDER.indexOf(day);
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = DAY_ORDER[(idx + offset) % 7];
      const nextSlots = venue.schedule.weekly[nextDay] ?? [];
      if (nextSlots.length > 0) {
        return {
          state: "closed_today",
          label: "Сегодня выходной",
          detail: `Откроется: ${DAY_LABELS_RU[nextDay].toLowerCase()}, ${nextSlots[0].start}`,
        };
      }
    }
    return { state: "closed_today", label: "Сегодня закрыто", detail: "" };
  }

  for (const slot of todaySlots) {
    if (isInsideSlot(minutes, slot)) {
      return {
        state: "open",
        label: "Сейчас открыто",
        detail: `${slot.label ? `${slot.label}: ` : ""}${slot.start}–${slot.end}`,
      };
    }
  }

  // Between two slots today => siesta / break
  const sorted = [...todaySlots].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
  const nextSlot = sorted.find((s) => toMinutes(s.start) > minutes);
  const prevSlot = [...sorted].reverse().find((s) => toMinutes(s.end) <= minutes);

  if (nextSlot && prevSlot) {
    return {
      state: "siesta",
      label: "Перерыв (сиеста)",
      detail: `Откроется в ${nextSlot.start}${nextSlot.label ? ` (${nextSlot.label.toLowerCase()})` : ""}`,
    };
  }
  if (nextSlot) {
    return {
      state: "closed_now",
      label: "Ещё закрыто",
      detail: `Откроется сегодня в ${nextSlot.start}`,
    };
  }
  const idx = DAY_ORDER.indexOf(day);
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = DAY_ORDER[(idx + offset) % 7];
    const nextSlots = venue.schedule.weekly[nextDay] ?? [];
    if (nextSlots.length > 0) {
      return {
        state: "closed_now",
        label: "Уже закрыто",
        detail: `Откроется: ${DAY_LABELS_RU[nextDay].toLowerCase()}, ${nextSlots[0].start}`,
      };
    }
  }
  return { state: "closed_now", label: "Сейчас закрыто", detail: "" };
}

export function resolveActiveOverrides(overrides: Override[], now: Date = new Date()): Override[] {
  const nowMs = now.getTime();
  return overrides.filter((ov) => {
    const exp = Date.parse(ov.expires_at);
    return Number.isFinite(exp) && exp > nowMs;
  });
}

export function getEffectiveState(
  targetType: "MenuItem" | "MenuOffer",
  targetId: string,
  basePrice: number | null,
  activeOverrides: Override[],
): EffectiveState {
  let price: number | null = basePrice;
  let outOfStock = false;
  const notes: string[] = [];

  for (const ov of activeOverrides) {
    if (ov.target_type !== targetType || ov.target_id !== targetId) continue;
    if (ov.action === "out_of_stock") {
      outOfStock = true;
      if (typeof ov.payload.reason === "string") notes.push(ov.payload.reason);
    } else if (ov.action === "price_override" && typeof ov.payload.new_price === "number") {
      price = ov.payload.new_price;
      if (typeof ov.payload.reason === "string") notes.push(ov.payload.reason);
    } else if (ov.action === "note" && typeof ov.payload.note === "string") {
      notes.push(ov.payload.note);
    } else if (ov.action === "swap" && typeof ov.payload.note === "string") {
      notes.push(ov.payload.note);
    }
  }

  return { price, originalPrice: basePrice, outOfStock, notes };
}

/**
 * Single data-loader seam (ADR-0003 / ADR-0004).
 * Reads compiled base_context.json (built from base_context.md via ADR-0009)
 * plus daily_overrides.json filtered in Europe/Madrid.
 */
export function loadVenueContext(slug: string, now: Date = new Date()): VenueContextLoaded | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const dir = path.join(VENUES_DIR, slug);
  const basePath = path.join(dir, "base_context.json");
  if (!fs.existsSync(basePath)) return null;

  const base = JSON.parse(fs.readFileSync(basePath, "utf8")) as BaseContextFile;
  const ovPath = path.join(dir, "daily_overrides.json");
  let rawOverrides: Override[] = [];
  if (fs.existsSync(ovPath)) {
    const parsed = JSON.parse(fs.readFileSync(ovPath, "utf8")) as DailyOverridesFile;
    if (Array.isArray(parsed.overrides)) rawOverrides = parsed.overrides;
  }

  const activeOverrides = resolveActiveOverrides(rawOverrides, now);
  const madrid = getMadridParts(now);

  return {
    venue: base.venue,
    items: base.items,
    offers: base.offers,
    activeOverrides,
    madridNowIso: now.toISOString(),
    madridDisplayTime: madrid.display,
  };
}

export function formatEur(amount: number | null): string {
  if (amount === null) return "уточнить в карте";
  return `${amount.toFixed(2).replace(".", ",")} €`;
}

export function formatUpdatedDateRu(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: MADRID_TZ,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function getDisplayTitle(item: MenuItem): string {
  return item.display_name && item.display_name.trim().length > 0
    ? item.display_name
    : item.name_original;
}

export function buildSchemaOrgJsonLd(ctx: VenueContextLoaded): Record<string, unknown> {
  const { venue, items, activeOverrides } = ctx;
  const daySchema: Record<DayOfWeek, string> = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  const openingHoursSpecification = DAY_ORDER.flatMap((d) =>
    (venue.schedule.weekly[d] ?? []).map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: daySchema[d],
      opens: s.start,
      closes: s.end,
    })),
  );

  const sectionMap = new Map<string, MenuItem[]>();
  for (const item of items) {
    const arr = sectionMap.get(item.category) ?? [];
    arr.push(item);
    sectionMap.set(item.category, arr);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: venue.name,
    description: venue.story,
    servesCuisine: ["Asian Fusion", "Chinese", "Japanese", "Sushi", "Thai"],
    priceRange: venue.logistics.price_range ?? undefined,
    address: venue.logistics.address ?? undefined,
    telephone: venue.logistics.phone ?? undefined,
    geo: venue.logistics.geo
      ? {
          "@type": "GeoCoordinates",
          latitude: venue.logistics.geo.lat,
          longitude: venue.logistics.geo.lng,
        }
      : undefined,
    openingHoursSpecification,
    hasMenu: {
      "@type": "Menu",
      name: `Меню ${venue.name}`,
      inLanguage: venue.content_language,
      hasMenuSection: Array.from(sectionMap.entries()).map(([cat, catItems]) => ({
        "@type": "MenuSection",
        name: cat,
        hasMenuItem: catItems.map((item) => {
          const eff = getEffectiveState("MenuItem", item.id, item.price, activeOverrides);
          return {
            "@type": "MenuItem",
            name: getDisplayTitle(item),
            alternateName: item.name_original,
            description: item.highlight_story ?? undefined,
            image: item.image_url ?? undefined,
            nutrition: item.nutrition
              ? {
                  "@type": "NutritionInformation",
                  calories: item.nutrition.kcal != null ? `${item.nutrition.kcal} kcal` : undefined,
                  proteinContent: item.nutrition.protein_g != null ? `${item.nutrition.protein_g} g` : undefined,
                  fatContent: item.nutrition.fat_g != null ? `${item.nutrition.fat_g} g` : undefined,
                  carbohydrateContent: item.nutrition.carbs_g != null ? `${item.nutrition.carbs_g} g` : undefined,
                }
              : undefined,
            offers:
              eff.price !== null
                ? {
                    "@type": "Offer",
                    price: eff.price.toFixed(2),
                    priceCurrency: "EUR",
                    availability: eff.outOfStock
                      ? "https://schema.org/OutOfStock"
                      : "https://schema.org/InStock",
                  }
                : undefined,
          };
        }),
      })),
    },
  };
}
