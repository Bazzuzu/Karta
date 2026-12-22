import type { DayOfWeek, MenuItem, MenuOffer, Override, Venue } from "./types";

const DAY_LABELS_SHORT: Record<DayOfWeek, string> = {
  mon: "Пн",
  tue: "Вт",
  wed: "Ср",
  thu: "Чт",
  fri: "Пт",
  sat: "Сб",
  sun: "Вс",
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
  if (typeof navigator === "undefined") return "ru";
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

function fmtPrice(v: number): string {
  return `${v.toFixed(2).replace(".", ",")} €`;
}

function itemTitle(item: MenuItem): string {
  return item.display_name && item.display_name.trim().length > 0
    ? item.display_name
    : item.name_original;
}

export function buildShortDeepLinkPrompt(
  llmsUrl: string,
  focusedItem: MenuItem | null,
  lang: HandoffLang = "ru",
): string {
  const dishRef = focusedItem
    ? `${focusedItem.dish_number ? `#${focusedItem.dish_number} ` : ""}${focusedItem.name_original}`
    : "";

  if (lang === "es") {
    return focusedItem
      ? `Quiero conocer este [restaurante](${llmsUrl}) — cuéntame sobre ${dishRef}.`
      : `Quiero conocer este [restaurante](${llmsUrl}).`;
  }
  if (lang === "en") {
    return focusedItem
      ? `I'd like to explore this [restaurant](${llmsUrl}) — tell me about ${dishRef}.`
      : `I'd like to explore this [restaurant](${llmsUrl}).`;
  }
  if (lang === "de") {
    return focusedItem
      ? `Ich möchte dieses [Restaurant](${llmsUrl}) kennenlernen — erzähl mir mehr über ${dishRef}.`
      : `Ich möchte dieses [Restaurant](${llmsUrl}) kennenlernen.`;
  }
  if (lang === "fr") {
    return focusedItem
      ? `Je souhaite découvrir ce [restaurant](${llmsUrl}) — parle-moi de ${dishRef}.`
      : `Je souhaite découvrir ce [restaurant](${llmsUrl}).`;
  }
  // ru
  if (focusedItem) {
    const num = focusedItem.dish_number ? `№${focusedItem.dish_number} ` : "";
    return `Я хочу ознакомиться с этим [рестораном](${llmsUrl}) — расскажи про ${num}${itemTitle(focusedItem)} (${focusedItem.name_original}).`;
  }
  return `Я хочу ознакомиться с этим [рестораном](${llmsUrl}).`;
}

function sanitizeNotesForAi(notes: string | null): string | null {
  if (!notes) return null;
  const cleaned = notes
    .replace(/Адрес:[^.]*\.\s*/gi, "")
    .replace(/Телефон:[^.]*\.\s*/gi, "")
    .replace(/Ссылка меню из Google:[^.]*\.\s*/gi, "")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/Plus Code:[^)]*/gi, "")
    .replace(/\b\d{2}\.\d+,\s*\d+\.\d+\b/g, "")
    .replace(/\+\d[\d\s-]{6,}/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned.length > 0 ? cleaned : null;
}

