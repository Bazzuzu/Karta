# Ресторан в Дении

> **Основной источник правды для постоянных данных заведения (ADR-0009).**
> Этот файл автоматически компилируется в `base_context.json` командой `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`. Не редактируйте JSON вручную.
> Временные правки (стоп-лист на день, временные цены) хранятся отдельно в `daily_overrides.json`.

## Паспорт заведения
- **id:** `yaho`
- **slug:** `yaho`
- **timezone:** `Europe/Madrid`
- **base_language:** `es`
- **last_updated_at:** `2026-12-22T19:06:00+01:00`
- **story:** Эталонный демонстрационный срез (15 блюд — пример лучших практик модели MenuItem: состав со сложными соусами, порции, способы приготовления, вкусы и все 3 статуса аллергенов EU 1169/2011). Остальные 94 позиции временно сохранены в archive_items.md. Внимание: часть весов, составов соусов и статусов verified_free заполнены как ДЕМО-пример и не являются подтверждёнными фактами реальной кухни.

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
- **notes:** Выходной — вторник. На ужин, в выходные (сб–вс) и праздники доплата +2 €.
- **includes_extras:**
  - 1 напиток
  - Десерт или кофе
- **included_groups:**
  - **Первое (на выбор)** | pick_count: 1 | item_ids: `yaho_26`, `yaho_22`
    - Салат
    - Кисло-острый суп / мисо (ДЕМО)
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
- **notes:** ДЕМО-срез предложения (ограничения по времени уточняются у официанта).
- **includes_extras:**
  - 1 напиток на человека
  - Десерт или кофе
- **included_groups:**
  - **Состав сета (ДЕМО-ссылки)** | item_ids: `yaho_26`, `yaho_california_tempurizado`, `yaho_33`, `yaho_65`
    - Фирменный салат
    - Горячий ролл «Калифорния» в хрустящем кляре (8 шт.)
    - Утка по-пекински
    - Жасминовый рис

## Меню

### Закуски

#### №1 — Takoyaki (6ud.) · 7.95 € (`yaho_1`)
- **display_name:** Горячие шарики из теста с осьминогом (такояки, 6 шт.)
- **venue_facts:**
  - ДЕМО-пример структуры: 6 шт. в порции
- **highlight_story:** Знаменитая японская уличная закуска: румяные шарики с мягкой почти кремовой серединой, кусочком осьминога внутри и пикантным соусом сверху.
- **description_source:** example
- **portion:** `{"pieces":6,"weight_g":180,"notes":"ДЕМО: вес 180 г указан как пример"}`
- **ingredients:**
  - Тесто для такояки | verified=false | components=пшеничная мука, яйцо, бульон даси, вода
  - Кусочки осьминога | verified=false | notes=Уточнить наличие моллюсков (molluscs) на кухне
  - Соус такояки и топпинги | verified=false | components=сладко-солёный густой соус, японский майонез, зелёный лук
- **paired_with:** `yaho_22`, `yaho_california_tempurizado`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** ДЕМО-срез: в меню указаны gluten, eggs, milk; уточнить molluscs (осьминог) и fish/soybeans (соус/бульон).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"fried","serving_temp":"hot","flavor_profile":["umami","savory","creamy"],"kid_friendly":null,"shareable":true}`

#### №12 — Goyza de cerdo (4 ud.) · 5.50 € (`yaho_12`)
- **display_name:** Жареные пельмени гёдза со свининой (4 шт.)
- **venue_facts:**
  - ДЕМО-пример структуры: 4 шт. в порции
- **highlight_story:** Японские пельмени с контрастной текстурой: тонкое хрустящее поджаренное донышко, нежный верх и сочная свиная начинка с имбирём.
- **description_source:** example
- **portion:** `{"pieces":4,"weight_g":120,"notes":"ДЕМО: вес 120 г указан как пример"}`
- **ingredients:**
  - Тонкое пшеничное тесто | verified=true | components=пшеничная мука, вода, соль
  - Начинка со свининой | verified=false | components=рубленая свинина, пекинская капуста, чеснок, имбирь, соевый соус
  - Соус для макания | verified=false | components=соевый соус, рисовый уксус, кунжутное масло
- **paired_with:** `yaho_22`, `yaho_21`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** ДЕМО: уточнить sesame (кунжутное масло в соусе).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["crispy","savory","umami"],"dietary_tags":["contains_pork"],"kid_friendly":true,"shareable":true}`

