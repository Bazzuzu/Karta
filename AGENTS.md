# AGENTS.md

Инструкции для ИИ-агентов, работающих в этом репозитории. Держите файл коротким и актуальным: детали живут в [context.md](context.md) и [docs/decisions/](docs/decisions/README.md).

## Источники правды
1. **Продукт и границы MVP:** [context.md](context.md)
2. **Почему приняты решения (и что ещё открыто):** [docs/decisions/README.md](docs/decisions/README.md)
3. **Схемы, промпты, evals (когда будут добавлены):** `schemas/`, `prompts/`, `evals/`

Перед любыми существенными изменениями проверяйте `docs/decisions/`, чтобы не противоречить принятым решениям.

## Жёсткие запреты (Guardrails)
- **Не выходить за границы MVP (Фаза 2+):** не писать код под Telegram/WhatsApp-ботов, Instagram DM, интеграцию с TPV/кассами, остатки в реальном времени, биллинг, авторизацию, админ-панель (CRUD UI), БД пользователей или онбординг официантов.
- **Строго 4 сущности OOUX:** `Venue`, `MenuItem`, `MenuOffer`, `Override`. Не заводить отдельные сущности/таблицы `Ingredient`, `Allergen`, `Staff`, `Producer`.
- **NO RAG / NO Vector DB:** контекст заведения (`base_context.md` → скомпилированный `base_context.json` + активные `daily_overrides.json`) передаётся в LLM целиком с prompt caching. Никакого чанкинга и эмбеддингов.
- **Анти-галлюцинации и аллергены (EU Reg 1169/2011):**
  - `general_gastronomy` — модель свободно объясняет термины и вкусы.
  - `venue_facts` — только факты из JSON; если данных нет, честно отправлять к официанту.
  - Аллергены — строгая тройная логика (`contains` — строго официальные отметки меню / `verified_free` — только после подтверждения владельца / `unknown`, плюс `notes` для вероятных скрытых аллергенов и риска перекрёстного загрязнения). Запрещено выводить отсутствие аллергена по названию блюда.
  - Честный провенанс ([ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md)): использовать `description_source: ai_draft` для черновых описаний и `ingredients[].source` (`menu_card` / `owner_confirmed` / `ai_typical`); не выдумывать `weight_g`, `volume_ml` и КБЖУ без техкарт; все внутренние заметки и вопросы к владельцу держать в `## Internal TODO` (вырезается компилятором).
- **Свежесть данных:** всегда прокидывать `last_updated_at` в UI и системный промпт; не обещать наличие в реальном времени.
- **Время:** вся детерминированная логика расписания, *Menú del día*, *happy hour* и TTL у `Override` считается в `Europe/Madrid`.
- **Передача контекста внешнему ИИ ([ADR-0011](docs/decisions/0011-external-ai-handoff-and-gh-pages.md), [ADR-0012](docs/decisions/0012-menuitem-culinary-model-and-anon-llms.md), [ADR-0014](docs/decisions/0014-honest-provenance-and-compiler-linter.md), [ADR-0015](docs/decisions/0015-table-qr-flow-drinks-and-compact-llms.md)):** встроенного серверного чата и ключей LLM API нет. `llms.txt` и handoff-контекст **намеренно анонимизированы** — НЕ возвращайте туда название ресторана, адрес, телефон и внешние ссылки (чтобы внешний ИИ не подменял меню данными из веб-поиска). Не пишите «уточняйте по телефону» — только «у официанта / персонала». `llms.txt` заточен под гостя за столом (сначала `Offers & Set Menus` с полным `included_groups`, затем `Menu Items` с `pairs:` и разделом `Напитки`, расписание и логистика в конце), содержит `Menu coverage`, защитный заголовок про `UNKNOWN` и `ai_typical`, `no menu number`, `venue_facts`, компактный `portion`, `ingredients`, `facets`, `allergens.notes` (без дублирования `contains`).
- **Статический хостинг:** Next.js `output: "export"` → GitHub Pages (0 € за сервер и ИИ). Живое время `Europe/Madrid` и TTL у `Override` считаются в браузере.
- **Сырые данные и секреты:** не коммитить `data/venues/*/raw/` и `.env*`.
- **Дизайн-токены:** в UI не хардкодить цвета — использовать семантические CSS-токены поверх Tailwind ([ADR-0005](docs/decisions/0005-design-tokens-theming.md)).
- **Доступность (a11y):** минимум **WCAG 2.2 AA** (стремимся к AAA по контрасту и EN 301 549, [ADR-0007](docs/decisions/0007-accessibility-standards.md)): семантический HTML, контраст ≥ 4.5:1 (цель ≥ 7:1 для текста/аллергенов), смысл не только цветом, цели ≥ 44×44 px, клавиатурная навигация + `focus-visible`, `aria-live` для чата/фильтров, `lang` на `name_original`, `prefers-reduced-motion`.

## Правила harness и ведения истории
1. **Фиксация решений (ADR):** любое архитектурное, продуктовое или контрактообразующее решение (выбор стека, формат ссылок в чате, изменение схемы данных, обновление правил аллергенов) оформляется новым файлом `docs/decisions/NNNN-short-slug.md` по шаблону из [docs/decisions/README.md](docs/decisions/README.md) и добавляется в индекс.
2. **Иммутабельность ADR:** принятые ADR не переписываются задним числом — при смене решения создаётся новый ADR, а старый помечается `Superseded by ADR-NNNN`.
3. **Синхронизация `context.md`:** если меняется scope, модель данных или открытые вопросы — обновляйте `context.md` в том же изменении.
4. **Проверка изменений (когда появятся код и данные):**
   - **Единственный редактируемый источник правды** для постоянных данных заведения — `data/venues/<slug>/base_context.md` ([ADR-0009](docs/decisions/0009-markdown-source-of-truth.md)). Любые правки в нём проверяются компиляцией: `node scripts/compile_venue_md.mjs data/venues/<slug>/base_context.md`. Generated `base_context.json` вручную не правится.
   - Любые правки `daily_overrides.json` валидируются по `schemas/venue.schema.json`.
   - Любые правки `prompts/guest_system.md` или логики чата проверяются прогоном `evals/yaho_cases.json` (особый фокус: аллергены, галлюцинации фактов, время `Europe/Madrid`, просроченные `Override`).
   - Не считать задачу выполненной без запуска доступных проверок (типы, схема, evals/тесты) или явного указания, что ещё не настроено.
5. **Минимальный дифф:** не создавать папки-заглушки, абстракции «на вырост» и не менять файлы вне текущей задачи.

## Команды проверки
- Компиляция и валидация `base_context.md` → `base_context.json` (работает без `npm install`):
  `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`
- Прямая валидация JSON и временных правок:
  `node scripts/validate_venue.mjs <base_context.json> [daily_overrides.json]`
- Проверка на синтетической фикстуре:
  `node scripts/validate_venue.mjs evals/fixtures/yaho_synthetic_context.json evals/fixtures/yaho_synthetic_overrides.json`
- Проверка приложения (после `npm install`):
  `npm run typecheck && npm run lint && npm run build`
- *Сборка статическая (`output: "export"` → `out/` для GitHub Pages, без серверного чата и API-ключей, [ADR-0011](docs/decisions/0011-external-ai-handoff-and-gh-pages.md)).*
