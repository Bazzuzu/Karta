# ADR-0018: Канонический EN+ES `base_context.md`, чистый английский `llms.txt` и точечный `raw_fish`

- **Статус:** Accepted
- **Дата:** 2026-12-22
- **Затронуто:** `data/venues/yaho/base_context.md`, `lib/guestPrompt.ts`, `prompts/guest_system.md`, `app/[slug]/llms.txt/route.ts`, `scripts/compile_venue_md.mjs`, `docs/decisions/README.md`, `context.md`, `AGENTS.md`

## Контекст
Русский `llms.txt` на полном меню из 115 позиций весил **33 836 байт** (кириллица занимает 2 байта в UTF-8) и держался выше мягкого бюджета 30 КБ. Дублировать поля `display_name_en` / `allergen_notes_en` рядом с русскими — значит создать двойную поддержку при каждой правке. Также в `raw_fish` при переносе из архива были пропущены сырые суши/сашими/нигири/темаки/маки и поке.

## Решение
1. **Единый канонический язык контента — `EN + ES` (`content_language: en`, `menu_language: es`):** `base_context.md` хранит оригинальные испанские названия блюд и краткий английский слой (`display_name`, `venue_facts`, `allergens_notes`, `story`, `offers`, `logistics`). Внутренние ключи компилятора и `## Internal TODO` остаются совместимыми; хром веб-интерфейса (`MenuExplorer.tsx`, фильтры, лейблы в `lib/types.ts`) остаётся локализованным.
2. **Чистый английский `llms.txt` и `lib/guestPrompt.ts`:** убраны кириллические примеры из `SILENT GUARDRAILS` и `FIRST REPLY RULE` (испанские термины аллергенов `frutos secos` / `cacahuetes`, `pescado` / `marisco` сохранены). Модель отвечает на языке гостя.
3. **Точечный `raw_fish`:** тег проставлен только на реально сырых и seared/torched позициях (`#50`, `#51`, `#52`, `Sashimi`, `Tarta de gamba dulce`, `POKE DE SALMÓN o ATÚN`, сырые нигири/роллы/темаки/маки с лососем/тунцом/сладкой креветкой). НЕ проставлен на `Anguila`, `Wagyu`, `California`, `California tempurizado`, `Futomaki tempurizado`, `Aguacate`, `Mango`, `Pepino`, `POKE VEGETAL`, `Futomaki de anguila con foie`, `Rollo de Sakura` (состав `Rollo de Sakura` добавлен в `## Internal TODO`).

## Последствия
- Один источник правды без дублирования переводов в Markdown.
- Размер `out/yaho/llms.txt` на 115 позициях падает почти в 2 раза — далеко ниже мягкого порога 30 КБ.
- Оцифровка следующих ресторанов в Испании идёт напрямую с фото в `EN + ES`.
