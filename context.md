# Project Specification: Local Restaurant Context Layer (MVP)

> **Статус:** Изначальные наброски (живой документ — дополняется по мере развития проекта).
> **История решений:** [docs/decisions/README.md](docs/decisions/README.md) · **Правила для агентов:** [AGENTS.md](AGENTS.md)

## 1. Контекст и цель проекта
Локальный веб-сервис (формат хобби-продукта на 1–5 заведений в Дении, Испания).
Решает проблему «дефицита контекста» в меню: переводит на язык гостя, объясняет незнакомые блюда и их ценность, фильтрует по ограничениям (дети, острота, аллергены) и отвечает на вопросы по расписанию/меню без галлюцинаций.

* **Пилот №1:** `yaho` (азиатский/китайский ресторан в Дении, большое меню ~60–120 позиций, важность номеров блюд, остроты, детских опций и скрытых аллергенов).
* **Точка доступа:** SSR-страницы на домене `name.lexkonovalov.com/<venue_slug>` (QR на столе/стойке + ссылка в Google Business Profile + разметка Schema.org / `llms.txt` для ИИ-поиска).
* **Позиционирование:** Компаньон к бумажному меню (не заменяет бумажное меню и не является POS/TPV-системой).

---

## 2. Границы MVP (строго соблюдать)

### Входит в MVP (Фаза 1)
1. Git-ориентированное хранилище контекста заведений (папка на заведение, история версий через Git; основной человекочитаемый источник правды — `base_context.md`, компилируется в `base_context.json` — [ADR-0009](docs/decisions/0009-markdown-source-of-truth.md)).
2. Пайплайн первичной оцифровки фото меню в валидный JSON (dev-инструмент).
3. Клиентский мобильный веб-интерфейс (SSR):
   * Автоопределение языка гостя + быстрый переключатель.
   * Структурированное сканируемое меню с быстрыми чипами-фильтрами (не пустой чат).
   * Карточка блюда с раскрытием контекста, номера для заказа (`dish_number`) и проверенным статусом аллергенов.
   * **«Продолжить с ИИ» ([ADR-0011](docs/decisions/0011-external-ai-handoff-and-gh-pages.md)):** вместо встроенного чата на сайте гость нажимает кнопку (из меню или конкретной карточки блюда), получает готовый контекст заведения + правила аллергенов и открывает свой ChatGPT / Claude / Gemini.
4. Инъекция реального времени (`Europe/Madrid`) для детерминированной логики (открыта ли кухня, сиеста, действует ли *Menú del día*, *happy hour*).
5. SEO/GEO-слой: чистый HTML, Schema.org (`Restaurant`, `Menu`, `OpeningHoursSpecification`) и endpoint `/<venue_slug>/llms.txt`.
6. **Доступность (a11y, [ADR-0007](docs/decisions/0007-accessibility-standards.md)):** максимум практической доступности — минимум WCAG 2.2 AA (цель AAA по контрасту, ориентир EN 301 549 / европейские нормы): семантический HTML, клавиатура, скринридеры, дублирование статусов текстом/иконками (не только цветом), `44×44 px` тач-зоны и корректный `lang` на оригинальных названиях блюд.

### НЕ входит в MVP (Фаза 2+ — НЕ генерировать код под это)
* Менеджерский Telegram/WhatsApp-бот для голосовых правок (делается только после согласия первого заведения на пилот).
* Интеграция с WhatsApp / Instagram DM для гостей.
* Интеграция с кассами (TPV) и учет остатков в реальном времени.
* Биллинг, авторизация, админ-панель (CRUD UI), база данных пользователей.
* Режим онбординга и тестирования официантов.

---

## 3. OOUX-модель данных (строго 4 сущности)

Запрещено плодить дополнительные сущности (никаких отдельных таблиц `Ingredient`, `Allergen`, `Staff`, `Producer` в MVP).

