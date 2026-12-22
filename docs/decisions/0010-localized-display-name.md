# ADR-0010: Понятные русские названия блюд (`display_name`) рядом с `name_original`

- **Статус:** Accepted
- **Дата:** 2026-12-22
- **Затронуто:** [schemas/venue.schema.json](../../schemas/venue.schema.json), [scripts/validate_venue.mjs](../../scripts/validate_venue.mjs), [scripts/compile_venue_md.mjs](../../scripts/compile_venue_md.mjs), [scripts/export_venue_md.mjs](../../scripts/export_venue_md.mjs), [data/venues/yaho/base_context.md](../../data/venues/yaho/base_context.md), UI (`app/`)

## Контекст
В [ADR-0006](0006-ru-first-language.md) мы закрепили старт MVP на русском языке (`ru`) с сохранением `name_original` из бумажного меню. На практике у гостей, читающих только испанские названия (`Arroz tres delicias`, `Rollito de pato`, `Ku-Ba de gambas`, `Vieira`), возникает «дефицит контекста» уже на уровне заголовка карточки — приходится гадать, что это за блюдо.

## Решение
1. Добавить в сущность `MenuItem` необязательное поле **`display_name: string | null`** (понятное переформулированное название на языке MVP — сейчас на русском).
2. **`name_original`** по-прежнему хранит точное название из бумажного меню (не переводится) и в UI выводится с атрибутом `lang` языка заведения (`lang="es"`) рядом с `dish_number`, чтобы гость и официант говорили на одном языке ([ADR-0007](0007-accessibility-standards.md)).
3. В UI заголовок карточки и читаемая строка поиска используют `display_name ?? name_original`.
4. В [data/venues/yaho/base_context.md](../../data/venues/yaho/base_context.md) поле `display_name` пишется первой строкой под заголовком блюда (`- **display_name:** ...`).

## Рассмотренные альтернативы
- **Перезаписать `name_original` переводом на русский:** отклонено — гость потеряет связь с бумажным меню и официантом.
- **Сразу строить вложенный словарь `translations: { ru, es, en, ... }`:** отклонено — избыточно до появления второго языка в MVP (YAGNI).

## Последствия
- Меню сразу понятно русскоязычному гостю на уровне быстрого сканирования.
- При добавлении новых языков позже достаточно либо расширить поле, либо скомпилировать локализованные словари отдельным ADR.