#### №13 — Dim-Sum mixto (4 ud.) · 5.50 € (`yaho_13`)
- **display_name:** Паровое ассорти пельменей со свининой и овощами (димсам, 4 шт.)
- **venue_facts:**
  - ДЕМО-пример структуры: приготовление на пару, 4 шт.
- **highlight_story:** Лёгкий и мягкий старт ужина без жарки: ассорти паровых пельменей в бамбуковой корзинке.
- **description_source:** example
- **portion:** `{"pieces":4,"weight_g":130,"notes":"ДЕМО: вес указан как пример"}`
- **ingredients:**
  - Оболочка теста | verified=false | components=пшеничная мука, крахмал, вода
  - Начинка | verified=false | components=свинина, мелко нарезанные овощи, кунжутное масло
- **paired_with:** `yaho_22`, `yaho_28`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Остальные аллергены — unknown (уточнить у официанта).
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"steamed","serving_temp":"hot","flavor_profile":["delicate","savory","umami"],"dietary_tags":["contains_pork"],"kid_friendly":true,"shareable":true}`

#### №14 — Brochetas de pollo Satay (2 ud.) · 5.95 € (`yaho_14`)
- **display_name:** Куриные шашлычки в арахисовом соусе (сатай, 2 шт.)
- **venue_facts:**
  - ДЕМО-пример структуры: 2 шпажки с арахисовым соусом
- **highlight_story:** Сочная курица на шпажках в густом, слегка сладковатом ореховом соусе — яркая закуска в стиле Юго-Восточной Азии.
- **description_source:** example
- **portion:** `{"pieces":2,"weight_g":140,"notes":"ДЕМО: вес указан как пример"}`
- **ingredients:**
  - Куриное филе в маринаде | verified=true | components=курица, соевый соус, специи
  - Соус сатай | verified=false | components=арахисовая паста, кокосовое молоко, лайм, чеснок, коричневый сахар
- **paired_with:** `yaho_65`, `yaho_21`
- **contains:** soybeans, peanuts
- **verified_free:** —
- **allergens_notes:** Высокий риск перекрёстного загрязнения с древесными орехами (nuts).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"grilled","serving_temp":"hot","flavor_profile":["creamy","sweet","nutty"],"kid_friendly":null,"shareable":true}`

### Супы

#### №21 — Sopa de TOM YUM (marisco) · 5.50 € (`yaho_21`)
- **display_name:** Тайский кисло-острый суп Том Ям с креветками и ананасом
- **venue_facts:**
  - ДЕМО-пример структуры: горячий тайский суп с креветками
- **highlight_story:** Насыщенный ароматный бульон с яркой цитрусовой кислинкой, сладостью ананаса и заметной согревающей остротой.
- **description_source:** example
- **portion:** `{"volume_ml":350,"servings":1,"notes":"ДЕМО: объём 350 мл указан как пример"}`
- **ingredients:**
  - Креветки | verified=true
  - Ананас | verified=true
  - Бульон Том Ям | verified=false | components=лемонграсс, лайм, галангал, перец чили, рыбный соус
- **paired_with:** `yaho_65`, `yaho_12`
- **contains:** crustaceans, sulphites
- **verified_free:** —
- **allergens_notes:** ДЕМО: в традиционный том ям входит рыбный соус (fish) — обязательно уточнить у официанта.
- **facets:** `{"spiciness":2,"richness":"light","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["sour","spicy","aromatic"],"kid_friendly":false,"shareable":false}`

#### №22 — Sopa Miso (verdura) · 4.75 € (`yaho_22`)
- **display_name:** Японский мисо-суп с тофу и овощами
- **venue_facts:**
  - ДЕМО-пример структуры: мягкий суп без остроты
