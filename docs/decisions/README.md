# Журнал архитектурных решений (ADR)

Здесь хранится история всех значимых продуктовых и технических решений проекта.  
Зачем: чтобы ни человек, ни ИИ-агент не переизобретали принятое и всегда понимали *почему* выбрано именно так.

## Индекс

| ID | Решение | Статус | Дата |
| --- | --- | --- | --- |
| [ADR-0001](0001-foundational-architecture.md) | Базовая архитектура MVP: Git-контекст, 4 сущности OOUX, No RAG, 1 вызов LLM | Accepted *(п. 1 → ADR-0009)* | 2026-12-22 |
| [ADR-0002](0002-allergen-triple-logic.md) | Тройная логика аллергенов (EU Reg 1169/2011) и разделение зон свободы LLM | Accepted | 2026-12-22 |
| [ADR-0003](0003-stack-and-hosting.md) | Веб-фреймворк и хостинг: Next.js (App Router) + TypeScript + Tailwind CSS → Vercel | Superseded by ADR-0011 | 2026-12-22 |
| [ADR-0004](0004-chat-friendly-context-workflow.md) | Управление контекстом через чат (GitHub + JSON Schema CI + путь к боту/MCP в Фазе 2) | Accepted | 2026-12-22 |
| [ADR-0005](0005-design-tokens-theming.md) | Простая дизайн-система на CSS-токенах поверх Tailwind для кастомизации под ресторан | Accepted | 2026-12-22 |
| [ADR-0006](0006-ru-first-language.md) | Старт MVP на русском языке (`ru`) с сохранением `name_original` | Accepted | 2026-12-22 |
| [ADR-0007](0007-accessibility-standards.md) | Доступность (a11y): WCAG 2.2 AA+ (ориентир EN 301 549 / EAA) | Accepted | 2026-12-22 |
| [ADR-0008](0008-object-grounded-chat-format.md) | Протокол Object-Grounded Chat: структурированный JSON (`reply` + `referenced_ids`) | Superseded by ADR-0011 | 2026-12-22 |
| [ADR-0009](0009-markdown-source-of-truth.md) | Markdown (`base_context.md`) как основной источник правды (с компиляцией в JSON) | Accepted | 2026-12-22 |
| [ADR-0010](0010-localized-display-name.md) | Русские понятные названия блюд (`display_name`) рядом с `name_original` | Accepted | 2026-12-22 |
| [ADR-0011](0011-external-ai-handoff-and-gh-pages.md) | Внешний ИИ гостя («Продолжить с ИИ») и статический хостинг GitHub Pages | Accepted | 2026-12-22 |
| [ADR-0012](0012-menuitem-culinary-model-and-anon-llms.md) | Кулинарная модель `MenuItem` (`ingredients`, `portion`, `facets`) и анонимизированный `llms.txt` | Accepted | 2026-12-22 |
| [ADR-0013](0013-menuitem-nutrition-and-photo.md) | Опциональные поля `nutrition` (БЖУ + ккал) и `image_url` в `MenuItem` | Accepted | 2026-12-22 |
| [ADR-0014](0014-honest-provenance-and-compiler-linter.md) | Честная разметка фактов/черновиков ИИ, структурированная логистика и авто-линтер | Accepted | 2026-12-22 |
| [ADR-0015](0015-table-qr-flow-drinks-and-compact-llms.md) | Сценарий QR за столом, напитки-заглушки, состав комбо и компактный `llms.txt` | Accepted | 2026-12-22 |
| [ADR-0016](0016-silent-guardrails-and-context-url-config.md) | Тихие предохранители ИИ, 3-строчный промпт BYO-AI и конфиг URL контекста | Accepted | 2026-12-22 |
| [ADR-0017](0017-compact-full-menu-waiter-bridge-and-ttl.md) | Тонкий формат полного меню, Waiter Bridge, компактный `llms.txt` и защита TTL | Accepted | 2026-12-22 |
| [ADR-0018](0018-canonical-en-es-context-and-llms.md) | Канонический EN+ES `base_context.md`, чистый английский `llms.txt` и точечный `raw_fish` | Accepted | 2026-12-22 |
| [ADR-0019](0019-en-first-web-ui-and-ru-archive.md) | English-first Web UI and frozen Russian archive (`docs/archive/ru/`) | Accepted | 2026-12-24 |

## Статусы
- `Proposed` — варианты зафиксированы, финальный выбор ещё не сделан.
- `Accepted` — принято, обязательно к соблюдению.
- `Superseded by ADR-NNNN` — заменено более новым решением (исходный файл остаётся в истории).
- `Rejected` — рассмотрено и отклонено (полезно хранить, чтобы не возвращаться к тупиковым идеям).

## Правила работы с ADR
1. Следующий номер берётся инкрементально (`0004-...md`, имя на английском в `kebab-case`).
2. Не переписывайте принятый ADR при изменении курса — создайте новый и обновите статус старого.
3. Обновляйте таблицу индекса выше в том же коммите/правке.

## Шаблон нового ADR

```markdown
# ADR-NNNN: <Короткий заголовок>

- **Статус:** Proposed | Accepted | Superseded by ADR-XXXX | Rejected
- **Дата:** YYYY-MM-DD
- **Затронуто:** <файлы / разделы context.md>

## Контекст
Какая проблема или развилка возникла и какие есть ограничения.

## Решение
Что именно решили сделать (коротко и однозначно).

## Рассмотренные альтернативы
- Вариант A — почему да/нет.
- Вариант B — почему да/нет.

## Последствия
Что становится проще, чем жертвуем, какие проверки/evals нужны.
```
