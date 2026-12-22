# Ресторан в Дении

> **Основной источник правды для постоянных данных заведения (ADR-0009).**
> Этот файл автоматически компилируется в `base_context.json` командой `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`. Не редактируйте JSON вручную.
> Временные правки (стоп-лист на день, временные цены) хранятся отдельно в `daily_overrides.json`.

## Паспорт заведения
- **id:** `yaho`
- **slug:** `yaho`
- **timezone:** `Europe/Madrid`
- **base_language:** `es`
- **last_updated_at:** `2026-12-22T19:26:00+01:00`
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
- **holiday_notes:** Выходной — вторник. В праздники (например, 25 декабря — Рождество) часы работы могут отличаться; уточняйте по телефону +34 966 43 26 65.

## Логистика
- **terrace:** да
- **high_chairs:** да
- **dogs_allowed:** да
- **card_payment:** да
- **takeaway:** да
- **delivery:** да
- **parking:** Уличная и бесплатная уличная парковка; также бесплатная/льготная парковка с валидацией билета (validación de ticket) и платная парковка поблизости.
- **notes:** Адрес: Carrer de Manuel Latur Doctor, 7, 03700 Dénia, Alicante (в других каталогах указан: 1 Bajo, Local E-1; координаты 38.84028, 0.112722 — уточнить точный вход). Телефон: +34 966 43 26 65. Средний чек (Google): 10–20 € на человека. Оплата: Visa, Mastercard, American Express, дебетовые карты, NFC. Терраса: есть открытая терраса (Terraza exterior). Собаки: разрешены (в Google уточнено: снаружи / outside). Доставка: обычная и бесконтактная; также takeaway, dine-in, кейтеринг. Бронирование: принимают бронь (в Google также стоит отметка 'Reservations required' — лучше уточнять по телефону). Доступность (коляски): адаптированный вход, посадочные места и туалет. Дети: семейный формат, детские стульчики, детское меню. Зал: для некурящих, есть ТВ, бар, бесплатный Wi-Fi, туалет, обслуживание за столом. Кухня и диеты: китайская, японская, суши, тайская, тайваньская, средиземноморский фьюжн; указаны вегетарианские опции (для конкретных блюд уточняйте аллергены у официанта). Напитки: вино, пиво, алкоголь/крепкие напитки, хороший кофе. Ссылка меню из Google: https://n9.cl/a9gvy.

## Спецпредложения и комбо

### Обеденное комбо (Menú del día) (`yaho_menu_del_dia`) · 13.00 €
- **days:** mon, wed, thu, fri, sat, sun
- **time_slots:** 12:00–16:00 (Обед (13.00 € в будни)); 19:00–23:30 (Ужин (+2 €))
- **excluded_holidays:** —
- **notes:** Выходной — вторник. На ужин, в выходные (сб–вс и праздники доплата +2 €.
- **includes_extras:**
  - 1 напиток
  - Десерт или кофе
- **included_groups:**
  - **Первое (на выбор)** | pick_count: 1 | item_ids: `yaho_26`, `yaho_22`
    - Салат
    - Кисло-острый суп / мисо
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
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** ограничения по времени уточняются у официанта.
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
  - Подача: 6 шт. в порции
- **highlight_story:** Знаменитая японская уличная закуска: румяные шарики с мягкой почти кремовой серединой, кусочком осьминога внутри и пикантным соусом сверху.
- **description_source:** venue
- **portion:** `{"pieces":6,"weight_g":180}`
- **ingredients:**
  - Тесто для такояки | verified=true | components=пшеничная мука, яйцо, бульон даси, вода
  - Кусочки осьминога | verified=true
  - Соус такояки и топпинги | verified=true | components=сладко-солёный густой соус, японский майонез, зелёный лук
- **paired_with:** `yaho_22`, `yaho_california_tempurizado`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Уточните наличие моллюсков (осьминог) и рыбы/сои в соусе при сильной аллергии.
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"fried","serving_temp":"hot","flavor_profile":["umami","savory","creamy"],"kid_friendly":null,"shareable":true}`

#### №12 — Goyza de cerdo (4 ud.) · 5.50 € (`yaho_12`)
- **display_name:** Жареные пельмени гёдза со свининой (4 шт.)
- **venue_facts:**
  - Подача: 4 шт. в порции
- **highlight_story:** Японские пельмени с контрастной текстурой: тонкое хрустящее поджаренное донышко, нежный верх и сочная свиная начинка с имбирём.
- **description_source:** venue
- **portion:** `{"pieces":4,"weight_g":120}`
- **ingredients:**
  - Тонкое пшеничное тесто | verified=true | components=пшеничная мука, вода, соль
  - Начинка со свининой | verified=true | components=рубленая свинина, пекинская капуста, чеснок, имбирь, соевый соус
  - Соус для макания | verified=true | components=соевый соус, рисовый уксус, кунжутное масло
- **paired_with:** `yaho_22`, `yaho_21`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Соус может содержать кунжут (sesame).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["crispy","savory","umami"],"dietary_tags":["contains_pork"],"kid_friendly":true,"shareable":true}`