1. **`Venue`** — паспорт заведения:
   * `id`, `slug`, `name`, `timezone` (`Europe/Madrid`), `menu_language` (язык оригинальных названий блюд, например `es`), `content_language` (язык описаний, например `ru`) — [ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md).
   * `schedule`: рабочие часы, сиеста, выходные.
   * `logistics`: структурированные поля (`address`, `phone`, `geo`, `price_range`, `reservations_policy`, `wheelchair_accessible`, `wifi`, `source_menu_url`, `terrace`, `high_chairs`, `dogs_allowed`: enum `inside | terrace_only | no | unknown`, `card_payment`, `takeaway`, `delivery`, `parking`, `notes`).
   * `story`: контекст заведения, факты, которые владелец хочет подчеркнуть.
   * `last_updated_at`: ISO timestamp для отображения свежести данных.
2. **`MenuItem`** — блюдо или напиток:
   * **Ядро:** `id`, `dish_number` (nullable), `category`, `name_original`, `display_name` (понятное локализованное название, [ADR-0010](docs/decisions/0010-localized-display-name.md)), `price` (`number | null` — `null` = «уточнить в карте» для позиций-заглушек), `source` (`"menu_card" | "owner_confirmed" | "preview_placeholder" | null`, [ADR-0015](docs/decisions/0015-table-qr-flow-drinks-and-compact-llms.md)), `venue_facts` (только подтверждённые факты меню/владельца), `highlight_story` (краткое описание), `description_source` (`"venue" | "ai_draft" | null`), `paired_with` (массив ID других `MenuItem`).
   * **Кулинарный слой (опционально, [ADR-0012](docs/decisions/0012-menuitem-culinary-model-and-anon-llms.md), [ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md)):**
     * `ingredients`: массив `{ name, components?, source: "menu_card" | "owner_confirmed" | "ai_typical", notes? }` (1 уровень вложенности для сложных соусов/котлет — без отдельной сущности!).
     * `portion`: `{ pieces?, servings?, notes? }` (без выдуманных `weight_g`/`volume_ml`; `servings` помечается как рекомендация подачи).
     * `nutrition` *(опц., [ADR-0013](docs/decisions/0013-menuitem-nutrition-and-photo.md))*: `{ kcal?, protein_g?, fat_g?, carbs_g?, basis?: "per_serving" | "per_100g" | null, notes? }` — заполняется только по реальным техкартам.
     * `image_url` *(опц., [ADR-0013](docs/decisions/0013-menuitem-nutrition-and-photo.md))*: ссылка на официальное фото блюда.
   * **Аллергены (строгая тройная логика, EU Reg 1169/2011):**
     * `contains`: `string[]` (строго официально заявленные отметки меню)
     * `verified_free`: `string[]` (подтверждённо владельцем/шефом отсутствует; пока пусто `[]`)
     * `notes`: `string | null` (возможные скрытые аллергены, расхождения с иконками и риск перекрёстного загрязнения)
     * *Любой аллерген, отсутствующий в обоих списках, считается `unknown`.*
   * **Упрощённые `facets` ([ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md)):** `spiciness` (`0..3 | unknown`), `kid_friendly` (`boolean | null`), `shareable` (`boolean | null`), `dietary_tags` (`string[]`).
3. **`MenuOffer`** — комбо, бизнес-ланчи (*Menú del día*), сеты:
   * `id`, `name`, `price`, `selection_mode` (`choice_per_group | fixed_set`), `included_groups` (ссылки на `MenuItem`, `unlinked_options` и списки опций), `includes_extras` (напиток/десерт/кофе/рис).
   * `availability_rules`: `status` (`scheduled | unverified | always`), дни недели, временные слоты, исключения по праздникам, `notes`.
4. **`Override`** — временный оперативный патч (хранится в `daily_overrides.json`):
   * `id`, `target_type` (`MenuItem | MenuOffer`), `target_id`, `action` (`out_of_stock | swap | price_override | note`), `payload`, `created_at`, `expires_at` (TTL, по умолчанию конец дня в `Europe/Madrid`).
   * Просроченные патчи игнорируются автоматически при рендере и сборке промпта.

---

## 4. Жесткие архитектурные правила (Guardrails)

