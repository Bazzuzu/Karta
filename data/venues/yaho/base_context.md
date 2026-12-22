# Yaho Restaurante

> **Основной источник правды для постоянных данных заведения (ADR-0009).**
> Этот файл автоматически компилируется в `base_context.json` командой `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`. Не редактируйте JSON вручную.
> Временные правки (стоп-лист на день, временные цены) хранятся отдельно в `daily_overrides.json`.

## Паспорт заведения
- **id:** `yaho`
- **slug:** `yaho`
- **timezone:** `Europe/Madrid`
- **base_language:** `es`
- **last_updated_at:** `2026-12-22T16:12:00+01:00`
- **story:** Yaho Restaurant Dénia — азиатский фьюжн (китайская, японская, тайская, тайваньская и средиземноморская кухни). По описанию заведения, команда опирается на более чем 20-летний опыт работы в своих ресторанах. По публичным отзывам гостей (Google / TripAdvisor / агрегаторы), особенно хвалят светлый современный интерьер, соотношение цены и качества, щедрые порции, внимательный сервис (в праздники и часы пик бывает оживлённо), а среди блюд чаще всего отмечают утку по-пекински, хрустящие роллы (весенние и с уткой), гёдза/димсамы, курицу с миндалём и лимоном, California tempurizado, роллы с опалённым лососем и выгодные сеты на 2 и 4 персоны. Тестовый MVP: цифровая редакция меню и более высокие цены; общие описания блюд — как пример, аллергены (verified_free) ждут подтверждения владельцем.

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

### Menú del día (`yaho_menu_del_dia`) · 13.00 €
- **days:** mon, wed, thu, fri, sat, sun
- **time_slots:** 12:00–16:00 (Обед (13.00 € в будни)); 19:00–23:30 (Ужин (+2 €))
- **excluded_holidays:** —
- **notes:** Выходной — вторник. На ужин, в выходные (сб–вс) и праздничные дни доплата +2 € (Noches, festivos y fin de semana +2€). Уточните у официанта актуальную доступность.
- **includes_extras:**
  - 1 напиток
  - Десерт или кофе
- **included_groups:**
  - **Первое (на выбор)** | pick_count: 1 | item_ids: `yaho_26`, `yaho_25`
    - Ensalada
    - Sopa agripicante
  - **Второе (на выбор)** | pick_count: 1 | item_ids: `yaho_2`, `yaho_7`, `yaho_11`
    - 1. Pincho Mongolia
    - 2. Rollito primavera
    - 3. Queso frito
  - **Третье — основное (на выбор)** | pick_count: 1 | item_ids: `yaho_30`, `yaho_31`, `yaho_44b`, `yaho_54`, `yaho_44`, `yaho_35`, `yaho_38`
    - 1. Pollo al curry (острое)
    - 2. Pollo almendrado con limón
    - 3. Pollo Taiwan (острое)
    - 4. Salmón a la plancha con salsa teriyaki (в EN-листе отсутствует)
    - 5. Estofado de ternera tailandesa (острое)
    - 6. Verdura en tempura
    - 7. Solomillo de atún (в EN-листе: Tuna with teriyaki sauce)
    - 8. Ternera con bambú y seta
    - 9. Costilla BBQ (в EN-листе отсутствует)
    - 10. Pato naranja
    - 11. Cerdo picante koreano (острое)
    - 12. Entrecot a la plancha (+2 €)
    - 13. Gambas Gon-Bao (+2 €, острое)
    - 14. Uramaki y maki 12 piezas (+5 €)
    - 15. California tempurizado y nigiri 12 piezas (+5 €)
  - **Четвёртое — гарнир (на выбор)** | pick_count: 1 | item_ids: `yaho_otros_patatas_fritas`
    - Arroz
    - Tallarines
    - Patatas

### Menú A (на 2 персоны) (`yaho_menu_a_2`) · 41.95 €
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** Ограничения по дням и часам не указаны на фото.
- **includes_extras:**
  - 1 напиток на человека (Soft drink, caña, Mahou, Heineken, tinto de verano, бокал вина или вода 50 cl)
  - Десерт или кофе
- **included_groups:**
  - **Состав сета** | item_ids: `yaho_26`, `yaho_3`, `yaho_california_tempurizado`, `yaho_39`, `yaho_62`
    - "Yaho" Salad
    - Prawn croquettes Thai style (на фото опечатка 'skyle')
    - Sushi California Tempurizado
    - Prawns with red curry sauce
    - Sirloin with teriyaki sauce
    - "Yaho" rice

### Menú B (на 2 персоны) (`yaho_menu_b_2`) · 41.95 €
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** Ограничения по дням и часам не указаны на фото.
- **includes_extras:**
  - 1 напиток на человека (Soft drink, caña, Mahou, Heineken, tinto de verano, бокал вина или вода 50 cl)
  - Десерт или кофе
- **included_groups:**
  - **Состав сета** | item_ids: `yaho_26`, `yaho_33`, `yaho_62`
    - "Yaho" salad
    - 1/2 Futomaki
    - Philippine roll
    - 1/2 Peking Duck
    - Beef with asparagus
    - Yaho rice

### Menú A (на 4 персоны) (`yaho_menu_a_4`) · 83.95 €
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** Ограничения по дням и часам не указаны на фото.
- **includes_extras:**
  - 1 напиток на человека (Soft drink, caña, Mahou, Heineken, tinto de verano, бокал вина или вода 50 cl)
  - Десерт или кофе
- **included_groups:**
  - **Состав сета** | item_ids: `yaho_26`, `yaho_8`, `yaho_18`, `yaho_13`, `yaho_56`, `yaho_67`, `yaho_62`
    - "Yaho" Salad
    - Duck roll
    - Sushi California with maki
    - Shrimp and vegetable tempura
    - Dim-sum mixto
    - Shrimp with Curry Sauce
    - Beef with black pepper (на фото опечатка 'peppr')
    - Noodles Yaho or Yaho Rice