#### №13 — Dim-Sum mixto (4 ud.) · 5.50 € (`yaho_13`)
- **display_name:** Паровое ассорти пельменей со свининой и овощами (димсам, 4 шт.)
- **venue_facts:**
  - Приготовление на пару, 4 шт. в порции
- **highlight_story:** Лёгкий и мягкий старт ужина без жарки: ассорти паровых пельменей в бамбуковой корзинке.
- **description_source:** venue
- **portion:** `{"pieces":4,"weight_g":130}`
- **ingredients:**
  - Оболочка теста | verified=true | components=пшеничная мука, крахмал, вода
  - Начинка | verified=true | components=свинина, мелко нарезанные овощи, кунжутное масло
- **paired_with:** `yaho_22`, `yaho_28`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Остальные аллергены уточните у официанта.
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"steamed","serving_temp":"hot","flavor_profile":["delicate","savory","umami"],"dietary_tags":["contains_pork"],"kid_friendly":true,"shareable":true}`

#### №14 — Brochetas de pollo Satay (2 ud.) · 5.95 € (`yaho_14`)
- **display_name:** Куриные шашлычки в арахисовом соусе (сатай, 2 шт.)
- **venue_facts:**
  - 2 шпажки с арахисовым соусом
- **highlight_story:** Сочная курица на шпажках в густом, слегка сладковатом ореховом соусе — яркая закуска в стиле Юго-Восточной Азии.
- **description_source:** venue
- **portion:** `{"pieces":2,"weight_g":140}`
- **ingredients:**
  - Куриное филе в маринаде | verified=true | components=курица, соевый соус, специи
  - Соус сатай | verified=true | components=арахисовая паста, кокосовое молоко, лайм, чеснок, коричневый сахар
- **paired_with:** `yaho_65`, `yaho_21`
- **contains:** soybeans, peanuts
- **verified_free:** —
- **allergens_notes:** Возможен риск перекрёстного загрязнения с древесными орехами (nuts).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"grilled","serving_temp":"hot","flavor_profile":["creamy","sweet","nutty"],"kid_friendly":null,"shareable":true}`

### Супы

#### №21 — Sopa de TOM YUM (marisco) · 5.50 € (`yaho_21`)
- **display_name:** Тайский кисло-острый суп Том Ям с креветками и ананасом
- **venue_facts:**
  - Горячий тайский суп с креветками
- **highlight_story:** Насыщенный ароматный бульон с яркой цитрусовой кислинкой, сладостью ананаса и заметной согревающей остротой.
- **description_source:** venue
- **portion:** `{"volume_ml":350,"servings":1}`
- **ingredients:**
  - Креветки | verified=true
  - Ананас | verified=true
  - Бульон Том Ям | verified=true | components=лемонграсс, лайм, галангал, перец чили, рыбный соус
- **paired_with:** `yaho_65`, `yaho_12`
- **contains:** crustaceans, sulphites
- **verified_free:** —
- **allergens_notes:** Бульон может содержать рыбный соус (fish) — уточните у официанта.
- **facets:** `{"spiciness":2,"richness":"light","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["sour","spicy","aromatic"],"kid_friendly":false,"shareable":false}`

#### №22 — Sopa Miso (verdura) · 4.75 € (`yaho_22`)
- **display_name:** Японский мисо-суп с тофу и овощами
- **venue_facts:**
  - Мягкий японский суп без остроты
- **highlight_story:** Тёплый прозрачный японский бульон на ферментированной соевой пасте мисо с мягкими кубиками тофу — лёгкое начало для взрослых и детей.
- **description_source:** venue
- **portion:** `{"volume_ml":300,"servings":1}`
- **ingredients:**
  - Бульон мисо | verified=true | components=паста мисо (соя), вода, овощная или рыбная основа даси
  - Шёлковый тофу | verified=true
  - Овощи и зелёный лук | verified=true
