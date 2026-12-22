# Ресторан в Дении

> **Основной источник правды для постоянных данных заведения (ADR-0009, ADR-0014).**
> Этот файл автоматически компилируется в `base_context.json` командой `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`. Не редактируйте JSON вручную.
> Временные правки (стоп-лист на день, временные цены) хранятся отдельно в `daily_overrides.json`.
> Секция `## Internal TODO` внизу файла и HTML-комментарии `<!-- ... -->` вырезаются компилятором и НЕ попадают в JSON и `llms.txt`.

## Паспорт заведения
- **id:** `yaho`
- **slug:** `yaho`
- **timezone:** `Europe/Madrid`
- **menu_language:** `es`
- **content_language:** `ru`
- **menu_coverage:** `full_food_partial_drinks`
- **last_updated_at:** `2026-12-22T22:55:00+01:00`
- **story:** Ресторан азиатской кухни в Дении с концепцией Asian Fusion: здесь объединены китайская, японская, тайская, тайваньская и средиземноморская кухни. Светлый современный интерьер, щедрые порции, удобное меню для компаний и семей с детьми.

## Расписание
- **Пн (`mon`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **Вт (`tue`):** выходной
- **Ср (`wed`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **Чт (`thu`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **Пт (`fri`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **Сб (`sat`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **Вс (`sun`):** 12:00–16:00 (Обед); 19:00–23:30 (Ужин)
- **kitchen_last_order_minutes_before_close:** null
- **holiday_notes:** Выходной — вторник. В праздники (например, 25 декабря — Рождество) часы работы могут отличаться; уточняйте у официанта.

## Логистика
- **address:** Carrer de Manuel Latur Doctor, 7, 03700 Dénia, Alicante
- **phone:** +34 966 43 26 65
- **geo:** `{"lat":38.84028,"lng":0.112722}`
- **price_range:** 10–20 € на человека
- **reservations_policy:** Принимают бронирование на следующий визит (уточняйте у персонала).
- **wheelchair_accessible:** Адаптированные вход, посадочные места и туалет.
- **wifi:** Бесплатный Wi-Fi
- **source_menu_url:** `https://n9.cl/a9gvy`
- **terrace:** да
- **high_chairs:** да
- **card_payment:** да
- **takeaway:** да
- **delivery:** да
- **dogs_allowed:** `terrace_only`
- **parking:** Уличная и бесплатная уличная парковка; также бесплатная/льготная парковка с валидацией билета (validación de ticket) и платная парковка поблизости.
- **notes:** Оплата: Visa, Mastercard, American Express, дебетовые карты, NFC. Доставка: обычная и бесконтактная; также takeaway, dine-in, кейтеринг. Зал для некурящих, бар, ТВ, обслуживание за столом, детское меню. Напитки: вино, пиво, крепкий алкоголь, кофе.

## Спецпредложения и комбо

### Обеденное комбо (Menú del día) (`yaho_menu_del_dia`) · 13.00 €
- **selection_mode:** `choice_per_group`
- **availability:** `scheduled`
- **days:** mon, wed, thu, fri, sat, sun
- **time_slots:** 12:00–16:00 (Обед в будни: 13.00 €); 19:00–23:30 (Ужин: доплата +2 €)
- **excluded_holidays:** —
- **notes:** Выходной — вторник. Будни обед: 13.00 €. На ужин, в выходные (сб–вс) и праздники: доплата +2 €; итоговую цену для ужина в выходные уточняйте у официанта.
- **includes_extras:**
  - 1 напиток
  - Десерт или кофе
- **included_groups:**
  - **Первое (на выбор)** | pick_count: 1 | item_ids: `yaho_22`, `yaho_25` | unlinked_options: Салат
    - Мисо-суп
    - Кисло-острый суп
    - Салат
  - **Закуска (на выбор)** | pick_count: 1 | item_ids: `yaho_12`, `yaho_13`
    - Гёдза со свининой
    - Димсам на пару
  - **Основное (на выбор)** | pick_count: 1 | item_ids: `yaho_28`, `yaho_43`, `yaho_71`
    - Курица в зелёном карри
    - Говядина по-сычуаньски (острая)
    - Пад Тай
  - **Гарнир (на выбор)** | pick_count: 1 | item_ids: `yaho_65`
    - Белый жасминовый рис

### Сет на двоих (Menú A) (`yaho_menu_a_2`) · 41.95 €
- **selection_mode:** `fixed_set`
- **availability:** `unverified`
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** График подачи фиксированного сета не указан в меню — уточняйте у официанта.
- **includes_extras:**
  - 1 напиток на человека
  - Десерт или кофе
- **included_groups:**
  - **Состав сета** | item_ids: `yaho_26`, `yaho_california_tempurizado`, `yaho_33`, `yaho_65`
    - Фирменный салат
    - Горячий ролл «Калифорния» в хрустящем кляре (8 шт.)
    - Утка по-пекински
    - Жасминовый рис

## Меню

### Закуски

#### №1 — Takoyaki (6ud.) · 7.95 € (`yaho_1`)
- **display_name:** Горячие шарики из теста с осьминогом (такояки, 6 шт.)
- **venue_facts:**
  - 6 шт. в порции
- **highlight_story:** Японская уличная закуска: румяные шарики с мягкой серединой, кусочком осьминога внутри и пикантным соусом сверху.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":6}`
- **ingredients:**
  - Тесто для такояки | source=ai_typical | components=пшеничная мука, яйцо, бульон даси, вода
  - Кусочки осьминога | source=ai_typical
  - Соус такояки и топпинги | source=ai_typical | components=сладко-солёный густой соус, японский майонез, зелёный лук
- **paired_with:** `yaho_22`, `yaho_california_tempurizado`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Не отмечены, но вероятны: моллюски (molluscs — осьминог), рыба (fish — бульон даси) и соя (soybeans) в соусе. Уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №12 — Goyza de cerdo (4 ud.) · 5.50 € (`yaho_12`)
- **display_name:** Жареные пельмени гёдза со свининой (4 шт.)
- **venue_facts:**
  - Свинина, 4 шт. в порции
- **highlight_story:** Японские пельмени с контрастной текстурой: тонкое хрустящее поджаренное донышко, нежный верх и сочная свиная начинка.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":4}`
- **ingredients:**
  - Свинина | source=menu_card
  - Тонкое пшеничное тесто | source=ai_typical | components=пшеничная мука, вода, соль
  - Начинка и приправы | source=ai_typical | components=пекинская капуста, чеснок, имбирь, соевый соус
  - Соус для макания | source=ai_typical | components=соевый соус, рисовый уксус, кунжутное масло
- **paired_with:** `yaho_22`, `yaho_21`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Вероятно присутствие кунжута (sesame) в соусе и глютена/сои в маринаде — уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №13 — Dim-Sum mixto (4 ud.) · 5.50 € (`yaho_13`)
- **display_name:** Паровое ассорти пельменей со свининой и овощами (димсам, 4 шт.)
- **venue_facts:**
  - Приготовление на пару, свинина и овощи, 4 шт. в порции
- **highlight_story:** Лёгкий и мягкий старт ужина без жарки: ассорти паровых пельменей.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":4}`
- **ingredients:**
  - Свинина | source=menu_card
  - Овощи | source=menu_card
  - Оболочка теста | source=ai_typical | components=пшеничная мука, крахмал, вода
  - Приправы и соус | source=ai_typical | components=кунжутное масло, соевый соус
- **paired_with:** `yaho_22`, `yaho_28`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Вероятны кунжут (sesame), соя и глютен в соусах и маринадах — уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №14 — Brochetas de pollo Satay (2 ud.) · 5.95 € (`yaho_14`)
- **display_name:** Куриные шашлычки в арахисовом соусе (сатай, 2 шт.)
- **venue_facts:**
  - Курица, арахисовый соус, 2 шпажки в порции
- **highlight_story:** Сочная курица на шпажках в густом, слегка сладковатом ореховом соусе.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":2}`
- **ingredients:**
  - Курица | source=menu_card
  - Арахисовый соус (крем) | source=menu_card
  - Маринад и специи | source=ai_typical | components=соевый соус, кокосовое молоко, лайм, чеснок, специи
- **paired_with:** `yaho_65`, `yaho_21`
- **contains:** soybeans, peanuts
- **verified_free:** —
- **allergens_notes:** Вероятен глютен (gluten) в соевом соусе маринада и перекрёстное загрязнение древесными орехами (nuts) — уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №2 — Pincho de Mongolia (cerdo) (2 ud.) · 4.95 € (`yaho_2`)
- **display_name:** Свиные шашлычки по-монгольски (2 шт.)
- **venue_facts:** Свинина; 2 шт. в порции
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №3 — Croquetas de gambas (4ud.) · 8.95 € (`yaho_3`)
- **display_name:** Хрустящие крокеты с креветками (4 шт.)
- **venue_facts:** Крокеты с креветками; 4 шт. в порции
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —

#### №5 — Rollito Vietnamita (2 ud.) · 4.95 € (`yaho_5`)
- **display_name:** Лёгкие вьетнамские роллы в рисовой бумаге (2 шт.)
- **venue_facts:** 2 шт. в порции; Бамбук, мясо и рисовая лапша в рисовом блинчике
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №6 — Rollito Filipino (8 ud.) · 5.95 € (`yaho_6`)
- **display_name:** Хрустящие рулетики со свининой и кисло-острым соусом (8 шт.)
- **venue_facts:** 8 шт. в порции; Свинина, морковь и перец, подаётся с кисло-острым соусом; В меню отмечено: немного острое (poco picante)
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №7 — Rollito primavera · 1.95 € (`yaho_7`)
- **display_name:** Овощной спринг-ролл
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №8 — Rollito de pato (8ud.) · 5.95 € (`yaho_8`)
- **display_name:** Хрустящие рулетики с уткой и кунжутом (8 шт.)
- **venue_facts:** 8 шт. в порции; Мясо утки с кунжутом, подаётся с соусом из морепродуктов (salsa de marisco)
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В описании указан кунжут (sésamo) и соус из морепродуктов (marisco), но соответствующие значки на меню отсутствуют — уточнить.

#### №10 — Gambas fritas · 8.25 € (`yaho_10`)
- **display_name:** Креветки в хрустящей панировке
- **venue_facts:** —
- **contains:** gluten, crustaceans, sulphites, eggs
- **verified_free:** —
- **allergens_notes:** —

#### №11 — Queso frito · 5.95 € (`yaho_11`)
- **display_name:** Сыр в хрустящей панировке
- **venue_facts:** —
- **contains:** gluten, crustaceans, milk
- **verified_free:** —
- **allergens_notes:** Внимание: на фото меню у жареного сыра указан значок ракообразных (crustaceans) — вероятно перекрёстное загрязнение во фритюре или опечатка; уточнить.

#### №18 — Gambas y verduras en tempura · 7.95 € (`yaho_18`)
- **display_name:** Креветки и овощи в лёгком хрустящем кляре
- **venue_facts:** Креветки и овощи в темпуре
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —

#### №19 — Bocadito de pollo · 5.75 € (`yaho_19`)
- **display_name:** Куриные наггетсы
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №20 — Gambas al ajillo · 10.50 € (`yaho_20`)
- **display_name:** Креветки в чесночном масле
- **venue_facts:** Креветки с чесноком
- **contains:** crustaceans
- **verified_free:** —
- **allergens_notes:** —

### Супы

#### №21 — Sopa de TOM YUM (marisco) · 5.50 € (`yaho_21`)
- **display_name:** Тайский кисло-острый суп Том Ям с креветками и ананасом
- **venue_facts:**
  - Горячий тайский кисло-острый суп с креветками и ананасом
- **highlight_story:** Насыщенный ароматный бульон с цитрусовой кислинкой, сладостью ананаса и заметной согревающей остротой.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Креветки | source=menu_card
  - Ананас | source=menu_card
  - Бульон Том Ям | source=ai_typical | components=лемонграсс, лайм, галангал, перец чили, рыбный соус
- **paired_with:** `yaho_65`, `yaho_12`, `yaho_drink_water`
- **contains:** crustaceans, sulphites
- **verified_free:** —
- **allergens_notes:** В бульоне вероятен рыбный соус (fish) — уточняйте у официанта.
- **facets:** `{"spiciness":2,"kid_friendly":false,"shareable":false}`

#### №22 — Sopa Miso (verdura) · 4.75 € (`yaho_22`)
- **display_name:** Японский мисо-суп с тофу и овощами
- **venue_facts:**
  - Японский суп с тофу и овощами
- **highlight_story:** Тёплый прозрачный японский бульон на ферментированной соевой пасте мисо с мягкими кубиками тофу.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Тофу | source=menu_card
  - Овощи | source=menu_card
  - Паста мисо (соя) | source=ai_typical
  - Основа бульона даси | source=ai_typical | notes=не подтверждено, овощная основа или рыбная
- **paired_with:** `yaho_12`, `yaho_california_tempurizado`
- **contains:** soybeans, sulphites
- **verified_free:** —
- **allergens_notes:** Основа бульона даси не подтверждена — может содержать рыбу (fish). Вегетарианский статус не подтверждён; уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### №23 — Sopa WON TON (cerdo) · 5.25 € (`yaho_23`)
- **display_name:** Суп с пельменями вонтон (свинина)
- **venue_facts:** Вонтоны со свининой и овощами
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №24 — Sopa de coco · 5.50 € (`yaho_24`)
- **display_name:** Суп на кокосовом молоке с креветкой, имбирём и базиликом
- **venue_facts:** Имбирь, креветка, базилик и соус том ям
- **contains:** crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №25 — Sopa agripicante · 4.75 € (`yaho_25`)
- **display_name:** Кисло-острый суп с овощами и яйцом
- **venue_facts:** С овощами и яйцом
- **contains:** soybeans, eggs
- **verified_free:** —
- **allergens_notes:** —

### Салаты

#### №26 — Ensalada Yaho · 6.50 € (`yaho_26`)
- **display_name:** Фирменный салат с беконом, сыром, ананасом и орехами
- **venue_facts:**
  - Бекон, морковь, ананас, сыр, помидор, орехи, жареный лук; слегка острый, с фирменным соусом
- **highlight_story:** Контрастный салат на общий стол: свежие овощи, солёный бекон и сыр, сладкий ананас, хрустящий лук и орехи.
- **description_source:** `ai_draft`
- **portion:** `{"servings":2}`
- **ingredients:**
  - Бекон | source=menu_card
  - Сыр | source=menu_card
  - Морковь и помидоры | source=menu_card
  - Ананас | source=menu_card
  - Орехи | source=menu_card
  - Жареный лук | source=menu_card
  - Фирменный соус | source=ai_typical | components=майонез, томатный соус, сладкий чили, уксус
- **paired_with:** `yaho_33`, `yaho_65`
- **contains:** eggs, peanuts, milk, nuts
- **verified_free:** —
- **allergens_notes:** Жареный лук может содержать глютен (gluten) — уточняйте у официанта.
- **facets:** `{"spiciness":1,"kid_friendly":false,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №27 — Ensalada de Wakame · 6.50 € (`yaho_27`)
- **display_name:** Салат из морских водорослей вакамэ
- **venue_facts:** —
- **contains:** sesame, fish
- **verified_free:** —
- **allergens_notes:** —

### Курица

#### №28 — Pollo con salsa de curry verde · 8.95 € (`yaho_28`)
- **display_name:** Курица в ароматном соусе зелёного карри
- **venue_facts:**
  - Курица в соусе зелёного карри; в меню отмечена острота
- **highlight_story:** Куриное филе в сливочно-пряном тайском зелёном карри с травяной свежестью и мягкой остротой.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Куриное филе | source=menu_card
  - Соус зелёного карри | source=ai_typical | components=кокосовое молоко, паста зелёного карри, базилик, лайм, чеснок
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** gluten, milk, sulphites
- **verified_free:** —
- **allergens_notes:** Паста карри может содержать следы рыбы (fish) или ракообразных (crustaceans) — уточняйте у официанта.
- **facets:** `{"spiciness":1,"kid_friendly":false,"shareable":true}`

#### №29 — Pollo con anacardos · 8.95 € (`yaho_29`)
- **display_name:** Курица с орехами кешью
- **venue_facts:** Курица с кешью
- **contains:** soybeans, gluten, milk, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №30 — Pollo almendrado con limón · 8.95 € (`yaho_30`)
- **display_name:** Курица в миндальной панировке с лимонным соусом
- **venue_facts:** Курица в панировке с миндалём, ломтиками лимона и лимонным соусом
- **contains:** gluten, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №31 — Pollo Taiwan · 8.95 € (`yaho_31`)
- **display_name:** Курица по-тайваньски с грибами и пореем
- **venue_facts:** Курица с луком-пореем и шампиньонами, немного острая
- **contains:** gluten, peanuts, soybeans
- **verified_free:** —
- **allergens_notes:** Уточнить третий значок аллергена (на фото похож на peanuts/egg/soy).

#### №32 — Pollo Gon-Bao · 8.95 € (`yaho_32`)
- **display_name:** Острая курица Гунбао с овощами
- **venue_facts:** Обжарена с овощами, острая (picante)
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото меню отсутствуют — статус всех аллергенов unknown; уточнить (традиционно может содержать арахис/сою).

#### №32a — Fingers de pollo con mango · 8.95 € (`yaho_32a`)
- **display_name:** Куриное филе полосками с соусом манго
- **venue_facts:** Куриные стрипсы с манго
- **contains:** gluten, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №36 — Pollo con almendras · 8.95 € (`yaho_36`)
- **display_name:** Курица с миндалём
- **venue_facts:** Курица с миндалём
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; в названии указан миндаль (nuts) — уточнить.

### Утка

#### №33 — Pato a la Pekinesa · 15.95 € (`yaho_33`)
- **display_name:** Утка по-пекински с блинчиками и соусом
- **venue_facts:**
  - Утка с блинчиками, луком-пореем, огурцом и соусом из морепродуктов (salsa de marisco)
- **highlight_story:** Праздничное блюдо для стола: хрустящая утка, которую заворачивают в тонкие тёплые блинчики со свежими овощами и соусом.
- **description_source:** `ai_draft`
- **portion:** `{"servings":2}`
- **ingredients:**
  - Утка | source=menu_card
  - Тонкие блинчики | source=menu_card
  - Огурец и лук-порей | source=menu_card
  - Соус из морепродуктов (salsa de marisco) | source=menu_card
  - Типовые компоненты соуса | source=ai_typical | components=ферментированная соя, сахар, чеснок, экстракт морепродуктов
- **paired_with:** `yaho_26`, `yaho_65`, `yaho_drink_wine`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В соусе salsa de marisco вероятны соя (soybeans) и морепродукты (crustaceans, molluscs), не вынесенные отдельными значками — уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №34 — Pato con salsa de curry roja · 13.25 € (`yaho_34`)
- **display_name:** Запечённая утка в соусе красного карри
- **venue_facts:** Запечённая утка в соусе красного карри
- **contains:** gluten, sulphites, milk
- **verified_free:** —
- **allergens_notes:** —

#### №35 — Pato a la naranja · 13.25 € (`yaho_35`)
- **display_name:** Запечённая утка в апельсиновом соусе
- **venue_facts:** Запечённая утка в апельсиновом соусе
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №35a — Pato con albahaca · 13.25 € (`yaho_35a`)
- **display_name:** Утка в воке с базиликом и овощами
- **venue_facts:** Обжарена с базиликом и овощами
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** —

### Говядина

#### №43 — Ternera Si-Chuan picante · 9.95 € (`yaho_43`)
- **display_name:** Говядина по-сычуаньски (очень острая)
- **venue_facts:**
  - Говядина с овощами и острым сычуаньским соусом — в меню помечено bastante picante
- **highlight_story:** Яркий вок с говядиной и овощами в насыщенном остром соусе для любителей пикантной кухни.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Говядина | source=menu_card
  - Овощи | source=menu_card
  - Сычуаньский острый соус | source=ai_typical | components=перец чили, чеснок, соевый соус, сычуаньский перец, кунжутное масло
- **paired_with:** `yaho_65`, `yaho_22`, `yaho_drink_beer`
- **contains:** celery, gluten, peanuts, soybeans, nuts
- **verified_free:** —
- **allergens_notes:** Вероятен кунжут (sesame), а также дополнительная соя и глютен в соусах и маринадах; общий вок — риск перекрёстного загрязнения.
- **facets:** `{"spiciness":3,"kid_friendly":false,"shareable":true}`

### Рыба и морепродукты

#### №50 — Tartar de Salmón · 10.50 € (`yaho_50`)
- **display_name:** Тартар из свежего лосося
- **venue_facts:**
  - Лосось без термической обработки (тартар)
- **highlight_story:** Свежий лосось мелкой нарезки с нежной текстурой — лёгкая холодная закуска или основное блюдо.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Свежий лосось | source=menu_card
  - Заправка и гарнир тартара | source=ai_typical | components=авокадо, соевый соус, цитрусовый сок, кунжутное масло
- **paired_with:** `yaho_california_tempurizado`, `yaho_22`
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** Вероятны кунжут (sesame), соя (soybeans) и глютен (gluten) в заправке и маринадах; сырая рыба — учитывайте индивидуальные ограничения.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false,"dietary_tags":["raw_fish"]}`

#### №48 — Calamar Tie-Bang · 11.50 € (`yaho_48`)
- **display_name:** Кальмар на горячей тарелке
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны — блюдо из кальмара (вероятно molluscs), уточнить.

#### №49 — Salmón a la plancha con salsa teriyaki y sésamo · 13.95 € (`yaho_49`)
- **display_name:** Лосось на гриле с терияки и кунжутом
- **venue_facts:** —
- **contains:** fish, sesame
- **verified_free:** —
- **allergens_notes:** В названии указан соус терияки, но значки gluten/soybeans не проставлены — уточнить.

#### №51 — Tartar de Atún · 11.50 € (`yaho_51`)
- **display_name:** Тартар из свежего тунца
- **venue_facts:** Также представлен в разделе Sushi по цене 11.50 €
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —

#### №52 — Tataki de atún a la plancha · 16.00 € (`yaho_52`)
- **display_name:** Слегка обжаренный тунец (татаки)
- **venue_facts:** —
- **contains:** gluten, fish, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №53 — Ventresca de atún · 19.95 € (`yaho_53`)
- **display_name:** Нежное брюшко тунца (вентреска)
- **venue_facts:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —

#### №54 — Solomillo de atún teriyaki · 13.25 € (`yaho_54`)
- **display_name:** Филе тунца в соусе терияки
- **venue_facts:** —
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №55 — Rodaballo a la plancha · 16.00 € (`yaho_55`)
- **display_name:** Тюрбо (белая рыба) на гриле
- **venue_facts:** Тюрбо на гриле
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №56 — Gambas con salsa de curry · 11.50 € (`yaho_56`)
- **display_name:** Креветки в жёлтом соусе карри
- **venue_facts:** —
- **contains:** gluten, crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №57 — Gamba King Bao · 11.50 € (`yaho_57`)
- **display_name:** Креветки с овощами средней остроты (King Bao)
- **venue_facts:** Креветки с овощами, средней остроты (medio picante)
- **contains:** crustaceans, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №58 — Ku-Ba de gambas · 11.50 € (`yaho_58`)
- **display_name:** Креветки с хрустящим рисом и соусом из морепродуктов (Ku-Ba)
- **venue_facts:** Хрустящий рис, овощи, креветки и соус из морепродуктов
- **contains:** crustaceans, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №59 — Vieira con salsa de curry roja · 19.95 € (`yaho_59`)
- **display_name:** Морской гребешок в красном карри
- **venue_facts:** Морской гребешок в соусе красного карри
- **contains:** milk, mustard, sulphites, molluscs
- **verified_free:** —
- **allergens_notes:** —

### Рис

#### №65 — Arroz jazmín · 2.50 € (`yaho_65`)
- **display_name:** Белый ароматный жасминовый рис
- **venue_facts:**
  - Белый рис
- **highlight_story:** Рассыпчатый белый рис с лёгким ароматом — нейтральный гарнир к карри и острым блюдам.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Белый рис жасмин | source=menu_card
- **paired_with:** `yaho_28`, `yaho_43`, `yaho_33`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** В меню значки аллергенов не отмечены — все аллергены имеют статус unknown. Уточняйте у официанта наличие масла, соусов и риск перекрёстного загрязнения на кухне.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true}`

#### №61 — Arroz frito · 5.25 € (`yaho_61`)
- **display_name:** Жареный рис с беконом, яйцом и овощами
- **venue_facts:** Рис tres delicias с беконом, овощами, луком-пореем, яйцом и морковью
- **contains:** eggs
- **verified_free:** —
- **allergens_notes:** —

#### №62 — Arroz "Yaho" · 6.95 € (`yaho_62`)
- **display_name:** Фирменный рис «Yaho» (курица, креветки, соя)
- **venue_facts:** Рис, овощи, креветки, курица, обжаренные с соевым соусом
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №63 — Arroz con piña · 6.95 € (`yaho_63`)
- **display_name:** Жареный рис с ананасом
- **venue_facts:** Рис с ананасом
- **contains:** crustaceans, eggs, fish, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №64 — Arroz koreano · 7.25 € (`yaho_64`)
- **display_name:** Рис по-корейски с глазуньей и острым соусом
- **venue_facts:** Белый рис с жареным яйцом сверху и острым свиным соусом
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —

#### №66 — Arroz japonés · 7.95 € (`yaho_66`)
- **display_name:** Японский жареный рис с говядиной и креветками
- **venue_facts:** Жареный рис с перцем, говядиной и рублеными креветками в соусе терияки
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —

### Лапша

#### №71 — Fideos de Pad Thai · 8.25 € (`yaho_71`)
- **display_name:** Тайская рисовая лапша Пад Тай с креветками и мясом
- **venue_facts:**
  - Широкая рисовая лапша с креветками, мясом, овощами и тайским соусом
- **highlight_story:** Широкая эластичная рисовая лапша с кисло-сладко-пряным вкусом, креветками, мясом, овощами и лёгкой остротой.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Широкая рисовая лапша | source=menu_card
  - Креветки | source=menu_card
  - Мясо | source=menu_card
  - Овощи | source=menu_card
  - Тайский соус Пад Тай | source=ai_typical | components=паста тамаринда, рыбный соус, сахар, соевый соус, лайм, перец чили
  - Дроблёный арахис | source=ai_typical
- **paired_with:** `yaho_21`, `yaho_12`
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** В тайском соусе вероятен рыбный соус (fish); готовится в общем воке — риск перекрёстного загрязнения.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":true}`

#### №67 — Tallarines "Yaho" · 6.95 € (`yaho_67`)
- **display_name:** Фирменная лапша «Yaho» (мясо, креветки, овощи)
- **venue_facts:** Лапша с яйцом, овощами, мясом, креветками и небольшим количеством соевого соуса
- **contains:** gluten, crustaceans, eggs, soybeans, milk, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №68 — Tallarines Udon · 7.25 € (`yaho_68`)
- **display_name:** Толстая японская лапша удон с мясом и креветками
- **venue_facts:** Японская лапша удон с овощами, мясом и креветками
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №69 — Tallarines finos · 6.95 € (`yaho_69`)
- **display_name:** Тонкая обжаренная лапша
- **venue_facts:** Тонкая лапша
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №70 — Fideos de arroz · 7.25 € (`yaho_70`)
- **display_name:** Тонкая рисовая лапша
- **venue_facts:** Тонкая рисовая лапша (фирменная)
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №72 — Fideos de arroz de Singapur · 7.95 € (`yaho_72`)
- **display_name:** Рисовая лапша «Сингапур» в остром карри
- **venue_facts:** Тонкая рисовая лапша в остром соусе карри с овощами, креветками и мясом
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —

### Детское меню

#### №74 — Fingers de pollo con patatas fritas · 6.25 € (`yaho_74`)
- **display_name:** Детские кусочки куриного филе в панировке с картофелем фри
- **venue_facts:**
  - Раздел детского меню, куриные стрипсы с картофелем фри
- **highlight_story:** Понятное блюдо для детей без острых специй: куриное филе в хрустящей панировке и картофель фри.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **ingredients:**
  - Куриное филе в панировке | source=menu_card
  - Картофель фри | source=menu_card
  - Панировочная смесь | source=ai_typical | components=пшеничные сухари, яйцо, молоко
- **paired_with:** `yaho_22`, `yaho_65`, `yaho_drink_soda`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Общий фритюр — уточняйте риск перекрёстного загрязнения.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### №73 — Combinado · 6.25 € (`yaho_73`)
- **display_name:** Детское комбо: яйцо, куриная грудка, сосиска и картофель
- **venue_facts:** Яйцо с куриной грудкой, сосиской и картофелем
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —

### Роллы

#### California tempurizado · 9.95 € (`yaho_california_tempurizado`)
- **display_name:** Горячий ролл «Калифорния» в хрустящем кляре (8 шт.)
- **venue_facts:**
  - 8 шт. в порции, горячий ролл в темпуре
- **highlight_story:** Тёплый ролл с хрустящей корочкой темпуры снаружи и мягкой начинкой внутри.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":8}`
- **ingredients:**
  - Рис для суши и нори | source=ai_typical | components=рис, рисовый уксус, водоросли нори
  - Начинка «Калифорния» | source=ai_typical | components=сурими, авокадо, огурец, мягкий сыр
  - Кляр темпура | source=ai_typical | components=пшеничная мука, вода, панировка панко
- **paired_with:** `yaho_22`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Иконки аллергенов в меню отсутствуют — все аллергены имеют статус unknown. Обязательно уточните состав у официанта (в подобных роллах часто встречаются gluten, fish, crustaceans, eggs, milk, soybeans, sesame).
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

### Свинина и говядина

#### №37 — Cerdo agridulce · 8.95 € (`yaho_37`)
- **display_name:** Свинина в кисло-сладком соусе
- **venue_facts:** Свинина в кисло-сладком соусе
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №38 — Cerdo picante Coreano · 8.95 € (`yaho_38`)
- **display_name:** Острая свинина по-корейски
- **venue_facts:** Острая свинина по-корейски
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** Значок перца не проставлен, но слово 'picante' есть в названии — степень остроты unknown.

#### №39 — Solomillo con salsa teriyaki · 13.95 € (`yaho_39`)
- **display_name:** Говяжья вырезка в соусе терияки
- **venue_facts:** Вырезка с соусом терияки
- **contains:** gluten, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №40 — Entrecot · 19.00 € (`yaho_40`)
- **display_name:** Стейк антрекот
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №41 — Entrecot de Angus · 27.00 € (`yaho_41`)
- **display_name:** Стейк антрекот из говядины Angus
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №42 — Ternera Tie-Bang · 9.95 € (`yaho_42`)
- **display_name:** Говядина на горячей тарелке со сливочным маслом и луком
- **venue_facts:** Говядина, сливочное масло, лук и зелёный лук
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №44 — Ternera con bambú y setas · 9.50 € (`yaho_44`)
- **display_name:** Говядина с бамбуком и грибами
- **venue_facts:** Говядина с бамбуком и грибами
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №44b — Estofado de ternera thailandesa · 9.50 € (`yaho_44b`)
- **display_name:** Тушёная говядина в тайском соусе
- **venue_facts:** Тушёная говядина в тайском соусе
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №45 — Entrecot Wagyu · 41.00 € (`yaho_45`)
- **display_name:** Стейк антрекот Wagyu
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Дополнительно

#### Pan chino frito · 1.95 € (`yaho_otros_pan_chino`)
- **display_name:** Жареный китайский хлеб
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Pan de gamba · 1.95 € (`yaho_otros_pan_gamba`)
- **display_name:** Хрустящие креветочные чипсы
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить (crustaceans).

#### Patatas fritas · 3.00 € (`yaho_otros_patatas_fritas`)
- **display_name:** Картофель фри
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Tortas finas · 1.95 € (`yaho_otros_tortas_finas`)
- **display_name:** Тонкие блинчики (например, к утке)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

### Суши и сашими

#### 1/2 Variado de sushi · 19.00 € (`yaho_sushi_variado_half`)
- **display_name:** Половина сета ассорти суши
- **venue_facts:** Половина сета суши; количество кусочков на фото не указано
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Variado de sushi · 35.00 € (`yaho_sushi_variado`)
- **display_name:** Большой сет ассорти суши
- **venue_facts:** Полный сет суши; количество кусочков на фото не указано
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Tarta de gamba dulce · 14.95 € (`yaho_sushi_tarta_gamba_dulce`)
- **display_name:** Тартар-башенка со сладкой креветкой
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить (crustaceans).

#### Sashimi (Salmón, atún, mantequilla) · 19.00 € (`yaho_sashimi_mix`)
- **display_name:** Сашими микс: лосось, тунец, масляная рыба
- **venue_facts:** Лосось, тунец, эсколар/масляная рыба (pez mantequilla)
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить (fish).

### Роллы урамаки (8 шт.)

#### Aguacate · 11.95 € (`yaho_uramaki_aguacate`)
- **display_name:** Ролл с авокадо (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Salmón · 11.95 € (`yaho_uramaki_salmon`)
- **display_name:** Ролл с лососем (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Salmón flameado · 13.95 € (`yaho_uramaki_salmon_flameado`)
- **display_name:** Ролл с опалённым лососем (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Anguila · 17.00 € (`yaho_uramaki_anguila`)
- **display_name:** Ролл с угрём (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Atún · 11.95 € (`yaho_uramaki_atun`)
- **display_name:** Ролл с тунцом (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### California · 9.95 € (`yaho_uramaki_california`)
- **display_name:** Ролл Калифорния (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Mango · 11.95 € (`yaho_uramaki_mango`)
- **display_name:** Ролл с манго (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Uramaki gamba dulce · 14.95 € (`yaho_uramaki_gamba_dulce`)
- **display_name:** Ролл со сладкой креветкой (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Futomaki tempurizado · 9.95 € (`yaho_futomaki_tempurizado`)
- **display_name:** Большой горячий ролл в хрустящем кляре (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; .

#### Futomaki de anguila con foie · 15.95 € (`yaho_futomaki_anguila_foie`)
- **display_name:** Большой ролл с угрём и фуа-гра (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Uramaki salmón picante · 13.50 € (`yaho_uramaki_salmon_picante`)
- **display_name:** Острый ролл с лососем (8 шт.)
- **venue_facts:** 8 шт. в порции; Острый вариант (в названии 'picante')
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; степень остроты unknown.

#### Rollo de Sakura · 13.95 € (`yaho_rollo_sakura`)
- **display_name:** Фирменный ролл «Сакура» (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

### Нигири (на фото по 2 шт.)

#### Salmón · 4.75 € (`yaho_nigiri_salmon`)
- **display_name:** Нигири с лососем
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Salmón flameado · 5.25 € (`yaho_nigiri_salmon_flameado`)
- **display_name:** Нигири с опалённым лососем
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Atún · 4.75 € (`yaho_nigiri_atun`)
- **display_name:** Нигири с тунцом
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Mantequilla · 4.75 € (`yaho_nigiri_mantequilla`)
- **display_name:** Нигири с масляной рыбой
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Anguila · 5.75 € (`yaho_nigiri_anguila`)
- **display_name:** Нигири с угрём
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Wagyu · 5.75 € (`yaho_nigiri_wagyu`)
- **display_name:** Нигири с говядиной Wagyu
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Vieira · 5.75 € (`yaho_nigiri_vieira`)
- **display_name:** Нигири с морским гребешком
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Toro · 5.75 € (`yaho_nigiri_toro`)
- **display_name:** Нигири с нежной брюшной частью тунца (торо)
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

#### Ikura · 5.75 € (`yaho_nigiri_ikura`)
- **display_name:** Гункан с красной икрой
- **venue_facts:** 2 шт. на фото
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны; уточнить.

### Конусы темаки (1 шт.)

#### Salmón · 4.25 € (`yaho_temaki_salmon`)
- **display_name:** Хрустящий конус нори с лососем (1 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 4.25 € (`yaho_temaki_atun`)
- **display_name:** Хрустящий конус нори с тунцом (1 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Anguila con aguacate · 6.95 € (`yaho_temaki_anguila_aguacate`)
- **display_name:** Хрустящий конус нори с угрём и авокадо (1 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Тонкие роллы маки (8 шт.)

#### Pepino · 3.75 € (`yaho_maki_pepino`)
- **display_name:** Мини-роллы маки с огурцом (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 3.75 € (`yaho_maki_atun`)
- **display_name:** Мини-роллы маки с тунцом (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Aguacate · 3.75 € (`yaho_maki_aguacate`)
- **display_name:** Мини-роллы маки с авокадо (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Salmón · 3.75 € (`yaho_maki_salmon`)
- **display_name:** Мини-роллы маки с лососем (8 шт.)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Чаши с рисом и поке

#### Arroz de anguila · 15.95 € (`yaho_gohan_arroz_anguila`)
- **display_name:** Тёплый рис с глазированным угрём
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### POKE DE SALMÓN o ATÚN · 9.95 € (`yaho_gohan_poke_salmon_atun`)
- **display_name:** Боул поке с лососем или тунцом, манго и авокадо
- **venue_facts:** Рис для суши, манго, авокадо, вакамэ, эдамаме, лосось или тунец и кукуруза
- **contains:** —
- **verified_free:** —
- **allergens_notes:** значки не указаны (в составе есть эдамаме/рыба — уточнить).

#### POKE VEGETAL · 9.95 € (`yaho_gohan_poke_vegetal`)
- **display_name:** Овощной боул поке
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Напитки

#### Agua mineral · уточнить в карте (`yaho_drink_water`)
- **display_name:** Минеральная вода (без газа / с газом)
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Базовая позиция напитков; марки, объёмы и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_21`, `yaho_43`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Объём, газация и цена — уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### Cerveza · уточнить в карте (`yaho_drink_beer`)
- **display_name:** Пиво (разливное / бутылочное / азиатское)
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Базовая позиция напитков; конкретные марки (включая азиатские сорта), объём и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_43`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** В ячменном/пшеничном пиве присутствует глютен (gluten) — марку и состав уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

#### Copa de vino · уточнить в карте (`yaho_drink_wine`)
- **display_name:** Бокал вина (красное / белое / розовое)
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Базовая позиция напитков; конкретные позиции винной карты и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_33`, `yaho_50`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Вино обычно содержит сульфиты (sulphites) — уточняйте этикетку и состав у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

#### Refresco · уточнить в карте (`yaho_drink_soda`)
- **display_name:** Прохладительный напиток / газировка
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Базовая позиция безалкогольных напитков; ассортимент и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_74`, `yaho_california_tempurizado`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Конкретный состав (сахар, подсластители, красители) уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### Té · уточнить в карте (`yaho_drink_tea`)
- **display_name:** Чай (виды уточнять в карте)
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Горячий чай как завершение ужина или сопровождение к лёгким блюдам; сорта и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_13`, `yaho_22`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Возможные ароматизаторы и добавки уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":false}`

#### Café · уточнить в карте (`yaho_drink_coffee`)
- **display_name:** Кофе (эспрессо / американо / с молоком)
- **source:** `preview_placeholder`
- **venue_facts:** —
- **highlight_story:** Горячий кофе после ужина (входит на выбор в комбо наряду с десертом); виды и цены уточняются в бумажной карте.
- **description_source:** `ai_draft`
- **paired_with:** `yaho_1`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** При заказе с молоком учитывайте молоко (milk); альтернативное молоко уточняйте у официанта.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

## Internal TODO
<!-- Эта секция вырезается компилятором и не попадает в base_context.json и llms.txt -->
- Адрес и вход: в Google указано `Carrer de Manuel Latur Doctor, 7`, в других каталогах — `1 Bajo, Local E-1` (`38.84028, 0.112722`). Уточнить точный адрес входа.
- Бронирование: в Google одновременно отмечены `Accepts reservations` и `Reservations required`. Уточнить политику брони у владельца.
- `yaho_12`: проверить, опечатка ли `Goyza` вместо `Gyoza` на бумажном меню.
- `yaho_22` (Sopa Miso): подтвердить, овощная или рыбная основа бульона даси (до подтверждения `vegetarian` не ставим).
- `yaho_26` (Ensalada Yaho): проверить, какой именно салат подаётся в `Menú del día` (фирменный салат `yaho_26` с беконом или простой зелёный салат), а также расхождение рецепта между цифровой и печатной версиями.
- `yaho_71` (Pad Thai): уточнить, какое именно мясо используется в блюде (`carne`).
- `yaho_menu_del_dia`: уточнить итоговую цену для ужина в субботу/воскресенье (`15.00 €` или `17.00 €` — не складываются ли две доплаты `+2 €` + `+2 €`) (`yaho_25` кисло-острый суп уже возвращён и привязан к группе «Первое»).
- Аллергены `verified_free`: пройти весь список с владельцем/шефом — сейчас во всех 15 блюдах пусто (`—`).
- Проверить `yaho_1` (Takoyaki): наличие осьминога (`molluscs`) и рыбы/сои в соусе.
- Проверить `yaho_28` / `yaho_71`: почему в меню отмечен `milk` (кокосовое молоко или молочный продукт?) и `sulphites`.
- Собрать реальные `image_url` и подтверждённые `nutrition` (КБЖУ), если появятся техкарты.
- Заменить 6 напитков-заглушек (`source: preview_placeholder`, `price: null`) реальными позициями, объёмами и ценами из бумажной карты напитков.