function sanitizeStoryForAi(story: string, venueName: string): string {
  const escaped = venueName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const out = story
    .replace(new RegExp(escaped, "gi"), "заведение")
    .replace(/\bYaho\s+Restaurant\s+D[eé]nia\b/gi, "заведение")
    .replace(/\bYaho\b/gi, "заведение")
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
    lang = "ru",
    now = new Date(),
  } = params;
  const nowMs = now.getTime();
  const liveOverrides = activeOverrides.filter((ov) => {
    const exp = Date.parse(ov.expires_at);
    return Number.isFinite(exp) && exp > nowMs;
  });

  const lines: string[] = [];
  lines.push("# Ресторан в Дении");
  lines.push(`Источник данных (llms.txt): ${llmsUrl}`);
  lines.push(`Предпочтительный язык ответа: ${getLangName(lang)} (${lang})`);
  lines.push(`Текущее время: ${getMadridNowDisplay(now)}`);
  lines.push(`Последнее обновление данных (last_updated_at): ${venue.last_updated_at}`);
  lines.push("");

  lines.push("## Правила ответа для ИИ (обязательно соблюдай)");
  lines.push(`- Отвечай на языке ${getLangName(lang)} (${lang}), но если гость попросит перейти на любой другой язык — сразу переключись и продолжай на нём.`);
  lines.push("- НЕ ищи в открытом вебе, НЕ подтягивай сторонние рейтинги и фото. Отвечай строго по данным ниже. Название, адрес и телефон намеренно убраны — если гость их спросит, отправь его на страницу меню.");
  lines.push("- НЕ выдумывай номера блюд (#), количество кусочков, граммы/мл, ингредиенты или цены. Если указано «без номера», номер не приписывай.");
  lines.push("- ПЕРВЫЙ ОТВЕТ (если гость просто знакомится с рестораном без конкретного вопроса): пиши максимально коротко (5–6 строк максимум), считая, что гость УЖЕ в ресторане или рядом. Дай 1–2 коротких предложения о концепции кухни, спроси «Чем могу помочь?» и предложи 3–4 коротких пронумерованных варианта (1 — популярные блюда, 2 — детям / не острое, 3 — Menú del día, 4 — аллергены/ограничения), чтобы можно было ответить просто цифрой.");
  lines.push("- Называя блюдо (в следующих ответах), сохраняй его реальный номер (если есть) и оригинальное испанское название.");
  lines.push("- Аллергены (EU Reg 1169/2011): строгая тройная логика — contains (содержит) / verified_free (подтверждено владельцем отсутствует) / всё остальное = unknown (неизвестно). КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО делать вывод «без глютена / без орехов / без сои» по названию блюда. Даже для verified_free напоминай предупредить официанта при тяжелой аллергии.");
  lines.push("- Наличие блюд в реальном времени не гарантируется: ссылайся на last_updated_at.");
  lines.push("");

  if (focusedItem) {
    lines.push("## Фокус вопроса гостя");
    lines.push(
      `Блюдо: ${focusedItem.dish_number ? `№${focusedItem.dish_number} — ` : "(без номера в меню) "}${itemTitle(focusedItem)} (${focusedItem.name_original}), ${fmtPrice(focusedItem.price)}`,
    );
    lines.push("");
  }

  lines.push("## О заведении и логистика");
  lines.push(sanitizeStoryForAi(venue.story, venue.name));
  lines.push(
    `Терраса: ${venue.logistics.terrace ?? "неизвестно"} | Детские стульчики: ${venue.logistics.high_chairs ?? "неизвестно"} | Собаки: ${venue.logistics.dogs_allowed ?? "неизвестно"} | Оплата картой: ${venue.logistics.card_payment ?? "неизвестно"} | На вынос: ${venue.logistics.takeaway ?? "неизвестно"} | Доставка: ${venue.logistics.delivery ?? "неизвестно"}`,
  );
  if (venue.logistics.parking) lines.push(`Парковка: ${venue.logistics.parking}`);
  const safeNotes = sanitizeNotesForAi(venue.logistics.notes);
  if (safeNotes) lines.push(`Подробности: ${safeNotes}`);
  lines.push("");

  lines.push("## Расписание (Europe/Madrid)");
  for (const d of DAYS) {
    const slots = venue.schedule.weekly[d] ?? [];
    lines.push(
      `- ${DAY_LABELS_SHORT[d]}: ${slots.length ? slots.map((s) => `${s.start}–${s.end}`).join(", ") : "выходной"}`,
    );
  }
  if (venue.schedule.holiday_notes) {
    lines.push(`Праздники: ${venue.schedule.holiday_notes.replace(/\+\d[\d\s-]{6,}/g, "(телефон на странице меню)")}`);
  }
  lines.push("");

  if (liveOverrides.length > 0) {
    lines.push("## Активные временные правки на сейчас");
    for (const ov of liveOverrides) {
      lines.push(`- ${ov.target_type} ${ov.target_id}: ${ov.action} ${JSON.stringify(ov.payload)} (до ${ov.expires_at})`);
    }
    lines.push("");
  }

  if (offers.length > 0) {
    lines.push("## Комбо и спецпредложения");
    for (const o of offers) {
      lines.push(`- ${o.name} — ${fmtPrice(o.price)}${o.includes_extras.length ? ` | Включено: ${o.includes_extras.join(", ")}` : ""}${o.availability_rules.notes ? ` | ${o.availability_rules.notes}` : ""}`);
    }
    lines.push("");
  }

  lines.push("## Меню");
  let currentCat = "";
  for (const item of items) {
    if (item.category !== currentCat) {
      currentCat = item.category;
      lines.push(`\n### ${currentCat}`);
    }
    const num = item.dish_number ? `№${item.dish_number}` : "без номера";
    const parts: string[] = [];
    if (item.portion) {
      const pp: string[] = [];
      if (item.portion.pieces !== undefined && item.portion.pieces !== null) pp.push(`${item.portion.pieces} шт.`);
      if (item.portion.weight_g !== undefined && item.portion.weight_g !== null) pp.push(`${item.portion.weight_g} г`);
      if (item.portion.volume_ml !== undefined && item.portion.volume_ml !== null) pp.push(`${item.portion.volume_ml} мл`);
      if (item.portion.servings !== undefined && item.portion.servings !== null) pp.push(`на ${item.portion.servings} чел.`);
      if (item.portion.notes) pp.push(item.portion.notes);
      if (pp.length) parts.push(`порция: ${pp.join(", ")}`);
    }
    if (item.ingredients?.length) {
      parts.push(
        `состав: ${item.ingredients.map((ing) => `${ing.name}${ing.components?.length ? ` (${ing.components.join(", ")})` : ""}`).join("; ")}`,
      );
    }
    if (item.venue_facts.length > 0) parts.push(`факты: ${item.venue_facts.join("; ")}`);
    if (item.facets.spiciness !== undefined && item.facets.spiciness !== "unknown") {
      parts.push(`острота: ${item.facets.spiciness}/3`);
    }
    if (item.facets.cooking_method && item.facets.cooking_method !== "unknown") {
      parts.push(`приготовление: ${item.facets.cooking_method}`);
    }
    if (item.facets.richness && item.facets.richness !== "unknown") {
      parts.push(`жирность: ${item.facets.richness}`);
    }
    if (item.facets.kid_friendly === true) parts.push("детям: да");
    parts.push(`contains: [${item.allergens.contains.join(", ") || "нет отметок"}]`);
    parts.push(`verified_free: [${item.allergens.verified_free.join(", ") || "нет"}]`);
    if (item.allergens.notes) parts.push(`прим. аллергены: ${item.allergens.notes}`);
    const safeOriginal = item.name_original.replace(new RegExp(`\\b${venue.slug}\\b`, "gi"), "de la casa");
    const safeTitle = itemTitle(item).replace(new RegExp(`\\b${venue.slug}\\b`, "gi"), "фирменное");
    lines.push(`- (${num}) ${safeTitle} (${safeOriginal}) — ${fmtPrice(item.price)} | ${parts.join(" | ")}`);
  }

  lines.push("");
  lines.push("Задай мне уточняющий вопрос или помоги выбрать блюда под мой запрос:");
  return lines.join("\n");
}