- **paired_with:** `yaho_12`, `yaho_california_tempurizado`
- **contains:** soybeans, sulphites
- **verified_free:** peanuts, nuts, milk
- **allergens_notes:** Без арахиса, орехов и молока. При тяжёлой аллергии всегда предупреждайте официанта.
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["umami","delicate","savory"],"dietary_tags":["vegetarian"],"kid_friendly":true,"shareable":false}`

### Салаты

#### №26 — Ensalada Yaho · 6.50 € (`yaho_26`)
- **display_name:** Фирменный салат с беконом, сыром, ананасом и орехами
- **venue_facts:**
  - Холодный салат с хрустящими добавками
- **highlight_story:** Контрастный салат на общий стол: свежие овощи, солёный бекон и сыр, сладкий ананас, хрустящий жареный лук и орехи под пикантной заправкой.
- **description_source:** venue
- **portion:** `{"weight_g":260,"servings":2}`
- **ingredients:**
  - Свежая база | verified=true | components=морковь, помидоры, салатные листья
  - Бекон и сыр | verified=true
  - Ананас | verified=true
  - Хрустящий топпинг | verified=true | components=орехи, жареный лук
  - Фирменная заправка | verified=true | components=майонез, томатный соус, сладкий чили, уксус
- **paired_with:** `yaho_33`, `yaho_65`
- **contains:** eggs, peanuts, milk, nuts
- **verified_free:** —
- **allergens_notes:** Жареный лук может содержать глютен (gluten).
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"raw","serving_temp":"cold","flavor_profile":["crispy","sweet","creamy","savory"],"dietary_tags":["contains_pork"],"kid_friendly":false,"shareable":true}`

### Курица

#### №28 — Pollo con salsa de curry verde · 8.95 € (`yaho_28`)
- **display_name:** Курица в ароматном соусе зелёного карри
- **venue_facts:**
  - Горячее блюдо с густым пряным соусом
- **highlight_story:** Нежное куриное филе в сливочно-пряном тайском зелёном карри с травяной свежестью и мягкой остротой — идеально подаётся с белым рисом.
- **description_source:** venue
- **portion:** `{"weight_g":300,"servings":1}`
- **ingredients:**
  - Куриное филе | verified=true
  - Соус зелёного карри | verified=true | components=кокосовое молоко, паста зелёного карри, базилик, лайм, чеснок
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** gluten, milk, sulphites
- **verified_free:** —
- **allergens_notes:** Паста карри может содержать следы рыбы или ракообразных.
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["creamy","aromatic","spicy"],"kid_friendly":false,"shareable":true}`

### Утка

#### №33 — Pato a la Pekinesa · 15.95 € (`yaho_33`)
- **display_name:** Утка по-пекински с блинчиками и соусом
- **venue_facts:**
  - Фирменная подача: заворачивается в тонкие блинчики за столом
- **highlight_story:** Праздничное блюдо для стола: хрустящая утка, которую гости сами заворачивают в тонкие тёплые блинчики со свежим огурцом, луком-пореем и насыщенным соусом.
- **description_source:** venue
- **portion:** `{"weight_g":420,"servings":2}`
- **ingredients:**
  - Запечённая утка с хрустящей корочкой | verified=true
  - Тонкие пшеничные блинчики | verified=true | components=пшеничная мука, вода, масло
  - Свежие овощи | verified=true | components=огурец, лук-порей
  - Тёмный соус (salsa de marisco / хойсин) | verified=true | components=ферментированная соя, сахар, чеснок, экстракт морепродуктов
- **paired_with:** `yaho_26`, `yaho_65`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В соусе используются морепродукты — уточните при аллергии на ракообразных, моллюсков и сою.
- **facets:** `{"spiciness":0,"richness":"rich","cooking_method":"baked","serving_temp":"hot","flavor_profile":["crispy","sweet","savory","umami"],"kid_friendly":null,"shareable":true}`

### Говядина

#### №43 — Ternera Si-Chuan picante · 9.95 € (`yaho_43`)
- **display_name:** Говядина по-сычуаньски (очень острая)
- **venue_facts:**
  - Максимальная острота в меню (3/3)
- **highlight_story:** Яркий вок с говядиной и овощами в насыщенном огненном соусе — выбор для любителей по-настоящему острого и пряного.
- **description_source:** venue
- **portion:** `{"weight_g":320,"servings":1}`
- **ingredients:**
  - Тонко нарезанная говядина | verified=true
  - Овощи вок | verified=true | components=сельдерей, перец, лук, морковь
  - Сычуаньский острый соус | verified=true | components=перец чили, чеснок, соевый соус, сычуаньский перец, ореховое/кунжутное масло
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** celery, gluten, peanuts, soybeans, nuts
- **verified_free:** —
- **allergens_notes:** Готовится в общем воке — возможен риск перекрёстного загрязнения.
- **facets:** `{"spiciness":3,"richness":"rich","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["spicy","savory","umami"],"kid_friendly":false,"shareable":true}`

### Рыба и морепродукты

#### №50 — Tartar de Salmón · 10.50 € (`yaho_50`)
- **display_name:** Тартар из свежего лосося
- **venue_facts:**
  - Свежая сырая рыба без термической обработки
- **highlight_story:** Свежий лосось мелкой нарезки с нежной маслянистой текстурой — лёгкая и освежающая холодная закуска или основное блюдо.
- **description_source:** venue
- **portion:** `{"weight_g":180,"servings":1}`
- **ingredients:**
  - Свежий лосось | verified=true
  - Заправка и гарнир тартара | verified=true | components=авокадо, соевый соус, цитрусовый сок, кунжутное масло
- **paired_with:** `yaho_california_tempurizado`, `yaho_22`
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** Заправка может содержать сою, кунжут и глютен. Не рекомендуется при ограничениях по сырой рыбе.
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"raw","serving_temp":"cold","flavor_profile":["fresh","delicate","umami"],"dietary_tags":["raw_fish"],"kid_friendly":false,"shareable":false}`

### Рис

#### №65 — Arroz jazmín · 2.50 € (`yaho_65`)
- **display_name:** Белый ароматный жасминовый рис
- **venue_facts:**
  - Нейтральный гарнир к карри и острым блюдам
- **highlight_story:** Рассыпчатый белый рис с лёгким цветочным ароматом — отлично смягчает остроту сычуаньских и карри-соусов.
- **description_source:** venue
- **portion:** `{"weight_g":200,"servings":1}`
- **ingredients:**
  - Рис жасмин | verified=true
  - Вода | verified=true
- **paired_with:** `yaho_28`, `yaho_43`, `yaho_33`
- **contains:** —
- **verified_free:** gluten, nuts, peanuts, milk, eggs
- **allergens_notes:** Варится только на воде без соусов и масла. При тяжёлой аллергии предупредите официанта.
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"steamed","serving_temp":"hot","flavor_profile":["delicate","fresh"],"dietary_tags":["vegan","vegetarian"],"kid_friendly":true,"shareable":true}`

