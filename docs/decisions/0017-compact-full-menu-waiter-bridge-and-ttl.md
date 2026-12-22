# ADR-0017: Тонкий формат полного меню, Waiter Bridge, компактный `llms.txt` и защита TTL

- **Статус:** Accepted
- **Дата:** 2026-12-22
- **Затронуто:** `schemas/venue.schema.json`, `scripts/compile_venue_md.mjs`, `scripts/validate_venue.mjs`, `lib/types.ts`, `lib/guestPrompt.ts`, `prompts/guest_system.md`, `prompts/context_chat_editor.md`, `app/[slug]/llms.txt/route.ts`, `lib/handoff.ts`, `components/MenuExplorer.tsx`, `.github/workflows/deploy-pages.yml`, `data/venues/yaho/base_context.md`, `evals/yaho_cases.json`, `AGENTS.md`, `context.md`

## Контекст
После перехода от 21-позиционного прототипа к полному меню `yaho` (115 позиций: 15 детальных + 94 из архива + 6 напитков-заглушек) потребовались:
1. «Тонкие» честные карточки в схеме без выдумывания `ai_draft` / `ai_typical`.
2. Единый источник правил гостя и жёсткий бюджет размера `llms.txt` (мягкий порог 30 КБ, жёсткий 45 КБ).
3. Waiter Bridge на испанском с разделением `frutos secos` / `cacahuetes` и `pescado` / `marisco`.
4. Устранение утечек схемы (`owner confirmed` / `владелец подтвердил`), явный `valid_until` для дневных `Override` и ночная пересборка статики.
5. Запасной сценарий мобильного handoff («Скопировать промпт (3 строки)») и предохранители редактора контекста.

## Решение
1. **Схема и линтер:** `highlight_story`, `paired_with`, `facets` и `ingredients` стали опциональными в `MenuItem`. Добавлено поле `venue.menu_coverage` (`partial | full_food_partial_drinks | full`). В `--check-txt` добавлен контроль размера (warn >30 КБ, fail >45 КБ) и запрет `owner confirmed`, `владелец подтвердил`, `телефон`.
2. **Единый источник правил и компактный `llms.txt`:** `lib/guestPrompt.ts` стал Single Source of Truth для `route.ts` и `lib/handoff.ts` (синхронизировано с `prompts/guest_system.md`). Из `llms.txt` убраны `[ai_typical]` ингредиенты, `[ai_draft]` описания и пустые поля; размер 21-позиционного прототипа снизился с 28 996 до 17 371 байт; полное меню из 115 позиций уложилось в 36 108 байт (~7 364 токена).
3. **Защита TTL:** активные патчи выводятся в `## Today's Overrides` с `valid_until` в `Europe/Madrid`, а в `deploy-pages.yml` добавлен ночной `schedule` (`cron: '0 3 * * *'`).
4. **Полное меню `yaho`:** все 94 позиции перенесены из `archive_items.md` в тонком честном формате; `yaho_25` (кисло-острый суп) возвращён и привязан к `Menú del día`, `Салат` добавлен в `unlinked_options`; `menu_coverage: full_food_partial_drinks`.
5. **Мобильный handoff и редактор:** кнопка «Скопировать промпт (3 строки)» поднята рядом с кнопками провайдеров; усилены предохранители в `prompts/context_chat_editor.md` и добавлены 4 регрессионных кейса в `evals/yaho_cases.json`.

## Последствия
- Полное меню из 115 позиций остаётся внутри 45 КБ и безопасно переваривается веб-фетчерами ChatGPT/Claude.
- Просроченные `Override` гарантированно вычищаются каждую ночь даже без новых коммитов.