### Menú B (на 4 персоны) (`yaho_menu_b_4`) · 83.95 €
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** Ограничения по дням и часам не указаны на фото.
- **includes_extras:**
  - 1 напиток на человека (Soft drink, caña, Mahou, Heineken, tinto de verano, бокал вина или вода 50 cl)
  - Десерт или кофе
- **included_groups:**
  - **Состав сета** | item_ids: `yaho_26`, `yaho_2`, `yaho_18`, `yaho_12`, `yaho_33`, `yaho_42`, `yaho_67`, `yaho_62`
    - "Yaho" Salad
    - Mongolian Skewer
    - Vegetable and Shrimp Tempura
    - Grilled pie (Gyoza)
    - Peking Duck
    - Shrimp Gon-bao
    - Beef Tie-Ban
    - Noodles Yaho or Rice Yaho

## Меню

### Закуски

#### №1 — Takoyaki (6ud.) · 7.95 € (`yaho_1`)
- **display_name:** Такояки — горячие шарики с осьминогом (6 шт.)
- **venue_facts:**
  - 6 шт. в порции
- **highlight_story:** Классическая японская уличная закуска: мягкие горячие шарики из теста (обычно с кусочками осьминога внутри), с нежной сердцевиной и насыщенным соусом.
- **paired_with:** `yaho_22`, `yaho_27`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Перечень аллергенов перенесён со значков меню; уточнить наличие осьминога (molluscs), так как в печатном буклете указано 'bolas de pulpo'.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №2 — Pincho de Mongolia (cerdo) (2 ud.) · 4.95 € (`yaho_2`)
- **display_name:** Шашлычки по-монгольски из свинины (2 шт.)
- **venue_facts:**
  - Свинина
  - 2 шт. в порции
- **highlight_story:** Небольшие свиные шашлычки с пряным сладковато-солёным маринадом — удобно взять на стол как первую горячую закуску.
- **paired_with:** —
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №3 — Croquetas de gambas (4ud.) · 8.95 € (`yaho_3`)
- **display_name:** Крокеты с креветками (4 шт.)
- **venue_facts:**
  - Крокеты с креветками
  - 4 шт. в порции
- **highlight_story:** Хрустящая корочка и кремовая начинка с креветками — одно из часто заказываемых блюд в отзывах и доставке, удобный вариант на компанию.
- **paired_with:** —
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №5 — Rollito Vietnamita (2 ud.) · 4.95 € (`yaho_5`)
- **display_name:** Вьетнамские роллы в рисовой бумаге (2 шт.)
- **venue_facts:**
  - 2 шт. в порции
  - Бамбук, мясо и рисовая лапша в рисовом блинчике