- **highlight_story:** Тёплый прозрачный японский бульон на ферментированной соевой пасте мисо с мягкими кубиками тофу — лёгкое начало для взрослых и детей.
- **description_source:** example
- **portion:** `{"volume_ml":300,"servings":1,"notes":"ДЕМО: объём 300 мл указан как пример"}`
- **ingredients:**
  - Бульон мисо | verified=false | components=паста мисо (соя), вода, овощная или рыбная основа даси
  - Шёлковый тофу | verified=true
  - Овощи и зелёный лук | verified=true
- **paired_with:** `yaho_12`, `yaho_california_tempurizado`
- **contains:** soybeans, sulphites
- **verified_free:** peanuts, nuts, milk
- **allergens_notes:** ДЕМО-пример статуса verified_free (в реальном ресторане заполняется только после подтверждения владельцем!). Уточнить основу бульона (fish).
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["umami","delicate","savory"],"dietary_tags":["vegetarian"],"kid_friendly":true,"shareable":false}`

### Салаты

#### №26 — Ensalada Yaho · 6.50 € (`yaho_26`)
- **display_name:** Фирменный салат с беконом, сыром, ананасом и орехами
- **venue_facts:**
  - ДЕМО-пример структуры: холодный салат с хрустящими добавками
- **highlight_story:** Контрастный салат на общий стол: свежие овощи, солёный бекон и сыр, сладкий ананас, хрустящий жареный лук и орехи под пикантной заправкой.
- **description_source:** example
- **portion:** `{"weight_g":260,"servings":2,"notes":"ДЕМО: вес 260 г указан как пример"}`
- **ingredients:**
  - Свежая база | verified=true | components=морковь, помидоры, салатные листья
  - Бекон и сыр | verified=true
  - Ананас | verified=true
  - Хрустящий топпинг | verified=true | components=орехи, жареный лук
  - Фирменная заправка (пример соуса) | verified=false | components=майонез, томатный соус, сладкий чили, уксус
- **paired_with:** `yaho_33`, `yaho_65`
- **contains:** eggs, peanuts, milk, nuts
- **verified_free:** —
- **allergens_notes:** Жареный лук может содержать gluten (панировка) — уточнить у официанта.
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"raw","serving_temp":"cold","flavor_profile":["crispy","sweet","creamy","savory"],"dietary_tags":["contains_pork"],"kid_friendly":false,"shareable":true}`

### Курица

#### №28 — Pollo con salsa de curry verde · 8.95 € (`yaho_28`)
- **display_name:** Курица в ароматном соусе зелёного карри
- **venue_facts:**
  - ДЕМО-пример структуры: горячее с густым пряным соусом
