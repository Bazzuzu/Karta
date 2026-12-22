# ADR-0013: Опциональные поля `nutrition` (БЖУ) и `image_url` в `MenuItem`

- **Статус:** Accepted
- **Дата:** 2026-12-22
- **Затронуто:** [schemas/venue.schema.json](../../schemas/venue.schema.json), [scripts/validate_venue.mjs](../../scripts/validate_venue.mjs), [scripts/compile_venue_md.mjs](../../scripts/compile_venue_md.mjs), [scripts/export_venue_md.mjs](../../scripts/export_venue_md.mjs), [lib/types.ts](../../lib/types.ts), [lib/venue.ts](../../lib/venue.ts), [app/[slug]/llms.txt/route.ts](../../app/%5Bslug%5D/llms.txt/route.ts), [lib/handoff.ts](../../lib/handoff.ts), [components/MenuExplorer.tsx](../../components/MenuExplorer.tsx)

## Контекст
Для полного описания блюда (без создания новых сущностей OOUX) полезны два опциональных поля: пищевая ценность (**БЖУ + ккал**) с явной привязкой к порции или 100 г и **ссылка на официальное фото блюда** (для UI, Schema.org и чтобы внешние ИИ не подставляли случайные стоковые картинки).

## Решение
Добавить два опциональных поля прямо в `MenuItem`:
1. `image_url?: string | null` — ссылка (`https://`, `http://` или относительный путь `/...`).
2. `nutrition?: { kcal?, protein_g?, fat_g?, carbs_g?, basis?: "per_serving" | "per_100g" | null, notes?: string | null } | null` — все числа `>= 0`, `basis` явно снимает путаницу «на порцию vs на 100 г».

Оба поля выводятся в карточке блюда (`<dialog>`), в `llms.txt` / handoff-контексте и в разметке `Schema.org` (`image` и `NutritionInformation`).

## Рассмотренные альтернативы
- **Хранить БЖУ текстом в `venue_facts`:** отклонено — неудобно отображать структурированно в UI и экспортировать в `Schema.org`.

## Последствия
- Обратная совместимость полная: если данных нет, поля просто не заполняются и не показываются.
- При вставке `image_url` обязательно использовать реальные фото заведения (с правом использования) — выдуманные URL не добавляются.
