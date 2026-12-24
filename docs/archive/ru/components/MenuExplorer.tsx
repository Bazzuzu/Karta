"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buildContextFileUrl } from "@/lib/config";
import {
  buildFullHandoffContext,
  buildShortDeepLinkPrompt,
  detectDeviceHandoffLang,
  HANDOFF_LANGUAGES,
  type HandoffLang,
} from "@/lib/handoff";
import {
  ALLERGEN_LABELS_RU,
  type AllergenCode,
  type MenuItem,
  type MenuOffer,
  type Override,
  type Venue,
} from "@/lib/types";

interface MenuExplorerProps {
  venue: Venue;
  lastUpdatedDisplay: string;
  items: MenuItem[];
  offers: MenuOffer[];
  activeOverrides: Override[];
}

const COMMON_ALLERGEN_FILTERS: AllergenCode[] = [
  "gluten",
  "crustaceans",
  "peanuts",
  "nuts",
  "soybeans",
  "milk",
  "eggs",
  "fish",
  "sesame",
  "molluscs",
];

function computeEffective(
  targetType: "MenuItem" | "MenuOffer",
  targetId: string,
  basePrice: number | null,
  activeOverrides: Override[],
) {
  const nowMs = Date.now();
  let price: number | null = basePrice;
  let outOfStock = false;
  const notes: string[] = [];
  for (const ov of activeOverrides) {
    const exp = Date.parse(ov.expires_at);
    if (!Number.isFinite(exp) || exp <= nowMs) continue;
    if (ov.target_type !== targetType || ov.target_id !== targetId) continue;
    if (ov.action === "out_of_stock") {
      outOfStock = true;
      if (typeof ov.payload.reason === "string") notes.push(ov.payload.reason);
    } else if (ov.action === "price_override" && typeof ov.payload.new_price === "number") {
      price = ov.payload.new_price;
      if (typeof ov.payload.reason === "string") notes.push(ov.payload.reason);
    } else if ((ov.action === "note" || ov.action === "swap") && typeof ov.payload.note === "string") {
      notes.push(ov.payload.note);
    }
  }
  return { price, originalPrice: basePrice, outOfStock, notes };
}

function fmtPrice(value: number | null): string {
  if (value === null) return "уточнить в карте";
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function getTitle(item: MenuItem): string {
  return item.display_name && item.display_name.trim().length > 0
    ? item.display_name
    : item.name_original;
}

function getSpiceInfo(spiciness: NonNullable<MenuItem["facets"]>["spiciness"]): {
  label: string;
  symbol: string;
  isSpicy: boolean;
} | null {
  if (spiciness === 0) return { label: "Не острое", symbol: "○", isSpicy: false };
  if (spiciness === 1) return { label: "Слабо острое (1/3)", symbol: "▲", isSpicy: true };
  if (spiciness === 2) return { label: "Средне острое (2/3)", symbol: "▲▲", isSpicy: true };
  if (spiciness === 3) return { label: "Очень острое (3/3)", symbol: "▲▲▲", isSpicy: true };
  return null;
}

function attachClosedByFallback(dialog: HTMLDialogElement | null): (() => void) | undefined {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return undefined;
  let pressedOutside = false;
  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  const onDown = (e: PointerEvent) => {
    pressedOutside = isOutside(e);
  };
  const onUp = (e: PointerEvent) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  };
  dialog.addEventListener("pointerdown", onDown);
  dialog.addEventListener("pointerup", onUp);
  return () => {
    dialog.removeEventListener("pointerdown", onDown);
    dialog.removeEventListener("pointerup", onUp);
  };
}