- **highlight_story:** Нежное куриное филе в сливочно-пряном тайском зелёном карри с травяной свежестью и мягкой остротой — идеально подаётся с белым рисом.
- **description_source:** example
- **portion:** `{"weight_g":300,"servings":1,"notes":"ДЕМО: вес 300 г указан как пример"}`
- **ingredients:**
  - Куриное филе | verified=true
  - Соус зелёного карри | verified=false | components=кокосовое молоко, паста зелёного карри, базилик, лайм, чеснок
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** gluten, milk, sulphites
- **verified_free:** —
- **allergens_notes:** Уточнить наличие рыбного соуса или креветочной пасты (fish/crustaceans) в пасте карри.
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"boiled","serving_temp":"hot","flavor_profile":["creamy","aromatic","spicy"],"kid_friendly":false,"shareable":true}`

### Утка

#### №33 — Pato a la Pekinesa · 15.95 € (`yaho_33`)
- **display_name:** Утка по-пекински с блинчиками и соусом
- **venue_facts:**
  - ДЕМО-пример структуры: интерактивная подача (заворачивается в блинчики)
- **highlight_story:** Праздничное блюдо для стола: хрустящая утка, которую гости сами заворачивают в тонкие тёплые блинчики со свежим огурцом, луком-пореем и насыщенным соусом.
- **description_source:** example
- **portion:** `{"weight_g":420,"servings":2,"notes":"ДЕМО: вес и число блинчиков указаны как пример"}`
- **ingredients:**
  - Запечённая утка с хрустящей корочкой | verified=true
  - Тонкие пшеничные блинчики | verified=true | components=пшеничная мука, вода, масло
  - Свежие овощи | verified=true | components=огурец, лук-порей
  - Тёмный соус (salsa de marisco / хойсин) | verified=false | components=ферментированная соя, сахар, чеснок, экстракт морепродуктов
- **paired_with:** `yaho_26`, `yaho_65`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В описании соуса упомянуты морепродукты (salsa de marisco) — обязательно уточнить crustaceans/molluscs/soybeans.
- **facets:** `{"spiciness":0,"richness":"rich","cooking_method":"baked","serving_temp":"hot","flavor_profile":["crispy","sweet","savory","umami"],"kid_friendly":null,"shareable":true}`

### Говядина

#### №43 — Ternera Si-Chuan picante · 9.95 € (`yaho_43`)
- **display_name:** Говядина по-сычуаньски (очень острая)
- **venue_facts:**
  - ДЕМО-пример структуры: самая острая позиция среза (3/3)
- **highlight_story:** Яркий вок с говядиной и овощами в насыщенном огненном соусе — выбор для любителей по-настоящему острого и пряного.
- **description_source:** example
- **portion:** `{"weight_g":320,"servings":1,"notes":"ДЕМО: вес указан как пример"}`
- **ingredients:**
  - Тонко нарезанная говядина | verified=true
  - Овощи вок | verified=false | components=сельдерей, перец, лук, морковь
  - Сычуаньский острый соус | verified=false | components=перец чили, чеснок, соевый соус, сычуаньский перец, ореховое/кунжутное масло
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** celery, gluten, peanuts, soybeans, nuts
- **verified_free:** —
- **allergens_notes:** Готовится в общем воке — риск перекрёстного загрязнения.
- **facets:** `{"spiciness":3,"richness":"rich","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["spicy","savory","umami"],"kid_friendly":false,"shareable":true}`

### Рыба и морепродукты

#### №50 — Tartar de Salmón · 10.50 € (`yaho_50`)
- **display_name:** Тартар из свежего лосося
- **venue_facts:**
  - ДЕМО-пример структуры: сырая рыба (без термической обработки)
- **highlight_story:** Свежий лосось мелкой нарезки с нежной маслянистой текстурой — лёгкая и освежающая холодная закуска или основное блюдо.
- **description_source:** example
- **portion:** `{"weight_g":180,"servings":1,"notes":"ДЕМО: вес 180 г указан как пример"}`
- **ingredients:**
  - Свежий лосось | verified=true
  - Заправка и гарнир тартара | verified=false | components=авокадо, соевый соус, цитрусовый сок, кунжутное масло
- **paired_with:** `yaho_california_tempurizado`, `yaho_22`
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** Заправка может содержать soybeans, sesame и gluten — уточнить у официанта. Сырая рыба: не рекомендуется при ограничениях по сырой рыбе.
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"raw","serving_temp":"cold","flavor_profile":["fresh","delicate","umami"],"dietary_tags":["raw_fish"],"kid_friendly":false,"shareable":false}`

### Рис

#### №65 — Arroz jazmín · 2.50 € (`yaho_65`)
- **display_name:** Белый ароматный жасминовый рис
- **venue_facts:**
  - ДЕМО-пример структуры: нейтральный гарнир к карри и острому
- **highlight_story:** Рассыпчатый белый рис с лёгким цветочным ароматом — отлично смягчает остроту сычуаньских и карри-соусов.
- **description_source:** example
- **portion:** `{"weight_g":200,"servings":1,"notes":"ДЕМО: вес 200 г указан как пример"}`
- **ingredients:**
  - Рис жасмин | verified=true
  - Вода | verified=true
- **paired_with:** `yaho_28`, `yaho_43`, `yaho_33`
- **contains:** —
- **verified_free:** gluten, nuts, peanuts, milk, eggs
- **allergens_notes:** ДЕМО-пример verified_free (в реальном заведении заполняется только после подтверждения кухней, что рис варится без соусов и масла!).
- **facets:** `{"spiciness":0,"richness":"light","cooking_method":"steamed","serving_temp":"hot","flavor_profile":["delicate","fresh"],"dietary_tags":["vegan","vegetarian"],"kid_friendly":true,"shareable":true}`

### Лапша

#### №71 — Fideos de Pad Thai · 8.25 € (`yaho_71`)
- **display_name:** Тайская рисовая лапша Пад Тай с креветками и мясом
- **venue_facts:**
  - ДЕМО-пример структуры: классический тайский стир-фрай
- **highlight_story:** Широкая эластичная рисовая лапша с ярким кисло-сладко-пряным балансом, креветками, мясом, овощами и лёгкой пикантностью.
- **description_source:** example
- **portion:** `{"weight_g":340,"servings":1,"notes":"ДЕМО: вес указан как пример"}`
- **ingredients:**
  - Широкая рисовая лапша | verified=true
  - Креветки и мясо | verified=true
  - Овощи | verified=true
  - Соус Пад Тай | verified=false | components=паста тамаринда, рыбный соус, тростниковый сахар, соевый соус, лайм, перец чили
  - Топпинг из дроблёного арахиса | verified=false
- **paired_with:** `yaho_21`, `yaho_12`
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** Готовится в общем воке — риск перекрёстного загрязнения.
- **facets:** `{"spiciness":1,"richness":"medium","cooking_method":"stir_fry","serving_temp":"hot","flavor_profile":["sweet","sour","savory","nutty"],"kid_friendly":null,"shareable":true}`

### Детское меню

#### №74 — Fingers de pollo con patatas fritas · 6.25 € (`yaho_74`)
- **display_name:** Детские кусочки куриного филе в панировке с картофелем фри
- **venue_facts:**
  - ДЕМО-пример структуры: без острых специй, порция на одного ребёнка
- **highlight_story:** Понятное и спокойное блюдо для детей: нежная куриная грудка в золотистой хрустящей панировке и классический картофель фри.
- **description_source:** example
- **portion:** `{"weight_g":220,"servings":1,"notes":"ДЕМО: вес указан как пример"}`
- **ingredients:**
  - Куриная грудка в панировке | verified=false | components=куриное филе, пшеничные сухари, яйцо, молоко
  - Картофель фри | verified=true | components=картофель, растительное масло, соль
- **paired_with:** `yaho_22`, `yaho_65`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Общий фритюр — уточнить риск перекрёстного загрязнения (ракообразные/орехи).
- **facets:** `{"spiciness":0,"richness":"medium","cooking_method":"fried","serving_temp":"hot","flavor_profile":["crispy","savory"],"kid_friendly":true,"shareable":false}`

### Роллы

#### California tempurizado · 9.95 € (`yaho_california_tempurizado`)
- **display_name:** Горячий ролл «Калифорния» в хрустящем кляре (8 шт.)
- **venue_facts:**
  - ДЕМО-пример структуры: позиция без номера в меню, 8 шт.
- **highlight_story:** Тёплый сытный ролл с хрустящей корочкой темпуры снаружи и мягкой нежной начинкой внутри — отличный мост между суши и горячими блюдами.
- **description_source:** example
- **portion:** `{"pieces":8,"weight_g":240,"notes":"ДЕМО: вес 240 г указан как пример"}`
- **ingredients:**
  - Рис для суши и нори | verified=true | components=рис, рисовый уксус, водоросли нори
  - Начинка «Калифорния» (пример) | verified=false | components=крабовые палочки / сурими, авокадо, огурец, сливочный сыр или майонез
  - Кляр темпура | verified=false | components=пшеничная мука, вода, панировка панко
- **paired_with:** `yaho_22`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** В разделе роллов значки аллергенов на фото не указаны — статус всех аллергенов UNKNOWN (вероятны gluten, fish/crustaceans, eggs/milk).
- **facets:** `{"spiciness":0,"richness":"rich","cooking_method":"fried","serving_temp":"hot","flavor_profile":["crispy","creamy","savory"],"kid_friendly":null,"shareable":true}`
