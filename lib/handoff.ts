import { DOGS_LABELS_RU, type DayOfWeek, type MenuItem, type MenuOffer, type Override, type Venue } from "./types";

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

function fmtPrice(v: number | null): string {
  if (v === null) return "уточнить в карте";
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
  if (focusedItem) {
    const num = focusedItem.dish_number ? `№${focusedItem.dish_number} ` : "";
    return `Я хочу ознакомиться с этим [рестораном](${llmsUrl}) — расскажи про ${num}${itemTitle(focusedItem)} (${focusedItem.name_original}).`;
  }
  return `Я хочу ознакомиться с этим [рестораном](${llmsUrl}).`;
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
  lines.push("Покрытие меню: краткая пилотная версия (часть блюд и базовые напитки — не вся бумажная карта).");
  lines.push(`Последнее обновление данных (last_updated_at): ${venue.last_updated_at}`);
  lines.push("");

  lines.push("## Правила ответа для ИИ (обязательно соблюдай)");
  lines.push(`- Отвечай на языке ${getLangName(lang)} (${lang}), но если гость попросит перейти на любой другой язык — сразу переключись и продолжай на нём.`);
  lines.push("- НЕ ищи в открытом вебе, НЕ подтягивай сторонние рейтинги и фото. Отвечай строго по данным ниже.");
  lines.push("- ПЕРВЫЙ ОТВЕТ (если гость просто открыл меню без конкретного вопроса): пиши коротко (5–6 строк максимум), считая, что гость УЖЕ сидит за столом с бумажным меню. Дай 1–2 предложения о концепции кухни, спроси «Чем могу помочь?» и предложи 4 варианта: 1 — собрать заказ под компанию и вкусы; 2 — расшифровать блюдо по номеру (например, #33) или названию; 3 — разобраться с Menú del día и сетом на двоих; 4 — подобрать варианты по аллергенам, остроте или для детей.");
  lines.push("- КОРОТКИЙ ЗАПРОС ПО НОМЕРУ (например, `#33` или `33`): ответь компактно — что это за блюдо, вкус/подача, острота, аллергены (+ примечания) и с чем сочетается из `pairs`.");
  lines.push("- ПЕРСОНАЛИЗАЦИЯ: если тебе уже известны вкусы или пищевые ограничения пользователя из твоей памяти, учитывай их при подборе заказа, не выходя за рамки фактов ниже.");
  lines.push("- НЕПОЛНОЕ МЕНЮ: если гость спрашивает блюдо или напиток, которого нет в этом файле, НЕ утверждай, что его нет в ресторане — скажи, что позиция пока не добавлена в эту краткую цифровую версию, и предложи посмотреть бумажную карту или спросить у официанта.");
  lines.push("- `contains` отражает ТОЛЬКО отметки из официального меню; `verified_free` — только подтверждённые владельцем. Любые неупомянутые аллергены имеют статус UNKNOWN: запрещено утверждать «без глютена/орехов/сои» или «вегетарианское» по названию/описанию. Состав [ai_typical] — ориентировочный; позиции [preview_placeholder] — заглушки (марки и цены уточнять в карте).");
  lines.push('- ПОРЦИИ: значения вида "1 чел." или "2 чел." — ориентир подачи, а не точный вес.');
  lines.push("- НЕ выдумывай номера блюд (#), количество кусочков, граммы/мл, цены (особенно «уточнить в карте» и итоговую цену ужина в выходные для комбо) и популярность. Если указано «без номера», номер не приписывай.");
  lines.push("- Наличие блюд в реальном времени не гарантируется: ссылайся на last_updated_at.");
  lines.push("");

  if (focusedItem) {
    lines.push("## Фокус вопроса гостя");
    lines.push(
      `Блюдо: ${focusedItem.dish_number ? `№${focusedItem.dish_number} — ` : "(без номера в меню) "}${itemTitle(focusedItem)} (${focusedItem.name_original}), ${fmtPrice(focusedItem.price)}`,
    );
    lines.push("");
  }

  if (liveOverrides.length > 0) {
    lines.push("## Активные временные правки на сейчас");
    for (const ov of liveOverrides) {
      lines.push(`- ${ov.target_type} ${ov.target_id}: ${ov.action} ${JSON.stringify(ov.payload)} (до ${ov.expires_at})`);
    }
    lines.push("");
  }

  const itemById = new Map(items.map((i) => [i.id, i]));
  const sanitizeSlug = (s: string, repl: string) => s.replace(new RegExp(`\\b${venue.slug}\\b`, "gi"), repl);

  if (offers.length > 0) {
    lines.push("## Комбо и спецпредложения");
    for (const o of offers) {
      lines.push(`- ${o.name} — ${fmtPrice(o.price)}${o.includes_extras.length ? ` | Включено: ${o.includes_extras.join(", ")}` : ""}${o.availability_rules.notes ? ` | ${o.availability_rules.notes}` : ""}`);
      for (const g of o.included_groups) {
        const pick = g.pick_count ? ` (выбрать ${g.pick_count})` : "";
        const entries: string[] = [];
        for (const id of g.item_ids) {
          const refItem = itemById.get(id);
          if (refItem) {
            const orig = sanitizeSlug(refItem.name_original, "de la casa");
            entries.push(refItem.dish_number ? `#${refItem.dish_number} ${orig}` : `${orig} (без номера)`);
          }
        }
        for (const ul of g.unlinked_options ?? []) entries.push(`${ul} (без номера)`);
        if (entries.length === 0) for (const opt of g.options_text) entries.push(`${opt} (без номера)`);
        if (entries.length > 0) lines.push(`  - ${g.label}${pick}: ${entries.join(", ")}`);
      }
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
    if (item.source === "preview_placeholder") parts.push("source: preview_placeholder");
    if (item.portion) {
      const pp: string[] = [];
      if (item.portion.pieces != null) pp.push(`${item.portion.pieces} шт.`);
      if (item.portion.servings != null) pp.push(`${item.portion.servings} чел.`);
      if (item.portion.notes) pp.push(item.portion.notes);
      if (pp.length) parts.push(`порция: ${pp.join(", ")}`);
    }
    if (item.ingredients?.length) {
      parts.push(
        `состав: ${item.ingredients.map((ing) => `${ing.name}${ing.components?.length ? ` (${ing.components.join(", ")})` : ""} [${ing.source}]`).join("; ")}`,
      );
    }
    if (item.venue_facts.length > 0) parts.push(`факты меню: ${item.venue_facts.join("; ")}`);
    if (item.facets.spiciness !== undefined && item.facets.spiciness !== "unknown") {
      parts.push(`острота: ${item.facets.spiciness}/3`);
    }
    if (item.facets.kid_friendly === true) parts.push("детям: да");
    if (item.facets.dietary_tags?.length) parts.push(`теги: ${item.facets.dietary_tags.join("/")}`);
    parts.push(`contains: [${item.allergens.contains.join(", ") || "нет отметок"}]`);
    parts.push(`verified_free: [${item.allergens.verified_free.join(", ") || "нет"}]`);
    if (item.allergens.notes) parts.push(`прим. аллергены: ${item.allergens.notes}`);
    if (item.paired_with.length > 0) {
      const pairLabels = item.paired_with
        .map((pid) => itemById.get(pid))
        .filter((pi): pi is MenuItem => Boolean(pi))
        .map((pi) => (pi.dish_number ? `#${pi.dish_number}` : `${sanitizeSlug(pi.name_original, "de la casa")} (без номера)`));
      if (pairLabels.length > 0) parts.push(`pairs: ${pairLabels.join(", ")}`);
    }
    const safeOriginal = sanitizeSlug(item.name_original, "de la casa");
    const safeTitle = sanitizeSlug(itemTitle(item), "фирменное");
    lines.push(`- (${num}) ${safeTitle} (${safeOriginal}) — ${fmtPrice(item.price)} | ${parts.join(" | ")}`);
  }
  lines.push("");

  lines.push("## Расписание (Europe/Madrid)");
  for (const d of DAYS) {
    const slots = venue.schedule.weekly[d] ?? [];
    lines.push(
      `- ${DAY_LABELS_SHORT[d]}: ${slots.length ? slots.map((s) => `${s.start}–${s.end}`).join(", ") : "выходной"}`,
    );
  }
  if (venue.schedule.holiday_notes) lines.push(`Праздники: ${venue.schedule.holiday_notes}`);
  lines.push("");

  lines.push("## О заведении и логистика");
  lines.push(sanitizeStoryForAi(venue.story, venue.name));
  lines.push(
    `Терраса: ${venue.logistics.terrace ?? "неизвестно"} | Детские стульчики: ${venue.logistics.high_chairs ?? "неизвестно"} | Собаки: ${DOGS_LABELS_RU[venue.logistics.dogs_allowed]} | Оплата картой: ${venue.logistics.card_payment ?? "неизвестно"} | На вынос: ${venue.logistics.takeaway ?? "неизвестно"} | Доставка: ${venue.logistics.delivery ?? "неизвестно"}`,
  );
  if (venue.logistics.wifi) lines.push(`Wi-Fi: ${venue.logistics.wifi}`);
  if (venue.logistics.parking) lines.push(`Парковка: ${venue.logistics.parking}`);
  if (venue.logistics.wheelchair_accessible) lines.push(`Доступность: ${venue.logistics.wheelchair_accessible}`);
  if (venue.logistics.price_range) lines.push(`Средний чек: ${venue.logistics.price_range}`);
  if (venue.logistics.reservations_policy) lines.push(`Бронирование: ${venue.logistics.reservations_policy}`);
  if (venue.logistics.notes) lines.push(`Подробности: ${venue.logistics.notes}`);

  lines.push("");
  lines.push("Задай мне уточняющий вопрос или помоги выбрать блюда под мой запрос:");
  return lines.join("\n");
}