export default function MenuExplorer({
  venue,
  lastUpdatedDisplay,
  items,
  offers,
  activeOverrides,
}: MenuExplorerProps) {
  const searchId = useId();
  const dishTitleId = useId();
  const aiTitleId = useId();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filterKidFriendly, setFilterKidFriendly] = useState(false);
  const [filterMild, setFilterMild] = useState(false);
  const [filterSpicy, setFilterSpicy] = useState(false);
  const [filterShareable, setFilterShareable] = useState(false);
  const [excludedAllergens, setExcludedAllergens] = useState<AllergenCode[]>([]);

  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const dishDialogRef = useRef<HTMLDialogElement>(null);

  const aiDialogRef = useRef<HTMLDialogElement>(null);
  const [aiFocusItem, setAiFocusItem] = useState<MenuItem | null>(null);
  const [handoffLang, setHandoffLang] = useState<HandoffLang>("ru");
  const contextUrl = useMemo(() => buildContextFileUrl(venue.slug), [venue.slug]);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);

  // Safari fallback for <dialog closedby="any"> (Modern Web Guidance)
  useEffect(() => attachClosedByFallback(dishDialogRef.current), []);
  useEffect(() => attachClosedByFallback(aiDialogRef.current), []);
  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
    setHandoffLang(detectDeviceHandoffLang());
  }, []);

  const itemById = useMemo(() => {
    const m = new Map<string, MenuItem>();
    for (const i of items) m.set(i.id, i);
    return m;
  }, [items]);

  const categories = useMemo(() => {
    const out: string[] = [];
    const seen = new Set<string>();
    for (const item of items) {
      if (!seen.has(item.category)) {
        seen.add(item.category);
        out.push(item.category);
      }
    }
    return out;
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (filterKidFriendly && item.facets?.kid_friendly !== true) return false;
      if (filterMild && item.facets?.spiciness !== 0) return false;
      if (
        filterSpicy &&
        !(
          item.facets?.spiciness === 1 ||
          item.facets?.spiciness === 2 ||
          item.facets?.spiciness === 3
        )
      ) {
        return false;
      }
      if (filterShareable && item.facets?.shareable !== true) return false;
      // Strict EU 1169/2011 triple logic: excluding an allergen ONLY keeps verified_free dishes
      for (const a of excludedAllergens) {
        if (!item.allergens.verified_free.includes(a)) return false;
      }
      if (q.length > 0) {
        const hay = [
          getTitle(item),
          item.name_original,
          item.dish_number ?? "",
          item.category,
          item.highlight_story ?? "",
          ...item.venue_facts,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    items,
    query,
    selectedCategory,
    filterKidFriendly,
    filterMild,
    filterSpicy,
    filterShareable,
    excludedAllergens,
  ]);

  const groupedFiltered = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filteredItems) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== "all" ||
    filterKidFriendly ||
    filterMild ||
    filterSpicy ||
    filterShareable ||
    excludedAllergens.length > 0;

  function resetFilters() {
    setQuery("");
    setSelectedCategory("all");
    setFilterKidFriendly(false);
    setFilterMild(false);
    setFilterSpicy(false);
    setFilterShareable(false);
    setExcludedAllergens([]);
  }

  function toggleAllergen(code: AllergenCode) {
    setExcludedAllergens((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  }

  function openDish(item: MenuItem) {
    setActiveDish(item);
    const dlg = dishDialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function openAiHandoff(focusItem: MenuItem | null) {
    if (dishDialogRef.current?.open) dishDialogRef.current.close();
    setAiFocusItem(focusItem);
    setCopyFeedback(null);
    const dlg = aiDialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function getContextPayload(): { fullText: string; shortPrompt: string; llmsUrl: string } {
    const fullText = buildFullHandoffContext({
      venue,
      items,
      offers,
      activeOverrides,
      llmsUrl: contextUrl,
      focusedItem: aiFocusItem,
      lang: handoffLang,
    });
    const shortPrompt = buildShortDeepLinkPrompt(
      contextUrl,
      aiFocusItem,
      handoffLang,
    );
    return { fullText, shortPrompt, llmsUrl: contextUrl };
  }

  function getProviderHref(provider: "chatgpt" | "claude" | "gemini"): string {
    if (provider === "gemini") return "https://gemini.google.com/app";
    const encoded = encodeURIComponent(
      buildShortDeepLinkPrompt(contextUrl, aiFocusItem, handoffLang),
    );
    return provider === "chatgpt"
      ? `https://chatgpt.com/?q=${encoded}`
      : `https://claude.ai/new?q=${encoded}`;
  }

  async function copyText(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    }
  }

  function handleProviderClick(provider: "chatgpt" | "claude" | "gemini") {
    const { fullText } = getContextPayload();
    const label =
      provider === "chatgpt" ? "ChatGPT" : provider === "claude" ? "Claude" : "Gemini";
    void copyText(fullText).then((copied) => {
      setCopyFeedback(
        copied
          ? `Контекст скопирован в буфер обмена (${Math.round(fullText.length / 1000)} КБ). Если ссылка в ${label} не загрузится сама — просто вставьте текст в чат.`
          : `Открываем ${label}. Скопировать автоматически не вышло — нажмите «Скопировать контекст» ниже.`,
      );
    });
  }

  async function handleCopyShortPrompt() {
    const { shortPrompt } = getContextPayload();
    const copied = await copyText(shortPrompt);
    setCopyFeedback(
      copied
        ? "Скопировано — вставьте в ваш ИИ."
        : "Не удалось скопировать автоматически — разрешите доступ к буферу обмена в браузере или откройте ссылку llms.txt ниже.",
    );
  }

  async function handleCopyOnly() {
    const { fullText } = getContextPayload();
    const copied = await copyText(fullText);
    setCopyFeedback(
      copied
        ? `✓ Готово! Весь контекст меню (${Math.round(fullText.length / 1000)} КБ) скопирован — вставьте его в любой чат (ChatGPT, Claude, Gemini).`
        : "Не удалось скопировать автоматически — разрешите доступ к буферу обмена в браузере или откройте ссылку llms.txt ниже.",
    );
  }

  async function handleShare() {
    const { fullText } = getContextPayload();
    try {
      await navigator.share({
        title: `Контекст меню — ${venue.name}`,
        text: fullText,
      });
    } catch {
      // User canceled share sheet
    }
  }

  const activeDishEff = activeDish
    ? computeEffective("MenuItem", activeDish.id, activeDish.price, activeOverrides)
    : null;

  return (
    <div className="space-y-6">
      {/* Search & Quick Filters */}
      <section aria-labelledby="filters-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="filters-heading" className="text-xl font-bold text-text">
            Меню
          </h2>
          <button
            type="button"
            onClick={() => openAiHandoff(null)}
            className="touch-target inline-flex items-center gap-2 rounded-chip bg-accent px-4 py-2 text-sm font-bold text-accent-text transition-colors hover:bg-accent-hover"
          >
            <span aria-hidden="true">↗</span>
            <span>Продолжить с ИИ</span>
          </button>
        </div>

        <div>
          <label htmlFor={searchId} className="block text-sm font-semibold text-text">
            Поиск по блюду, номеру или описанию
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: 33, утка, том ям, ролл..."
            className="touch-target mt-1.5 w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-base text-text placeholder:text-text-muted"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Быстрые фильтры">
          <button
            type="button"
            aria-pressed={filterKidFriendly}
            onClick={() => setFilterKidFriendly((v) => !v)}
            className={`touch-target inline-flex items-center gap-1.5 rounded-chip border px-3.5 py-2 text-sm font-semibold transition-colors ${
              filterKidFriendly
                ? "border-accent bg-accent text-accent-text"
                : "border-border bg-surface text-text hover:bg-surface-subtle"
            }`}
          >
            <span aria-hidden="true">{filterKidFriendly ? "✓" : "○"}</span>
            <span>Детям</span>
          </button>

          <button
            type="button"
            aria-pressed={filterMild}
            onClick={() => setFilterMild((v) => !v)}
            className={`touch-target inline-flex items-center gap-1.5 rounded-chip border px-3.5 py-2 text-sm font-semibold transition-colors ${
              filterMild
                ? "border-accent bg-accent text-accent-text"
                : "border-border bg-surface text-text hover:bg-surface-subtle"
            }`}
          >
            <span aria-hidden="true">{filterMild ? "✓" : "○"}</span>
            <span>Не острое</span>
          </button>

          <button
            type="button"
            aria-pressed={filterSpicy}
            onClick={() => setFilterSpicy((v) => !v)}
            className={`touch-target inline-flex items-center gap-1.5 rounded-chip border px-3.5 py-2 text-sm font-semibold transition-colors ${
              filterSpicy
                ? "border-accent bg-accent text-accent-text"
                : "border-border bg-surface text-text hover:bg-surface-subtle"
            }`}
          >
            <span aria-hidden="true">{filterSpicy ? "✓" : "▲"}</span>
            <span>Острое</span>
          </button>

          <button
            type="button"
            aria-pressed={filterShareable}
            onClick={() => setFilterShareable((v) => !v)}
            className={`touch-target inline-flex items-center gap-1.5 rounded-chip border px-3.5 py-2 text-sm font-semibold transition-colors ${
              filterShareable
                ? "border-accent bg-accent text-accent-text"
                : "border-border bg-surface text-text hover:bg-surface-subtle"
            }`}
          >
            <span aria-hidden="true">{filterShareable ? "✓" : "○"}</span>
            <span>На компанию</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="touch-target inline-flex items-center gap-1 rounded-chip border border-border-subtle bg-surface-subtle px-3.5 py-2 text-sm font-semibold text-text hover:bg-surface"
            >
              Сбросить
            </button>
          )}
        </div>

        {/* Allergen exclusion filter (strict EU Reg 1169/2011 triple logic) */}
        <details className="rounded-card border border-border-subtle bg-surface p-3">
          <summary className="touch-target flex cursor-pointer items-center justify-between gap-2 text-sm font-bold text-text">
            <span>
              Фильтр по аллергенам (EU 1169/2011)
              {excludedAllergens.length > 0 ? ` — выбрано: ${excludedAllergens.length}` : ""}
            </span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            Строгое правило безопасности: фильтр показывает{" "}
            <strong>только блюда, где владелец подтвердил отсутствие</strong>{" "}
            выбранного аллергена (<code>verified_free</code>). Позиции со
            статусом «неизвестно» скрываются.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {COMMON_ALLERGEN_FILTERS.map((code) => {
              const active = excludedAllergens.includes(code);
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleAllergen(code)}
                  className={`touch-target inline-flex items-center gap-1.5 rounded-chip border px-3 py-1.5 text-sm font-semibold ${
                    active
                      ? "badge-allergen-free"
                      : "border-border bg-surface text-text hover:bg-surface-subtle"
                  }`}
                >
                  <span aria-hidden="true">{active ? "✓" : "○"}</span>
                  <span>Без: {ALLERGEN_LABELS_RU[code]}</span>
                </button>
              );
            })}
          </div>
        </details>

        {/* Category navigation */}
        <nav aria-label="Категории меню" className="-mx-4 overflow-x-auto px-4 pb-1">
          <ul className="flex gap-2 whitespace-nowrap">
            <li>
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`touch-target rounded-chip border px-3.5 py-2 text-sm font-semibold ${
                  selectedCategory === "all"
                    ? "border-accent bg-accent text-accent-text"
                    : "border-border-subtle bg-surface text-text hover:bg-surface-subtle"
                }`}
              >
                Все ({items.length})
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`touch-target rounded-chip border px-3.5 py-2 text-sm font-semibold ${
                    selectedCategory === cat
                      ? "border-accent bg-accent text-accent-text"
                      : "border-border-subtle bg-surface text-text hover:bg-surface-subtle"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Live polite announcement of filtered results */}
        <p aria-live="polite" className="text-sm font-medium text-text-muted">
          Найдено блюд: <strong className="text-text">{filteredItems.length}</strong>{" "}
          из {items.length}
        </p>
      </section>

      {/* Results */}
      {groupedFiltered.length === 0 ? (
        <div className="rounded-card border border-border bg-surface p-6 text-center">
          <p className="text-base font-bold text-text">
            По выбранным фильтрам блюд не найдено.
          </p>
          {excludedAllergens.length > 0 && (
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Отсутствие аллергенов (<code>verified_free</code>) пока не
              подтверждено владельцем для этого заведения. Уточните безопасные
              блюда напрямую у официанта.
            </p>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="touch-target mt-4 rounded-chip bg-accent px-5 py-2.5 text-sm font-bold text-accent-text hover:bg-accent-hover"
          >
            Показать всё меню
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedFiltered.map(([category, catItems]) => (
            <section key={category} aria-label={category}>
              <h3 className="mb-3 border-b border-border-subtle pb-1.5 text-lg font-bold text-text">
                {category}
              </h3>
              <ul className="space-y-3">
                {catItems.map((item) => {
                  const eff = computeEffective(
                    "MenuItem",
                    item.id,
                    item.price,
                    activeOverrides,
                  );
                  const spice = getSpiceInfo(item.facets?.spiciness);
                  const hasContains = item.allergens.contains.length > 0;
                  const title = getTitle(item);

                  return (
                    <li key={item.id}>
                      <article className="rounded-card border border-border-subtle bg-surface p-4 transition-colors hover:border-border">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              {item.dish_number !== null && (
                                <span className="inline-flex items-center rounded-control bg-surface-subtle px-2 py-0.5 text-xs font-bold text-text">
                                  №{item.dish_number}
                                </span>
                              )}
                              {item.source === "preview_placeholder" && (
                                <span className="badge-allergen-unknown inline-flex items-center rounded-chip px-2 py-0.5 text-xs font-semibold">
                                  пример позиции
                                </span>
                              )}
                              {eff.outOfStock && (
                                <span className="badge-closed inline-flex items-center gap-1 rounded-chip px-2 py-0.5 text-xs font-bold">
                                  <span aria-hidden="true">✕</span>
                                  <span>Нет в наличии</span>
                                </span>
                              )}
                            </div>
                            <h4 className="mt-1 text-base font-bold leading-snug text-text">
                              {title}
                            </h4>
                            <p
                              lang={venue.menu_language}
                              className="mt-0.5 text-sm text-text-muted"
                            >
                              {item.name_original}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="text-base font-bold text-text">
                              {fmtPrice(eff.price)}
                            </p>
                            {eff.price !== eff.originalPrice && (
                              <p className="text-xs text-text-muted line-through">
                                {fmtPrice(eff.originalPrice)}
                              </p>
                            )}
                          </div>
                        </div>

                        {item.highlight_story && (
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                            {item.highlight_story}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.facets?.kid_friendly === true && (
                            <span className="badge-open inline-flex items-center gap-1 rounded-chip px-2.5 py-0.5 text-xs font-bold">
                              <span aria-hidden="true">★</span>
                              <span>Детям</span>
                            </span>
                          )}
                          {spice && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-chip px-2.5 py-0.5 text-xs font-bold ${
                                spice.isSpicy ? "badge-warn" : "badge-allergen-unknown"
                              }`}
                            >
                              <span aria-hidden="true">{spice.symbol}</span>
                              <span>{spice.label}</span>
                            </span>
                          )}
                          {hasContains ? (
                            <span className="badge-allergen-contains inline-flex items-center gap-1 rounded-chip px-2.5 py-0.5 text-xs font-bold">
                              <span aria-hidden="true">⚠</span>
                              <span>
                                Аллергены: {item.allergens.contains.length}
                              </span>
                            </span>
                          ) : (
                            <span className="badge-allergen-unknown inline-flex items-center gap-1 rounded-chip px-2.5 py-0.5 text-xs font-bold">
                              <span aria-hidden="true">?</span>
                              <span>Аллергены: неизвестно</span>
                            </span>
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => openDish(item)}
                            className="touch-target inline-flex items-center justify-center rounded-control border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-text hover:bg-surface-subtle"
                          >
                            Подробнее{" "}
                            <span className="visually-hidden">о {title}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openAiHandoff(item)}
                            className="touch-target inline-flex items-center justify-center gap-1.5 rounded-control bg-accent-soft px-3.5 py-2 text-sm font-semibold text-text hover:bg-surface-subtle"
                          >
                            <span aria-hidden="true">↗</span>
                            <span>
                              Спросить ИИ{" "}
                              <span className="visually-hidden">
                                про {title}
                              </span>
                            </span>
                          </button>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* Native modal <dialog> for Dish Details (Modern Web Guidance) */}
      <dialog
        ref={dishDialogRef}
        aria-labelledby={dishTitleId}
        className="app-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={(e) => {
          e.currentTarget.returnValue = "";
        }}
      >
        {activeDish && activeDishEff && (
          <>
            <div className="flex items-start justify-between gap-3 border-b border-border-subtle p-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeDish.dish_number !== null && (
                    <span className="rounded-control bg-surface-subtle px-2 py-0.5 text-xs font-bold text-text">
                      №{activeDish.dish_number}
                    </span>
                  )}
                  <span className="text-base font-bold text-accent">
                    {fmtPrice(activeDishEff.price)}
                  </span>
                </div>
                <h1
                  id={dishTitleId}
                  className="mt-1 text-xl font-bold leading-snug text-text"
                >
                  {getTitle(activeDish)}
                </h1>
                <p
                  lang={venue.menu_language}
                  className="mt-0.5 text-sm text-text-muted"
                >
                  {activeDish.name_original}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Закрыть карточку блюда"
                  className="touch-target inline-flex items-center justify-center rounded-control border border-border bg-surface text-lg font-bold text-text hover:bg-surface-subtle"
                >
                  ✕
                </button>
              </form>
            </div>

            <div className="space-y-5 overflow-y-auto p-4 text-sm leading-relaxed">
              {activeDish.image_url && (
                <div className="overflow-hidden rounded-control border border-border-subtle bg-surface-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeDish.image_url}
                    alt={getTitle(activeDish)}
                    loading="lazy"
                    className="h-auto max-h-64 w-full object-cover"
                  />
                </div>
              )}

              {activeDishEff.outOfStock && (
                <p className="badge-closed rounded-control p-3 font-bold">
                  ✕ Временный стоп-лист — уточните наличие у официанта.
                </p>
              )}

              {activeDishEff.notes.length > 0 && (
                <div className="badge-warn rounded-control p-3">
                  <p className="font-bold">Временное примечание:</p>
                  <ul className="mt-1 list-disc pl-5">
                    {activeDishEff.notes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeDish.highlight_story && (
                <div>
                  <h2 className="text-base font-bold text-text">
                    Что это за блюдо
                  </h2>
                  <p className="mt-1 text-text-muted">
                    {activeDish.highlight_story}
                  </p>
                  {activeDish.description_source === "ai_draft" && (
                    <p className="mt-1 text-xs text-text-muted">
                      Черновое описание (не проверено владельцем заведения).
                    </p>
                  )}
                </div>
              )}

              {activeDish.portion && (
                <div>
                  <h2 className="text-base font-bold text-text">Порция</h2>
                  <p className="mt-1 text-text-muted">
                    {[
                      activeDish.portion.pieces != null ? `${activeDish.portion.pieces} шт.` : null,
                      activeDish.portion.servings != null ? `${activeDish.portion.servings} чел. (ориентир подачи, не вес)` : null,
                      activeDish.portion.notes ?? null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              )}

              {activeDish.nutrition &&
                (activeDish.nutrition.kcal != null ||
                  activeDish.nutrition.protein_g != null ||
                  activeDish.nutrition.fat_g != null ||
                  activeDish.nutrition.carbs_g != null) && (
                  <div>
                    <h2 className="text-base font-bold text-text">
                      Пищевая ценность (БЖУ)
                      {activeDish.nutrition.basis === "per_100g"
                        ? " — на 100 г"
                        : activeDish.nutrition.basis === "per_serving"
                          ? " — на порцию"
                          : ""}
                    </h2>
                    <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {activeDish.nutrition.kcal != null && (
                        <div className="rounded-control bg-surface-subtle p-2.5 text-center">
                          <dt className="text-xs text-text-muted">Ккал</dt>
                          <dd className="text-base font-bold text-text">
                            {activeDish.nutrition.kcal}
                          </dd>
                        </div>
                      )}
                      {activeDish.nutrition.protein_g != null && (
                        <div className="rounded-control bg-surface-subtle p-2.5 text-center">
                          <dt className="text-xs text-text-muted">Белки</dt>
                          <dd className="text-base font-bold text-text">
                            {activeDish.nutrition.protein_g} г
                          </dd>
                        </div>
                      )}
                      {activeDish.nutrition.fat_g != null && (
                        <div className="rounded-control bg-surface-subtle p-2.5 text-center">
                          <dt className="text-xs text-text-muted">Жиры</dt>
                          <dd className="text-base font-bold text-text">
                            {activeDish.nutrition.fat_g} г
                          </dd>
                        </div>
                      )}
                      {activeDish.nutrition.carbs_g != null && (
                        <div className="rounded-control bg-surface-subtle p-2.5 text-center">
                          <dt className="text-xs text-text-muted">Углеводы</dt>
                          <dd className="text-base font-bold text-text">
                            {activeDish.nutrition.carbs_g} г
                          </dd>
                        </div>
                      )}
                    </dl>
                    {activeDish.nutrition.notes && (
                      <p className="mt-1.5 text-xs text-text-muted">
                        {activeDish.nutrition.notes}
                      </p>
                    )}
                  </div>
                )}

              {activeDish.ingredients && activeDish.ingredients.length > 0 && (
                <div>
                  <h2 className="text-base font-bold text-text">Состав</h2>
                  <ul className="mt-1.5 space-y-1.5 text-text">
                    {activeDish.ingredients.map((ing, idx) => (
                      <li key={idx} className="rounded-control bg-surface-subtle p-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{ing.name}</span>
                          {ing.source === "ai_typical" && (
                            <span className="badge-allergen-unknown rounded-chip px-2 py-0.5 text-xs font-semibold">
                              типовой состав (не техкарта)
                            </span>
                          )}
                          {ing.source === "menu_card" && (
                            <span className="badge-open rounded-chip px-2 py-0.5 text-xs font-semibold">
                              из меню
                            </span>
                          )}
                          {ing.source === "owner_confirmed" && (
                            <span className="badge-allergen-free rounded-chip px-2 py-0.5 text-xs font-semibold">
                              подтверждено кухней
                            </span>
                          )}
                        </div>
                        {ing.components && ing.components.length > 0 && (
                          <p className="mt-1 text-xs text-text-muted">
                            В составе: {ing.components.join(", ")}
                          </p>
                        )}
                        {ing.notes && (
                          <p className="mt-0.5 text-xs text-text-muted">{ing.notes}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeDish.venue_facts.length > 0 && (
                <div>
                  <h2 className="text-base font-bold text-text">
                    Факты из меню
                  </h2>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-text">
                    {activeDish.venue_facts.map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* EU Reg 1169/2011 triple logic display */}
              <div>
                <h2 className="text-base font-bold text-text">
                  Аллергены (EU Reg 1169/2011)
                </h2>
                <div className="mt-2 space-y-2">
                  <div>
                    <p className="font-semibold text-text">
                      ⚠ Содержит (подтверждено по меню):
                    </p>
                    {activeDish.allergens.contains.length > 0 ? (
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {activeDish.allergens.contains.map((a) => (
                          <li
                            key={a}
                            className="badge-allergen-contains rounded-chip px-2.5 py-1 text-xs font-bold"
                          >
                            ⚠ {ALLERGEN_LABELS_RU[a]}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-text-muted">
                        На фото меню значки не отмечены.
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="font-semibold text-text">
                      ✓ Подтверждено отсутствует:
                    </p>
                    {activeDish.allergens.verified_free.length > 0 ? (
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {activeDish.allergens.verified_free.map((a) => (
                          <li
                            key={a}
                            className="badge-allergen-free rounded-chip px-2.5 py-1 text-xs font-bold"
                          >
                            ✓ {ALLERGEN_LABELS_RU[a]}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-text-muted">
                        Пока нет подтверждений от владельца заведения.
                      </p>
                    )}
                  </div>

                  <p className="badge-allergen-unknown rounded-control p-2.5 text-xs">
                    <strong>? Остальные аллергены: неизвестно.</strong> При
                    тяжёлой аллергии обязательно уточните состав и риск
                    перекрёстного загрязнения у официанта.
                  </p>

                  {activeDish.allergens.notes && (
                    <p className="text-xs text-text-muted">
                      Примечание: {activeDish.allergens.notes}
                    </p>
                  )}
                </div>
              </div>

              {activeDish.paired_with && activeDish.paired_with.length > 0 && (
                <div>
                  <h2 className="text-base font-bold text-text">
                    Хорошо сочетается с
                  </h2>
                  <ul className="mt-2 space-y-2">
                    {activeDish.paired_with.map((pid) => {
                      const paired = itemById.get(pid);
                      if (!paired) return null;
                      return (
                        <li key={pid}>
                          <button
                            type="button"
                            onClick={() => setActiveDish(paired)}
                            className="touch-target flex w-full items-center justify-between gap-2 rounded-control border border-border-subtle bg-surface-subtle px-3 py-2 text-left text-sm font-semibold text-text hover:border-border"
                          >
                            <span>
                              {paired.dish_number ? `№${paired.dish_number} · ` : ""}
                              {getTitle(paired)}
                            </span>
                            <span className="shrink-0 text-accent">
                              {fmtPrice(paired.price)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <p className="text-xs text-text-muted">
                Данные обновлены: {lastUpdatedDisplay}. Наличие в реальном
                времени уточняйте у официанта.
              </p>
            </div>

            <div className="border-t border-border-subtle p-4">
              <button
                type="button"
                onClick={() => openAiHandoff(activeDish)}
                className="touch-target w-full rounded-control bg-accent px-4 py-3 text-sm font-bold text-accent-text hover:bg-accent-hover"
              >
                ↗ Продолжить с ИИ про это блюдо
              </button>
            </div>
          </>
        )}
      </dialog>

      {/* Native modal <dialog> for External AI Handoff (ADR-0011) */}
      <dialog
        ref={aiDialogRef}
        aria-labelledby={aiTitleId}
        className="app-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={(e) => {
          e.currentTarget.returnValue = "";
        }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border-subtle p-4">
          <div>
            <h1 id={aiTitleId} className="text-lg font-bold text-text">
              Продолжить в вашем ИИ
            </h1>
            {aiFocusItem ? (
              <p className="mt-0.5 text-xs text-text-muted">
                Фокус:{" "}
                <strong className="text-text">{getTitle(aiFocusItem)}</strong>
              </p>
            ) : (
              <p className="mt-0.5 text-xs text-text-muted">
                Контекст меню {venue.name} · обновление: {lastUpdatedDisplay}
              </p>
            )}
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Закрыть окно выбора ИИ"
              className="touch-target inline-flex items-center justify-center rounded-control border border-border bg-surface text-lg font-bold text-text hover:bg-surface-subtle"
            >
              ✕
            </button>
          </form>
        </div>

        <div className="space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
          <p className="text-text-muted">
            Язык сообщения определяется по телефону автоматически — при желании
            переключите его ниже (в самом чате можно перейти на любой другой
            язык). Полный контекст также копируется в буфер обмена.
          </p>

          <div>
            <p className="mb-1.5 text-xs font-bold text-text">
              Язык стартового сообщения
            </p>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Язык стартового сообщения для ИИ"
            >
              {HANDOFF_LANGUAGES.map((l) => {
                const active = handoffLang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setHandoffLang(l.code)}
                    className={`touch-target inline-flex items-center gap-1 rounded-chip border px-3 py-1.5 text-xs font-bold ${
                      active
                        ? "border-accent bg-accent text-accent-text"
                        : "border-border bg-surface text-text hover:bg-surface-subtle"
                    }`}
                  >
                    <span aria-hidden="true">{active ? "✓" : "○"}</span>
                    <span>
                      {l.label}{" "}
                      <span className="visually-hidden">{l.nativeName}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <a
              href={getProviderHref("chatgpt")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleProviderClick("chatgpt")}
              className="touch-target flex w-full items-center justify-between rounded-control bg-accent px-4 py-3 text-left text-sm font-bold text-accent-text hover:bg-accent-hover"
            >
              <span>Открыть ChatGPT</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={getProviderHref("claude")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleProviderClick("claude")}
              className="touch-target flex w-full items-center justify-between rounded-control border border-border bg-surface px-4 py-3 text-left text-sm font-bold text-text hover:bg-surface-subtle"
            >
              <span>Открыть Claude</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={getProviderHref("gemini")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleProviderClick("gemini")}
              className="touch-target flex w-full items-center justify-between rounded-control border border-border bg-surface px-4 py-3 text-left text-sm font-bold text-text hover:bg-surface-subtle"
            >
              <span>Открыть Gemini (скопируется для вставки)</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyShortPrompt}
              className="touch-target flex w-full items-center justify-between rounded-control border border-border bg-accent-soft px-4 py-3 text-left text-sm font-bold text-text hover:bg-surface-subtle"
            >
              <span>Скопировать промпт (3 строки)</span>
              <span aria-hidden="true">📋</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-3">
            <button
              type="button"
              onClick={handleCopyOnly}
              className="touch-target flex-1 rounded-control bg-surface-subtle px-4 py-2.5 text-sm font-bold text-text hover:bg-surface"
            >
              📋 Скопировать весь контекст
            </button>
            {canShare && (
              <button
                type="button"
                onClick={handleShare}
                className="touch-target rounded-control border border-border bg-surface px-4 py-2.5 text-sm font-bold text-text hover:bg-surface-subtle"
              >
                Поделиться
              </button>
            )}
          </div>

          <div aria-live="polite">
            {copyFeedback && (
              <p className="badge-open rounded-control p-3 text-xs font-semibold">
                {copyFeedback}
              </p>
            )}
          </div>

          <p className="text-xs text-text-muted">
            Прямая ссылка для ИИ с доступом в интернет:{" "}
            <a href="llms.txt" className="font-semibold text-accent underline">
              llms.txt
            </a>
          </p>
        </div>
      </dialog>
    </div>
  );
}