1. **NO RAG / NO Vector DB.** Весь `base_context.json` + активные `daily_overrides.json` передаются в контекст LLM целиком (объем 3k–10k токенов, использовать prompt caching). Никакого чанкинга.
2. **Анти-галлюцинации (разделение зон свободы LLM):**
   * *Общая гастрономия (`general_gastronomy`):* модель может свободно объяснять кулинарные термины, вкусовые профили и отличия стилей.
   * *Факты заведения (`venue_facts`):* железный замок. Если происхождение продукта, состав соуса или размер порции не указаны в JSON — модель обязана сказать, что точной информации нет и стоит уточнить у официанта.
   * *Аллергены:* категорически запрещено выводить «без глютена / без орехов / без сои» по названию блюда. Статус «безопасно» допустим ТОЛЬКО из `verified_free`, с обязательной оговоркой при тяжелой аллергии.
3. **Свежесть и калибровка ожиданий:**
   * В UI и системном промпте передается `last_updated_at`.
   * Бот никогда не гарантирует наличие позиций в реальном времени — при вопросах про сток ссылается на дату обновления и рекомендует уточнить у официанта.
4. **Протокол Object-Grounded Chat:**
   * Когда модель рекомендует конкретные блюда или комбо, она обязана использовать строгие маркеры ссылок (например, `[[item:yaho_42]]` или структурированный JSON-блок `referenced_ids`), чтобы фронтенд рендерил интерактивные мини-карточки с реальной ценой и `dish_number` из JSON (а не доверял тексту LLM).
5. **Скорость ответа:** гостевой рантайм — ровно 1 быстрый вызов LLM (например, Gemini Flash), никаких многошаговых агентных цепочек в клиентском чате.

---

## 5. Предлагаемый стек и структура репозитория

* **Стек ([ADR-0011](docs/decisions/0011-external-ai-handoff-and-gh-pages.md)):** Next.js (App Router, `output: "export"`) + TypeScript + Tailwind CSS → **GitHub Pages** (0 € за хостинг и ИИ, без серверных ключей). Встроенного чат-бэкенда нет: контекст передаётся во внешний ChatGPT / Claude / Gemini гостя.
* **Управление контекстом через чат ([ADR-0004](docs/decisions/0004-chat-friendly-context-workflow.md), [ADR-0009](docs/decisions/0009-markdown-source-of-truth.md)):** основной источник постоянных данных — человекочитаемый `base_context.md` (владелец может посмотреть всё целиком и при необходимости поправить вручную). Сборка компилирует его в `base_context.json` и проверяет по `schemas/venue.schema.json`. Временные дневные правки живут в `daily_overrides.json`. В Фазе 2 поверх того же GitHub-контракта подключается Telegram-бот или MCP-адаптер.
* **Дизайн-система и кастомизация ([ADR-0005](docs/decisions/0005-design-tokens-theming.md)):** Tailwind строится поверх семантических CSS-токенов (фон, карточка, акцент, шрифт, скругления) — без захардкоженных цветов в компонентах. Поменять стиль под новый ресторан можно правкой одного блока переменных; переезд с Tailwind на чистый CSS при желании тоже будет простым.
* **Целевая структура:**
  ```text
  /
  ├── AGENTS.md                   # Инструкции для агентов IDE (выжимка правил и workflow)
  ├── context.md                  # Этот документ (единый источник правды по продукту)
  ├── docs/
  │   └── decisions/              # Журнал архитектурных решений (ADR)
  ├── schemas/
  │   └── venue.schema.json       # JSON Schema для валидации данных
  ├── prompts/
  │   ├── guest_system.md         # Системный промпт гостевого чата
  │   └── menu_ingest.md          # Промпт для оцифровки фото меню
  ├── evals/
  │   └── yaho_cases.json         # Набор тестов на галлюцинации, аллергены и время
  ├── data/
  │   └── venues/
  │       └── yaho/
  │           ├── base_context.md      # Основной источник правды (ADR-0009)
  │           ├── base_context.json    # Генерируется автоматически (.gitignore)
  │           └── daily_overrides.json # Временные правки с TTL Europe/Madrid
  └── app/                        # Веб-приложение (SSR + UI + API route чата)
  ```

