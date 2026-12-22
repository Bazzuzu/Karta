# ADR-0014: Честное разделение фактов меню и черновиков ИИ, структурированная логистика и авто-линтер

- **Статус:** Accepted *(уточняет [ADR-0012](0012-menuitem-culinary-model-and-anon-llms.md) и [ADR-0013](0013-menuitem-nutrition-and-photo.md))*
- **Дата:** 2026-12-22
- **Затронуто:** `schemas/venue.schema.json`, `scripts/validate_venue.mjs`, `scripts/compile_venue_md.mjs`, `scripts/export_venue_md.mjs`, `data/venues/yaho/base_context.md`, `evals/fixtures/yaho_synthetic_context.json`, `lib/types.ts`, `lib/venue.ts`, `lib/handoff.ts`, `app/[slug]/page.tsx`, `app/[slug]/llms.txt/route.ts`, `components/MenuExplorer.tsx`

## Контекст
Аудит `data/venues/yaho/base_context.md` выявил опасное смешение фактов меню с догадками ИИ:
- ложные `verified=true` у типовых ингредиентов (даже со словами «или» / «может») и ложный `description_source: venue`;
- самовольно проставленные `verified_free` у `yaho_22` и `yaho_65`, а также тег `vegetarian` на `yaho_22` при неподтверждённой основе даси;
- синтетические `weight_g` / `volume_ml` и неполные расчётные `nutrition` (БЖУ) без техкарт;
- смешение `base_language`, булево `dogs_allowed` (при уточнении «только терраса»), свалку фактов и внутренних TODO в `logistics.notes`;
- двусмысленную доплату и рассинхрон `item_ids` в `MenuOffer`.

## Решение
1. **Честная разметка происхождения данных:**
   - `description_source`: `"venue" | "ai_draft" | null` (заменяет `"example"`; статус `"venue"` — только после ревью владельца).
   - `ingredients[].source`: `"menu_card" | "ai_typical" | "owner_confirmed"` (заменяет `verified: boolean`).
   - `contains`: **только** официально заявленные отметки меню.
   - `verified_free`: заполняется **только** после личного подтверждения владельцем/шефом (сейчас пусто на всех блюдах `yaho`).
   - Любые конструкции «или / вероятно / может / уточн» запрещены при `owner_confirmed` / `verified=true`.
2. **Отказ от ложной точности:**
   - Из `portion` убраны `weight_g` и `volume_ml` (оставлены `pieces`, `servings`, `notes`).
   - Из `facets` в строгой схеме оставлены только `spiciness`, `kid_friendly`, `shareable`, `dietary_tags`.
   - В `base_context.md` удалены расчётные блоки `nutrition`.
3. **Паспорт, логистика и офферы:**
   - `base_language` разделён на `menu_language` (`es`) и `content_language` (`ru`).
   - `dogs_allowed` переведён в enum `"inside" | "terrace_only" | "no" | "unknown"`.
   - Из `logistics.notes` выделены поля `address`, `phone`, `geo`, `price_range`, `reservations_policy`, `wheelchair_accessible`, `wifi`, `source_menu_url`.
   - Внутренние черновые заметки и вопросы к владельцу живут в секции `## Internal TODO` — компилятор **вырезает** её (как и HTML-комментарии `<!-- ... -->`) до генерации JSON и `llms.txt`.
   - В `MenuOffer` добавлены `selection_mode` (`"fixed_set" | "choice_per_group"`), `availability_rules.status` (`"scheduled" | "unverified"`) и `included_groups[].unlinked_options`.
4. **Авто-линтер в `scripts/compile_venue_md.mjs` + `scripts/validate_venue.mjs`:**
   - Вырезает `## Internal TODO` и `<!-- ... -->`.
   - Проверяет ссылочную целостность (`paired_with`, `included_groups.item_ids`).
   - Падает при «ложном verified» (маркеры неуверенности в `owner_confirmed` / `verified=true`).
   - Падает при конфликтах `contains ∩ verified_free` и при конфликте `dietary_tags` (`vegetarian` / `vegan`) с аллергенами или мясными/рыбными ингредиентами (включая `даси` и `устричный соус`).
   - Проверяет enum `dogs_allowed`.
5. **Единый защитный заголовок в `llms.txt`:** явно объясняет, что `contains` отражает только отметки меню, любые неупомянутые аллергены имеют статус `UNKNOWN`, а состав с пометкой `ai_typical` — ориентировочный.

## Последствия
- Полная прозрачность того, что подтверждено меню, что является черновиком ИИ, а что требует проверки владельцем.
- Ошибки и противоречия автоматически блокируются при каждой сборке.