### Лапша

#### №71 — Fideos de Pad Thai · 8.25 € (`yaho_71`)
- **display_name:** Тайская рисовая лапша Пад Тай с креветками и мясом
- **venue_facts:**
  - Классический тайский вок с рисовой лапшой
- **highlight_story:** Широкая эластичная рисовая лапша с ярким кисло-сладко-пряным балансом, креветками, мясом, овощами и лёгкой пикантностью.
- **description_source:** venue
- **portion:** `{"weight_g":340,"servings":1}`
- **ingredients:**
  - Широкая рисовая лапша | verified=true
  - Креветки и мясо | verified=true
  - Овощи | verified=true
  - Соус Пад Тай | verified=true | components=паста тамаринда, рыбный соус, тростниковый сахар, соевый соус, лайм, перец чили
  - Топпинг из дроблёного арахиса | verified=true
- **paired_with:** `yaho_21`, `yaho_12`
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** Готовится в общем воке — возможен риск перекрёстного загрязнения.
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["sweet","sour","savory","nutty"],"kid_friendly":null,"shareable":true}`

### Детское меню

#### №74 — Fingers de pollo con patatas fritas · 6.25 € (`yaho_74`)
- **display_name:** Детские кусочки куриного филе в панировке с картофелем фри
- **venue_facts:**
  - Без острых специй, порция на одного ребёнка
- **highlight_story:** Понятное и спокойное блюдо для детей: нежная куриная грудка в золотистой хрустящей панировке и классический картофель фри.
- **description_source:** venue
- **portion:** `{"weight_g":220,"servings":1}`
- **ingredients:**
  - Куриная грудка в панировке | verified=true | components=куриное филе, пшеничные сухари, яйцо, молоко
  - Картофель фри | verified=true | components=картофель, растительное масло, соль
- **paired_with:** `yaho_22`, `yaho_65`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Общий фритюр — уточните риск перекрёстного загрязнения.
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"fried","serving_temp":"hot","flavor_profile":["crispy","savory"],"kid_friendly":true,"shareable":false}`

### Роллы

#### California tempurizado · 9.95 € (`yaho_california_tempurizado`)
- **display_name:** Горячий ролл «Калифорния» в хрустящем кляре (8 шт.)
- **venue_facts:**
  - 8 шт. в порции, горячий хрустящий ролл
- **highlight_story:** Тёплый сытный ролл с хрустящей корочкой темпуры снаружи и мягкой нежной начинкой внутри — отличный мост между суши и горячими блюдами.
- **description_source:** venue
- **portion:** `{"pieces":8,"weight_g":240}`
- **ingredients:**
  - Рис для суши и нори | verified=true | components=рис, рисовый уксус, водоросли нори
  - Начинка «Калифорния» | verified=true | components=крабовые палочки / сурими, авокадо, огурец, сливочный сыр или майонез
  - Кляр темпура | verified=true | components=пшеничная мука, вода, панировка панко
- **paired_with:** `yaho_22`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Точный список аллергенов не указан — уточните у официанта (вероятны глютен, рыба/ракообразные, яйца/молоко).
- **facets:** `{"spiciness":0,"richness":"rich","cooking_method":"fried","serving_temp":"hot","flavor_profile":["crispy","creamy","savory"],"kid_friendly":null,"shareable":true}`