---

## 6. Открытые вопросы и заметки (для дополнения)

- [x] Выбрать фреймворк и хостинг: Next.js (App Router) + Vercel ([ADR-0003](docs/decisions/0003-stack-and-hosting.md)).
- [x] Зафиксировать подход к управлению контекстом через чат без нарушения границ MVP ([ADR-0004](docs/decisions/0004-chat-friendly-context-workflow.md)).
- [x] Перейти на «Продолжить с ИИ» (внешний ChatGPT / Claude / Gemini гостя) и статический экспорт на GitHub Pages ([ADR-0011](docs/decisions/0011-external-ai-handoff-and-gh-pages.md)).
- [x] Уточнить язык старта MVP: начинаем с русского (`ru`), `name_original` сохраняем без перевода; позже добавляем `es`, `en`, `de`, `fr` ([ADR-0006](docs/decisions/0006-ru-first-language.md)).
- [x] Собрать `schemas/venue.schema.json` (14 аллергенов EU Reg 1169/2011) и базовый валидатор `scripts/validate_venue.mjs`.
- [x] Зафиксировать требования по доступности (a11y): WCAG 2.2 AA+, ориентир EN 301 549 / EAA ([ADR-0007](docs/decisions/0007-accessibility-standards.md)).
- [x] Оцифровано и перенесено **полное меню `yaho`**: в активном [data/venues/yaho/base_context.md](data/venues/yaho/base_context.md) **115 позиций** (15 детальных + 94 в тонком формате из архива + 6 базовых напитков-заглушек) и **2 оффера** (`menu_coverage: full_food_partial_drinks`, [ADR-0017](docs/decisions/0017-compact-full-menu-waiter-bridge-and-ttl.md)); исходный [data/venues/yaho/archive_items.md](data/venues/yaho/archive_items.md) сохранён как история.
- [x] Добавлены адрес, телефон, расписание (`Europe/Madrid`, выходной — вторник), доступность для колясок, парковка и логистика `yaho` из Google Business Profile.
- [x] Добавлены понятные русские названия блюд (`display_name`) рядом с `name_original` для всех 109 позиций `yaho` ([ADR-0010](docs/decisions/0010-localized-display-name.md)).
- [x] Настроен GitHub Actions CI ([.github/workflows/validate.yml](.github/workflows/validate.yml)) и собран каркас мобильного SSR-приложения (`app/`, `components/`, `lib/`) с дизайн-токенами, a11y, Schema.org, `/yaho/llms.txt` и `POST /api/chat`.
- [x] Проведён аудит и рефакторинг честной разметки источника данных и авто-линтер компилятора ([ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md)): `menu_language`/`content_language`, `dogs_allowed` enum, структурированная `logistics`, `description_source: ai_draft`, `ingredients[].source`, очищены `verified_free` и синтетические граммовки/КБЖУ, вынесен `## Internal TODO`.
- [x] Доработан сценарий «QR за столом» и компактный `llms.txt` ([ADR-0015](docs/decisions/0015-table-qr-flow-drinks-and-compact-llms.md)): добавлены 6 базовых напитков-заглушек (`preview_placeholder`, без выдуманных цен), сериализованы `included_groups` и `paired_with`, переписан `FIRST REPLY RULE` и добавлено правило неполного меню (`Menu coverage`), убраны дубли `contains` и порций, исправлено `Вторник: Закрыто`, добавлены проверки AI-экспорта в компилятор.
- [ ] Подтвердить с `yaho` открытые вопросы из секции `## Internal TODO` в `data/venues/yaho/base_context.md` (статус аллергенов `verified_free`, основа даси в Мисо, мясо в Пад Тай, салат и доплата в `Menú del día`, адрес входа, бронирование, актуальность цен из печатного буклета).
- [x] Создать стартовый набор кейсов `evals/yaho_cases.json` и промпты в `prompts/`.
- [ ] Зафиксировать порог качества (pass criteria) и автоматический прогон для `evals/yaho_cases.json` перед показом пилота ресторану.