- **highlight_story:** Лёгкий ролл в тонкой рисовой обёртке — обычно подаётся менее жирным, чем классический спринг-ролл.
- **paired_with:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №6 — Rollito Filipino (8 ud.) · 5.95 € (`yaho_6`)
- **display_name:** Филиппинские хрустящие рулетики со свининой (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Свинина, морковь и перец, подаётся с кисло-острым соусом
  - В меню отмечено: немного острое (poco picante)
- **highlight_story:** Хрустящие рулетики с мясной начинкой и пикантным кисло-острым соусом — хорошо делить на двоих-троих.
- **paired_with:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":true}`

#### №7 — Rollito primavera · 1.95 € (`yaho_7`)
- **display_name:** Спринг-ролл с овощами
- **venue_facts:** —
- **highlight_story:** Традиционный тонкий спринг-ролл с овощной начинкой — универсальное начало ужина.
- **paired_with:** `yaho_25`, `yaho_61`
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №8 — Rollito de pato (8ud.) · 5.95 € (`yaho_8`)
- **display_name:** Хрустящие рулетики с уткой и кунжутом (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Мясо утки с кунжутом, подаётся с соусом из морепродуктов (salsa de marisco)
- **highlight_story:** Ароматная утка в хрустящем рулетике с кунжутом и пикантным соусом — по отзывам гостей, одна из самых удачных хрустящих закусок на компанию.
- **paired_with:** —
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В описании указан кунжут (sésamo) и соус из морепродуктов (marisco), но соответствующие значки на меню отсутствуют — уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### №10 — Gambas fritas · 8.25 € (`yaho_10`)
- **display_name:** Жареные креветки в панировке
- **venue_facts:** —
- **highlight_story:** Целые креветки в хрустящей панировке — хорошо заходят как закуска под напитки или на общий стол.
- **paired_with:** —
- **contains:** gluten, crustaceans, sulphites, eggs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №11 — Queso frito · 5.95 € (`yaho_11`)
- **display_name:** Жареный сыр в панировке
- **venue_facts:** —
- **highlight_story:** Сытный хрустящий сыр в панировке — часто нравится детям и тем, кто предпочитает мягкие вкусы без остроты.
- **paired_with:** —
- **contains:** gluten, crustaceans, milk
- **verified_free:** —
- **allergens_notes:** Внимание: на фото меню у жареного сыра указан значок ракообразных (crustaceans) — вероятно перекрёстное загрязнение во фритюре или опечатка; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №12 — Goyza de cerdo (4 ud.) · 5.50 € (`yaho_12`)
- **display_name:** Японские пельмени гёдза со свининой (4 шт.)
- **venue_facts:**
  - 4 шт. в порции
  - Начинка: свинина (в меню опечатка 'Goyza' вместо 'Gyoza')
- **highlight_story:** Японские пельмени гёдза с поджаренным хрустящим донышком и сочной свиной начинкой.
- **paired_with:** `yaho_22`, `yaho_68`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №13 — Dim-Sum mixto (4 ud.) · 5.50 € (`yaho_13`)
- **display_name:** Димсам ассорти на пару — свинина и овощи (4 шт.)
- **venue_facts:**
  - 4 шт. в порции
  - Пельмени и шаомай на пару со свининой и овощами
- **highlight_story:** Паровое ассорти кантонских димсамов (гёдза и шаомай) — мягкий, нежирный вариант для разогрева аппетита.
- **paired_with:** —
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №14 — Brochetas de pollo Satay (2 ud.) · 5.95 € (`yaho_14`)
- **display_name:** Куриные шашлычки сатай в арахисовом соусе (2 шт.)
- **venue_facts:**
  - 2 шт. в порции
  - Куриные шашлычки сатай с арахисовым соусом
- **highlight_story:** Куриные шашлычки в стиле Юго-Восточной Азии с густым ореховым соусом сатай — сливочный, слегка сладковатый вкус.
- **paired_with:** —
- **contains:** soybeans, peanuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №18 — Gambas y verduras en tempura · 7.95 € (`yaho_18`)
- **display_name:** Креветки и овощи в лёгкой темпуре
- **venue_facts:**
  - Креветки и овощи в темпуре
- **highlight_story:** Лёгкий воздушный японский кляр вокруг креветок и овощей — хрустяще, но не тяжело.
- **paired_with:** `yaho_21`, `yaho_62`
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №19 — Bocadito de pollo · 5.75 € (`yaho_19`)
- **display_name:** Куриные наггетсы
- **venue_facts:**
  - В англ. подписи: Chicken nuggets
- **highlight_story:** Знакомые куриные наггетсы — беспроигрышный перекус для детей или неприхотливых гостей.
- **paired_with:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №20 — Gambas al ajillo · 10.50 € (`yaho_20`)
- **display_name:** Креветки с чесноком (al ajillo)
- **venue_facts:**
  - Креветки с чесноком
- **highlight_story:** Классическая испанская закуска с креветками в чесночном масле — хорошо сочетать с рисом или хлебом.
- **paired_with:** —
- **contains:** crustaceans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Супы

#### №21 — Sopa de TOM YUM (marisco) · 5.50 € (`yaho_21`)
- **display_name:** Тайский суп Том Ям с креветками и ананасом
- **venue_facts:**
  - Горячий тайский кисло-острый суп с креветками и ананасом
- **highlight_story:** Знаменитый тайский суп: яркий баланс кислинки, аромата лайма/лемонграсса и заметной остроты.
- **paired_with:** `yaho_65`, `yaho_18`
- **contains:** crustaceans, sulphites
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":2,"kid_friendly":null,"shareable":null}`

#### №22 — Sopa Miso (verdura) · 4.75 € (`yaho_22`)
- **display_name:** Японский мисо-суп с тофу и овощами
- **venue_facts:**
  - Японский суп с тофу и овощами
- **highlight_story:** Лёгкий японский бульон на ферментированной соевой пасте мисо с нежным тофу — тёплый и неострый старт.
- **paired_with:** `yaho_12`, `yaho_sushi_variado_half`
- **contains:** soybeans, sulphites
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 3.95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №23 — Sopa WON TON (cerdo) · 5.25 € (`yaho_23`)
- **display_name:** Суп с пельменями вонтон (свинина)
- **venue_facts:**
  - Вонтоны со свининой и овощами
- **highlight_story:** Прозрачный ароматный бульон с тонкими китайскими пельменями вонтон — сытный и мягкий по вкусу.
- **paired_with:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №24 — Sopa de coco · 5.50 € (`yaho_24`)
- **display_name:** Кокосовый суп с креветкой, имбирём и базиликом
- **venue_facts:**
  - Имбирь, креветка, базилик и соус том ям
- **highlight_story:** Бархатный суп на кокосовой основе с имбирём и травами — мягче классического том яма за счёт кремовой текстуры.
- **paired_with:** —
- **contains:** crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №25 — Sopa agripicante · 4.75 € (`yaho_25`)
- **display_name:** Кисло-острый суп с овощами и яйцом
- **venue_facts:**
  - С овощами и яйцом
- **highlight_story:** Густой китайский суп с узнаваемым кисло-острым профилем и шёлковыми нитями яйца.
- **paired_with:** —
- **contains:** soybeans, eggs
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 3.95 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

### Салаты

#### №26 — Ensalada Yaho · 6.50 € (`yaho_26`)
- **display_name:** Фирменный салат «Yaho» (бекон, сыр, ананас, орехи)
- **venue_facts:**
  - Бекон, морковь, ананас, сыр, помидор, орехи и жареный лук; слегка острый, с фирменным соусом
- **highlight_story:** Фирменный контрастный салат: сочетание солёного, сладкого (ананас) и хрустящих текстур (орехи, жареный лук).
- **paired_with:** `yaho_62`, `yaho_33`
- **contains:** eggs, peanuts, milk, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №27 — Ensalada de Wakame · 6.50 € (`yaho_27`)
- **display_name:** Салат Вакамэ из морских водорослей
- **venue_facts:** —
- **highlight_story:** Освежающий японский салат из морских водорослей вакамэ с упругой текстурой и лёгкой кунжутной нотой.
- **paired_with:** `yaho_sashimi_mix`, `yaho_nigiri_salmon`
- **contains:** sesame, fish
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 5.50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Курица

#### №28 — Pollo con salsa de curry verde · 8.95 € (`yaho_28`)
- **display_name:** Курица в соусе зелёного карри
- **venue_facts:**
  - Курица в соусе зелёного карри
- **highlight_story:** Ароматный тайский зелёный карри: обычно сливочно-пряный, с лёгкой травяной остротой — отлично сочетается с белым рисом.
- **paired_with:** `yaho_65`, `yaho_63`
- **contains:** gluten, milk, sulphites
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 7.25 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №29 — Pollo con anacardos · 8.95 € (`yaho_29`)
- **display_name:** Курица с орехами кешью
- **venue_facts:**
  - Курица с кешью
- **highlight_story:** Мягкое обжаренное куриное филе с хрустящими орехами кешью — сбалансированное блюдо без лишней остроты.
- **paired_with:** `yaho_61`, `yaho_65`
- **contains:** soybeans, gluten, milk, nuts
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 7.25 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №30 — Pollo almendrado con limón · 8.95 € (`yaho_30`)
- **display_name:** Курица в миндальной панировке с лимонным соусом
- **venue_facts:**
  - Курица в панировке с миндалём, ломтиками лимона и лимонным соусом
- **highlight_story:** Хрустящая курица в панировке с ореховой ноткой миндаля и ярким кисло-сладким лимонным соусом — стабильно популярный выбор среди гостей.
- **paired_with:** `yaho_61`, `yaho_65`
- **contains:** gluten, nuts
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 7.25 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №31 — Pollo Taiwan · 8.95 € (`yaho_31`)
- **display_name:** Курица по-тайваньски с грибами и пореем
- **venue_facts:**
  - Курица с луком-пореем и шампиньонами, немного острая
- **highlight_story:** Пикантное горячее с грибами и луком-пореем — лёгкий дымный аромат вока и умеренная острота.
- **paired_with:** —
- **contains:** gluten, peanuts, soybeans
- **verified_free:** —
- **allergens_notes:** Уточнить третий значок аллергена (на фото похож на peanuts/egg/soy).25 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №32 — Pollo Gon-Bao · 8.95 € (`yaho_32`)
- **display_name:** Острая курица Гунбао с овощами
- **venue_facts:**
  - Обжарена с овощами, острая (picante)
- **highlight_story:** Классика сычуаньско-китайской кухни «гунбао»: яркий, сочный и заметно острый стир-фрай с овощами.
- **paired_with:** `yaho_65`, `yaho_67`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото меню отсутствуют — статус всех аллергенов unknown; уточнить у официанта (традиционно может содержать арахис/сою).
- **facets:** `{"spiciness":2,"kid_friendly":null,"shareable":null}`

#### №32a — Fingers de pollo con mango · 8.95 € (`yaho_32a`)
- **display_name:** Куриные стрипсы с соусом манго
- **venue_facts:**
  - Куриные стрипсы с манго
- **highlight_story:** Хрустящие куриные стрипсы со сладким фруктовым акцентом манго — мягкий, дружелюбный вкус.
- **paired_with:** —
- **contains:** gluten, soybeans, milk
- **verified_free:** —
- **allergens_notes:** В печатном буклете (старая цена) указано 7.25 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №36 — Pollo con almendras · 8.95 € (`yaho_36`)
- **display_name:** Курица с миндалём
- **venue_facts:**
  - Курица с миндалём
- **highlight_story:** Классическое китайское блюдо: нежная курица в лёгком соусе с хрустящим миндалём.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото отсутствуют; в названии указан миндаль (nuts) — обязательно уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Утка

#### №33 — Pato a la Pekinesa · 15.95 € (`yaho_33`)
- **display_name:** Утка по-пекински с блинчиками и соусом
- **venue_facts:**
  - Утка с блинчиками, луком-пореем, огурцом и соусом из морепродуктов (salsa de marisco)
- **highlight_story:** Фирменное праздничное блюдо и один из главных хитов по отзывам гостей: хрустящая утка, которую заворачивают в тонкие блинчики с огурцом, луком и соусом.
- **paired_with:** `yaho_otros_tortas_finas`, `yaho_62`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** В описании указана 'salsa de marisco', но значков crustaceans/molluscs на фото нет — уточнить у официанта. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №34 — Pato con salsa de curry roja · 13.25 € (`yaho_34`)
- **display_name:** Запечённая утка в соусе красного карри
- **venue_facts:**
  - Запечённая утка в соусе красного карри
- **highlight_story:** Насыщенное сочетание сочной утки и густого пряного соуса красного карри — идеально с рисом жасмин.
- **paired_with:** `yaho_65`, `yaho_63`
- **contains:** gluten, sulphites, milk
- **verified_free:** —
- **allergens_notes:** 50 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №35 — Pato a la naranja · 13.25 € (`yaho_35`)
- **display_name:** Запечённая утка в апельсиновом соусе
- **venue_facts:**
  - Запечённая утка в апельсиновом соусе
- **highlight_story:** Утка с яркой цитрусовой кислинкой и сладким глянцевым соусом — классика европейско-китайской кухни.
- **paired_with:** `yaho_61`, `yaho_65`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №35a — Pato con albahaca · 13.25 € (`yaho_35a`)
- **display_name:** Утка в воке с базиликом и овощами
- **venue_facts:**
  - Обжарена с базиликом и овощами
- **highlight_story:** Ароматная утка, быстро обжаренная на воке со свежим базиликом — пряно и выразительно.
- **paired_with:** —
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** 50 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

### Свинина и говядина

#### №37 — Cerdo agridulce · 8.95 € (`yaho_37`)
- **display_name:** Свинина в кисло-сладком соусе
- **venue_facts:**
  - Свинина в кисло-сладком соусе
- **highlight_story:** Узнаваемая классика: хрустящие кусочки свинины в ярком кисло-сладком соусе — часто выбирают на первый визит.
- **paired_with:** `yaho_61`, `yaho_69`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** 25 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №38 — Cerdo picante Coreano · 8.95 € (`yaho_38`)
- **display_name:** Острая свинина по-корейски
- **venue_facts:**
  - Острая свинина по-корейски
- **highlight_story:** Выразительная свинина по-корейски с острой пряной глазурью — подойдёт любителям ярких вкусов.
- **paired_with:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** Значок перца не проставлен, но слово 'picante' есть в названии — степень остроты unknown.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №39 — Solomillo con salsa teriyaki · 13.95 € (`yaho_39`)
- **display_name:** Говяжья вырезка в соусе терияки
- **venue_facts:**
  - Вырезка с соусом терияки
- **highlight_story:** Нежная вырезка с глянцевым сладковато-солёным соусом терияки — без остроты, насыщенный вкус умами.
- **paired_with:** `yaho_66`, `yaho_68`
- **contains:** gluten, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №40 — Entrecot · 19.00 € (`yaho_40`)
- **display_name:** Стейк антрекот
- **venue_facts:** —
- **highlight_story:** Классический стейк антрекот для тех, кто хочет привычную европейскую подачу.
- **paired_with:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** 00 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №41 — Entrecot de Angus · 27.00 € (`yaho_41`)
- **display_name:** Стейк антрекот из говядины Angus
- **venue_facts:** —
- **highlight_story:** Более мраморная и сочная версия стейка (говядина Angus) — для любителей мяса.
- **paired_with:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №42 — Ternera Tie-Bang · 9.95 € (`yaho_42`)
- **display_name:** Говядина Tie-Bang в сливочном масле с луком
- **venue_facts:**
  - Говядина, сливочное масло, лук и зелёный лук
- **highlight_story:** Подача в стиле Tie-Bang (обычно на горячей шипящей тарелке): сочная говядина со сливочной ноткой масла и лука.
- **paired_with:** `yaho_65`, `yaho_61`
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №43 — Ternera Si-Chuan picante · 9.95 € (`yaho_43`)
- **display_name:** Говядина по-сычуаньски (очень острая)
- **venue_facts:**
  - Говядина с овощами и острым сычуаньским соусом — в меню помечено 'bastante picante' (довольно остро)
- **highlight_story:** Самое острое мясное блюдо меню в сычуаньском стиле — для тех, кто любит по-настоящему пикантную кухню.
- **paired_with:** `yaho_65`, `yaho_63`
- **contains:** celery, gluten, peanuts, soybeans, nuts
- **verified_free:** —
- **allergens_notes:** В англ. подписи написано 'Beef with black pepper (Shi Chuan)'. 95 €.
- **facets:** `{"spiciness":3,"kid_friendly":null,"shareable":null}`

#### №44 — Ternera con bambú y setas · 9.50 € (`yaho_44`)
- **display_name:** Говядина с бамбуком и грибами
- **venue_facts:**
  - Говядина с бамбуком и грибами
- **highlight_story:** Классический китайский вок: мягкая говядина в тёмном соусе с хрустящим бамбуком и грибами.
- **paired_with:** `yaho_61`, `yaho_67`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №44b — Estofado de ternera thailandesa · 9.50 € (`yaho_44b`)
- **display_name:** Тушёная говядина в тайском соусе
- **venue_facts:**
  - Тушёная говядина в тайском соусе
- **highlight_story:** Медленно тушённая мягкая говядина с пряным тайским акцентом и лёгкой остринкой.
- **paired_with:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** 95 €.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №45 — Entrecot Wagyu · 41.00 € (`yaho_45`)
- **display_name:** Стейк антрекот Wagyu
- **venue_facts:** —
- **highlight_story:** Премиальный стейк Wagyu — высокая мраморность, тающая текстура, заказывают как главное событие ужина.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото отсутствуют. 00 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Рыба и морепродукты

#### №48 — Calamar Tie-Bang · 11.50 € (`yaho_48`)
- **display_name:** Кальмар на горячей тарелке Tie-Bang
- **venue_facts:** —
- **highlight_story:** Кальмар в стиле Tie-Bang (традиционно подаётся на горячей сковороде) — насыщенный аромат и нежная текстура.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото отсутствуют — блюдо из кальмара (вероятно molluscs), обязательно уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №49 — Salmón a la plancha con salsa teriyaki y sésamo · 13.95 € (`yaho_49`)
- **display_name:** Лосось на гриле с терияки и кунжутом
- **venue_facts:**
  - На фото меню строка №49 продублирована дважды с одинаковыми названием и ценой
- **highlight_story:** Сочный лосось на гриле в сладковатой глазури терияки с обжаренным кунжутом.
- **paired_with:** —
- **contains:** fish, sesame
- **verified_free:** —
- **allergens_notes:** В названии указан соус терияки, но значки gluten/soybeans не проставлены — уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №50 — Tartar de Salmón · 10.50 € (`yaho_50`)
- **display_name:** Тартар из свежего лосося
- **venue_facts:**
  - Также представлен в разделе Sushi по цене 10.50 €
- **highlight_story:** Свежая мелко нарезанная рыба без термической обработки — лёгкое и чистое начало или основное блюдо.
- **paired_with:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №51 — Tartar de Atún · 11.50 € (`yaho_51`)
- **display_name:** Тартар из свежего тунца
- **venue_facts:**
  - Также представлен в разделе Sushi по цене 11.50 €
- **highlight_story:** Свежий тунец тартар — нежная плотная текстура и лёгкий морской вкус.
- **paired_with:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №52 — Tataki de atún a la plancha · 16.00 € (`yaho_52`)
- **display_name:** Татаки из тунца на гриле
- **venue_facts:** —
- **highlight_story:** Слегка обожжённый снаружи и сырой внутри тунец — контраст хрустящей пряной корочки и нежной середины.
- **paired_with:** —
- **contains:** gluten, fish, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №53 — Ventresca de atún · 19.95 € (`yaho_53`)
- **display_name:** Нежное брюшко тунца (вентреска)
- **venue_facts:** —
- **highlight_story:** Брюшко тунца (вентреска) — самая нежная, богатая вкусом часть рыбы.
- **paired_with:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №54 — Solomillo de atún teriyaki · 13.25 € (`yaho_54`)
- **display_name:** Филе тунца в соусе терияки
- **venue_facts:** —
- **highlight_story:** Филе тунца в соусе терияки — мягкий баланс умами и лёгкой сладости.
- **paired_with:** —
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №55 — Rodaballo a la plancha · 16.00 € (`yaho_55`)
- **display_name:** Тюрбо (белая рыба) на гриле
- **venue_facts:**
  - Тюрбо на гриле
- **highlight_story:** Белая рыба тюрбо (родaбальо) на гриле — деликатный средиземноморский вкус в азиатской подаче.
- **paired_with:** —
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №56 — Gambas con salsa de curry · 11.50 € (`yaho_56`)
- **display_name:** Креветки в жёлтом соусе карри
- **venue_facts:**
  - В англ. подписи: Prawns with yellow curry sauce
- **highlight_story:** Креветки в мягком пряном жёлтом соусе карри — хорошо сочетаются с белым рисом.
- **paired_with:** `yaho_65`, `yaho_63`
- **contains:** gluten, crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №57 — Gamba King Bao · 11.50 € (`yaho_57`)
- **display_name:** Креветки King Bao с овощами (средняя острота)
- **venue_facts:**
  - Креветки с овощами, средней остроты (medio picante)
- **highlight_story:** Динамичный вок с креветками и овощами средней остроты.
- **paired_with:** —
- **contains:** crustaceans, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":2,"kid_friendly":null,"shareable":null}`

#### №58 — Ku-Ba de gambas · 11.50 € (`yaho_58`)
- **display_name:** Креветки Ku-Ba с хрустящим рисом
- **venue_facts:**
  - Хрустящий рис, овощи, креветки и соус из морепродуктов
- **highlight_story:** Эффектная подача Ku-Ba: хрустящий воздушный рис, который обычно заливают горячим соусом с креветками и овощами.
- **paired_with:** —
- **contains:** crustaceans, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №59 — Vieira con salsa de curry roja · 19.95 € (`yaho_59`)
- **display_name:** Морской гребешок в красном карри
- **venue_facts:**
  - Морской гребешок в соусе красного карри (в меню под позицией опечатка в англ. подписи: 'Coconut milk soup')
- **highlight_story:** Деликатесный морской гребешок в насыщенном слегка остром красном карри.
- **paired_with:** `yaho_65`
- **contains:** milk, mustard, sulphites, molluscs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

### Рис

#### №61 — Arroz frito · 5.25 € (`yaho_61`)
- **display_name:** Жареный рис «три деликатеса» с беконом и яйцом
- **venue_facts:**
  - Рис tres delicias с беконом, овощами, луком-пореем, яйцом и морковью
- **highlight_story:** Классический жареный рис tres delicias — мягкий нейтральный гарнир, который подходит почти к любому мясу.
- **paired_with:** —
- **contains:** eggs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №62 — Arroz "Yaho" · 6.95 € (`yaho_62`)
- **display_name:** Фирменный рис «Yaho» (курица, креветки, соя)
- **venue_facts:**
  - Рис, овощи, креветки, курица, обжаренные с соевым соусом
- **highlight_story:** Фирменный сытный жареный рис Yaho с креветками, курицей и соевым соусом — можно брать и как самостоятельное блюдо.
- **paired_with:** —
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №63 — Arroz con piña · 6.95 € (`yaho_63`)
- **display_name:** Жареный рис с ананасом
- **venue_facts:**
  - Рис с ананасом
- **highlight_story:** Ароматный рис с лёгкой тропической сладостью ананаса — хорошо уравновешивает острые соусы.
- **paired_with:** —
- **contains:** crustaceans, eggs, fish, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №64 — Arroz koreano · 7.25 € (`yaho_64`)
- **display_name:** Рис по-корейски с глазуньей и острым соусом
- **venue_facts:**
  - Белый рис с жареным яйцом сверху и острым свиным соусом
- **highlight_story:** Плотный вариант по-корейски: белый рис под пикантным мясным соусом и глазуньей.
- **paired_with:** —
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №65 — Arroz jazmín · 2.50 € (`yaho_65`)
- **display_name:** Белый жасминовый рис
- **venue_facts:**
  - Белый жасминовый рис
- **highlight_story:** Ароматный рассыпчатый белый рис — лучший нейтральный гарнир к карри, утке и острым блюдам.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов отсутствуют; статус всех аллергенов unknown.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №66 — Arroz japonés · 7.95 € (`yaho_66`)
- **display_name:** Японский жареный рис с говядиной и креветками
- **venue_facts:**
  - Жареный рис с перцем, говядиной и рублеными креветками в соусе терияки
- **highlight_story:** Сытный рис в японском стиле с говядиной, креветками и сладковатым терияки.
- **paired_with:** —
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Лапша

#### №67 — Tallarines "Yaho" · 6.95 € (`yaho_67`)
- **display_name:** Фирменная лапша «Yaho» (мясо, креветки, овощи)
- **venue_facts:**
  - Лапша с яйцом, овощами, мясом, креветками и небольшим количеством соевого соуса
- **highlight_story:** Фирменная обжаренная лапша Yaho с мясом, креветками и овощами — универсальный хит на компанию.
- **paired_with:** —
- **contains:** gluten, crustaceans, eggs, soybeans, milk, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №68 — Tallarines Udon · 7.25 € (`yaho_68`)
- **display_name:** Толстая японская лапша удон с мясом и креветками
- **venue_facts:**
  - Японская лапша удон с овощами, мясом и креветками
- **highlight_story:** Толстая упругая японская пшеничная лапша удон — мягкая, сытная текстура в соусе.
- **paired_with:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №69 — Tallarines finos · 6.95 € (`yaho_69`)
- **display_name:** Тонкая обжаренная лапша
- **venue_facts:**
  - Тонкая лапша
- **highlight_story:** Лёгкая тонкая обжаренная лапша — хороший базовый гарнир на общий стол.
- **paired_with:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №70 — Fideos de arroz · 7.25 € (`yaho_70`)
- **display_name:** Тонкая рисовая лапша
- **venue_facts:**
  - Тонкая рисовая лапша (фирменная)
- **highlight_story:** Тонкая рисовая лапша без тяжести пшеничной муки (но уточняйте состав соусов при аллергии).
- **paired_with:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### №71 — Fideos de Pad Thai · 8.25 € (`yaho_71`)
- **display_name:** Лапша Пад Тай с креветками, мясом и тайским соусом
- **venue_facts:**
  - Широкая рисовая лапша с креветками, мясом, овощами и тайским соусом
- **highlight_story:** Знаменитое тайское блюдо: широкая рисовая лапша в кисло-сладко-пряном соусе с лёгкой остротой.
- **paired_with:** —
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

#### №72 — Fideos de arroz de Singapur · 7.95 € (`yaho_72`)
- **display_name:** Рисовая лапша «Сингапур» в остром карри
- **venue_facts:**
  - Тонкая рисовая лапша в остром соусе карри с овощами, креветками и мясом
- **highlight_story:** Тонкая рисовая лапша в ароматном пряном карри (стиль Сингапур) — ярко и пикантно.
- **paired_with:** —
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":null}`

### Детское меню

#### №73 — Combinado · 6.25 € (`yaho_73`)
- **display_name:** Детское комбо: яйцо, куриная грудка, сосиска, картофель
- **venue_facts:**
  - Яйцо с куриной грудкой, сосиской и картофелем
- **highlight_story:** Знакомая детям тарелка без острых специй: яйцо, куриная грудка, сосиска и картофель.
- **paired_with:** —
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":true,"shareable":false}`

#### №74 — Fingers de pollo con patatas fritas · 6.25 € (`yaho_74`)
- **display_name:** Детские куриные стрипсы с картофелем фри
- **venue_facts:**
  - Куриные стрипсы с картофелем фри
- **highlight_story:** Классический детский набор: хрустящие куриные стрипсы и картофель фри.
- **paired_with:** —
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":"unknown","kid_friendly":true,"shareable":false}`

### Дополнительно

#### Pan chino frito · 1.95 € (`yaho_otros_pan_chino`)
- **display_name:** Жареный китайский хлеб
- **venue_facts:** —
- **highlight_story:** Тёплый жареный китайский хлеб — мягкий внутри, с хрустящей золотистой корочкой.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** На фото меню значки аллергенов для раздела Otros не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Pan de gamba · 1.95 € (`yaho_otros_pan_gamba`)
- **display_name:** Хрустящие креветочные чипсы
- **venue_facts:** —
- **highlight_story:** Воздушные хрустящие креветочные чипсы — лёгкое дополнение к супам и закускам.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** На фото меню значки аллергенов для раздела Otros не указаны; уточнить у официанта (crustaceans).
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Patatas fritas · 3.00 € (`yaho_otros_patatas_fritas`)
- **display_name:** Картофель фри
- **venue_facts:** —
- **highlight_story:** Классический картофель фри как универсальный гарнир.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** На фото меню значки аллергенов для раздела Otros не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Tortas finas · 1.95 € (`yaho_otros_tortas_finas`)
- **display_name:** Тонкие блинчики (например, к утке)
- **venue_facts:** —
- **highlight_story:** Дополнительная порция тонких блинчиков (например, к утке по-пекински).
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** На фото меню значки аллергенов для раздела Otros не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Суши и сашими

#### 1/2 Variado de sushi · 19.00 € (`yaho_sushi_variado_half`)
- **display_name:** Половина сета ассорти суши
- **venue_facts:**
  - Половина сета суши; количество кусочков на фото не указано
- **highlight_story:** Удобный дегустационный сет на двоих или как дополнение к горячим блюдам.
- **paired_with:** `yaho_27`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** В визуальном разделе суши значки аллергенов не указаны — уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Variado de sushi · 35.00 € (`yaho_sushi_variado`)
- **display_name:** Большой сет ассорти суши
- **venue_facts:**
  - Полный сет суши; количество кусочков на фото не указано
- **highlight_story:** Большой сет суши для компании — позволяет попробовать сразу несколько видов рыбы и роллов.
- **paired_with:** `yaho_27`, `yaho_22`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** В визуальном разделе суши значки аллергенов не указаны — уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Tarta de gamba dulce · 14.95 € (`yaho_sushi_tarta_gamba_dulce`)
- **display_name:** Тартар-башенка со сладкой креветкой
- **venue_facts:** —
- **highlight_story:** Нежный тартар/башенка со сладкой креветкой — лёгкая и эффектная холодная позиция.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото не указаны; уточнить у официанта (crustaceans).
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Sashimi (Salmón, atún, mantequilla) · 19.00 € (`yaho_sashimi_mix`)
- **display_name:** Сашими микс: лосось, тунец, масляная рыба
- **venue_facts:**
  - Лосось, тунец, эсколар/масляная рыба (pez mantequilla)
- **highlight_story:** Тонкие ломтики свежей рыбы без риса — чистый вкус лосося, тунца и масляной рыбы.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов на фото не указаны; уточнить у официанта (fish).
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Uramakis (8 шт.)

#### Aguacate · 11.95 € (`yaho_uramaki_aguacate`)
- **display_name:** Ролл с авокадо (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Ролл наизнанку с мягким кремовым авокадо — нежный, лёгкий вкус.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Salmón · 11.95 € (`yaho_uramaki_salmon`)
- **display_name:** Ролл с лососем (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Классический урамаки с лососем — сбалансированный выбор на любой вкус.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Salmón flameado · 13.95 € (`yaho_uramaki_salmon_flameado`)
- **display_name:** Ролл с опалённым лососем (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Лосось сверху слегка опалён — появляется мягкая дымная нотка; один из самых популярных роллов среди гостей.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Anguila · 17.00 € (`yaho_uramaki_anguila`)
- **display_name:** Ролл с угрём (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Насыщенный ролл с угрём — плотный сладковато-дымный вкус умами.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Atún · 11.95 € (`yaho_uramaki_atun`)
- **display_name:** Ролл с тунцом (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Свежий тунец в классическом ролле наизнанку.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### California · 9.95 € (`yaho_uramaki_california`)
- **display_name:** Ролл Калифорния (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Знаменитый нежный ролл (традиционно крабовые палочки/авокадо/огурец) — мягкий вкус для новичков.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Mango · 11.95 € (`yaho_uramaki_mango`)
- **display_name:** Ролл с манго (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Лёгкий фруктово-сливочный контраст манго — освежает стол.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны. 95 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Uramaki gamba dulce · 14.95 € (`yaho_uramaki_gamba_dulce`)
- **display_name:** Ролл со сладкой креветкой (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Деликатный ролл со сладкой креветкой.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в разделе Uramakis не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Futomaki tempurizado · 9.95 € (`yaho_futomaki_tempurizado`)
- **display_name:** Горячий футомаки в темпуре (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Крупный тёплый ролл в хрустящей темпуре — сытный и текстурный.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### California tempurizado · 9.95 € (`yaho_california_tempurizado`)
- **display_name:** Горячий ролл Калифорния в темпуре (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Хрустящая обжаренная версия популярного ролла California — тёплый и сытный хит, который часто выделяют в отзывах и заказах.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны. 50 €.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Futomaki de anguila con foie · 15.95 € (`yaho_futomaki_anguila_foie`)
- **display_name:** Футомаки с угрём и фуа-гра (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Насыщенная гурмэ-комбинация: угорь и фуа-гра в большом ролле.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Uramaki salmón picante · 13.50 € (`yaho_uramaki_salmon_picante`)
- **display_name:** Острый ролл с лососем (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Острый вариант (в названии 'picante')
- **highlight_story:** Освежающий лосось с пикантной острой ноткой.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; степень остроты unknown.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Rollo de Sakura · 13.95 € (`yaho_rollo_sakura`)
- **display_name:** Фирменный ролл «Сакура» (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
- **highlight_story:** Фирменный ролл с эффектной подачей и соусом сверху.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

### Нигири (2 шт. на фото)

#### Salmón · 4.75 € (`yaho_nigiri_salmon`)
- **display_name:** Нигири с лососем
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Классическое нигири с нежным ломтиком лосося на комочке риса.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Salmón flameado · 5.25 € (`yaho_nigiri_salmon_flameado`)
- **display_name:** Нигири с опалённым лососем
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Опалённый лосось с лёгким ароматом огня.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Atún · 4.75 € (`yaho_nigiri_atun`)
- **display_name:** Нигири с тунцом
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Классика японского бара: чистый вкус свежего тунца.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Mantequilla · 4.75 € (`yaho_nigiri_mantequilla`)
- **display_name:** Нигири с масляной рыбой
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Нежная маслянистая белая рыба с мягким сливочным вкусом.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Anguila · 5.75 € (`yaho_nigiri_anguila`)
- **display_name:** Нигири с угрём
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Карамелизованный угорь с насыщенной сладковатой глазурью.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Wagyu · 5.75 € (`yaho_nigiri_wagyu`)
- **display_name:** Нигири с говядиной Wagyu
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Тонкий ломтик говядины Wagyu на рисе — насыщенный вкус и тающая текстура.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Vieira · 5.75 € (`yaho_nigiri_vieira`)
- **display_name:** Нигири с морским гребешком
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Нежный морской гребешок — сладковатый деликатный вкус.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Toro · 5.75 € (`yaho_nigiri_toro`)
- **display_name:** Нигири с жирным тунцом (торо)
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Самая жирная и нежная часть тунца — тает во рту.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### Ikura · 5.75 € (`yaho_nigiri_ikura`)
- **display_name:** Гункан с красной икрой (икура)
- **venue_facts:**
  - Точное число штук в подписи не указано (на фото 2 шт.)
- **highlight_story:** Гункан с красной икрой — яркий солоноватый акцент.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов не указаны; уточнить у официанта.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

### Temakis (1 шт., из печатного буклета)

#### Salmón · 4.25 € (`yaho_temaki_salmon`)
- **display_name:** Темаки с лососем — конус нори (1 шт.)
- **venue_facts:**
  - 1 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Ручной хрустящий конус нори с рисом и лососем — удобно есть руками сразу после подачи.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":false}`

#### Atún · 4.25 € (`yaho_temaki_atun`)
- **display_name:** Темаки с тунцом — конус нори (1 шт.)
- **venue_facts:**
  - 1 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Хрустящий конус нори со свежим тунцом.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":false}`

#### Anguila con aguacate · 6.95 € (`yaho_temaki_anguila_aguacate`)
- **display_name:** Темаки с угрём и авокадо (1 шт.)
- **venue_facts:**
  - 1 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Сытный конус с тёплым угрём и кремовым авокадо.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":false}`

### Maki fino (8 шт., из печатного буклета)

#### Pepino · 3.75 € (`yaho_maki_pepino`)
- **display_name:** Мини-роллы маки с огурцом (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Мини-роллы с хрустящим огурцом — лёгкая освежающая позиция, часто берут детям.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Atún · 3.75 € (`yaho_maki_atun`)
- **display_name:** Мини-роллы маки с тунцом (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Классические тонкие роллы с тунцом.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Aguacate · 3.75 € (`yaho_maki_aguacate`)
- **display_name:** Мини-роллы маки с авокадо (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Лёгкие мини-роллы со сливочным авокадо.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

#### Salmón · 3.75 € (`yaho_maki_salmon`)
- **display_name:** Мини-роллы маки с лососем (8 шт.)
- **venue_facts:**
  - 8 шт. в порции
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Классические тонкие роллы с лососем.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":true}`

### Gohan / Poke (из печатного буклета)

#### Arroz de anguila · 15.95 € (`yaho_gohan_arroz_anguila`)
- **display_name:** Тёплый рис с угрём (унаги-дон)
- **venue_facts:**
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Японская чаша с тёплым рисом и щедрой порцией глазированного угря.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":null}`

#### POKE DE SALMÓN o ATÚN · 9.95 € (`yaho_gohan_poke_salmon_atun`)
- **display_name:** Поке с лососем или тунцом, манго и авокадо
- **venue_facts:**
  - Рис для суши, манго, авокадо, вакамэ, эдамаме, лосось или тунец и кукуруза
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Свежий гавайско-японский боул на рисе для суши с рыбой, манго, авокадо и вакамэ.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны (в составе есть эдамаме/рыба — уточнить у официанта).
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":false}`

#### POKE VEGETAL · 9.95 € (`yaho_gohan_poke_vegetal`)
- **display_name:** Овощное поке
- **venue_facts:**
  - Цена из печатного буклета (предыдущая редакция меню) — подтвердить актуальную цену
- **highlight_story:** Лёгкий растительный боул на рисе для суши — яркий и освежающий.
- **paired_with:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Значки аллергенов в буклете не указаны.
- **facets:** `{"spiciness":"unknown","kid_friendly":null,"shareable":false}`
