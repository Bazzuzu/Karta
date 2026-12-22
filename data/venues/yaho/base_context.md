# Restaurant in Dénia

> **Single Source of Truth for permanent venue data (ADR-0009, ADR-0014, ADR-0018).**
> Canonical content language is English (`en`) paired with original Spanish menu names (`es`).
> Compiled automatically to `base_context.json` via `node scripts/compile_venue_md.mjs data/venues/yaho/base_context.md`. Do not edit JSON manually.
> Temporary daily overrides live in `daily_overrides.json`.
> `## Internal TODO` and HTML comments `<!-- ... -->` are stripped by the compiler and never emitted to JSON or `llms.txt`.

## Паспорт заведения
- **id:** `yaho`
- **slug:** `yaho`
- **timezone:** `Europe/Madrid`
- **menu_language:** `es`
- **content_language:** `en`
- **menu_coverage:** `full_food_partial_drinks`
- **last_updated_at:** `2026-12-22T23:30:00+01:00`
- **story:** Asian Fusion restaurant in Dénia blending Chinese, Japanese, Thai, Taiwanese, and Mediterranean cuisines. Bright modern interior, generous portions, well-suited for groups and families with kids.

## Расписание
- **Пн (`mon`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **Вт (`tue`):** выходной
- **Ср (`wed`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **Чт (`thu`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **Пт (`fri`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **Сб (`sat`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **Вс (`sun`):** 12:00–16:00 (Lunch); 19:00–23:30 (Dinner)
- **kitchen_last_order_minutes_before_close:** null
- **holiday_notes:** Holiday hours (e.g., Dec 25) may vary; confirm with waiter.

## Логистика
- **address:** Carrer de Manuel Latur Doctor, 7, 03700 Dénia, Alicante
- **phone:** +34 966 43 26 65
- **geo:** `{"lat":38.84028,"lng":0.112722}`
- **price_range:** 10–20 € pp
- **reservations_policy:** Accepted for future visits (ask staff).
- **wheelchair_accessible:** Wheelchair-accessible entrance, seating, and restroom.
- **wifi:** free
- **source_menu_url:** `https://n9.cl/a9gvy`
- **terrace:** да
- **high_chairs:** да
- **card_payment:** да
- **takeaway:** да
- **delivery:** да
- **dogs_allowed:** `terrace_only`
- **parking:** Street & free street parking; free/discounted with ticket validation (validación de ticket); paid lot nearby.
- **notes:** Cards: Visa, Mastercard, Amex, debit, NFC. Non-smoking, bar, TV, table service, kids menu. Catering & contactless delivery. Drinks: wine, beer, spirits, coffee.

## Спецпредложения и комбо

### Menú del día (`yaho_menu_del_dia`) · 13.00 €
- **selection_mode:** `choice_per_group`
- **availability:** `scheduled`
- **days:** mon, wed, thu, fri, sat, sun
- **time_slots:** 12:00–16:00 (Weekday lunch: 13.00 €); 19:00–23:30 (Dinner: +2 € surcharge)
- **excluded_holidays:** —
- **notes:** Closed Tue. Weekday lunch: 13.00 €. Dinner, weekends (Sat–Sun), and holidays: +2 € surcharge; confirm final weekend dinner price with waiter.
- **includes_extras:**
  - 1 drink
  - dessert or coffee
- **included_groups:**
  - **First** | pick_count: 1 | item_ids: `yaho_22`, `yaho_25` | unlinked_options: Salad
    - Miso soup
    - Hot & sour soup
    - Salad
  - **Starter** | pick_count: 1 | item_ids: `yaho_12`, `yaho_13`
    - Pork gyoza
    - Steamed dim sum
  - **Main** | pick_count: 1 | item_ids: `yaho_28`, `yaho_43`, `yaho_71`
    - Green curry chicken
    - Sichuan spicy beef
    - Pad Thai
  - **Side** | pick_count: 1 | item_ids: `yaho_65`
    - Jasmine rice

### Menú A (set for 2) (`yaho_menu_a_2`) · 41.95 €
- **selection_mode:** `fixed_set`
- **availability:** `unverified`
- **days:** —
- **time_slots:** —
- **excluded_holidays:** —
- **notes:** Serving times not specified on menu — confirm with waiter.
- **includes_extras:**
  - 1 drink per person
  - dessert or coffee
- **included_groups:**
  - **Includes** | item_ids: `yaho_26`, `yaho_california_tempurizado`, `yaho_33`, `yaho_65`
    - House salad
    - Hot tempura California roll (8 pcs)
    - Peking duck
    - Jasmine rice

## Меню

### Starters

#### №1 — Takoyaki (6ud.) · 7.95 € (`yaho_1`)
- **display_name:** Hot octopus dough balls (6 pcs)
- **venue_facts:** —
- **highlight_story:** Japanese street-food balls with a soft center, octopus piece inside, and savory sauce on top.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":6}`
- **paired_with:** `yaho_22`, `yaho_california_tempurizado`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Likely molluscs (octopus), fish (dashi), soybeans (sauce).
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №2 — Pincho de Mongolia (cerdo) (2 ud.) · 4.95 € (`yaho_2`)
- **display_name:** Pork skewers, 2 pcs
- **venue_facts:** —
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №3 — Croquetas de gambas (4ud.) · 8.95 € (`yaho_3`)
- **display_name:** Crispy prawn croquettes, 4 pcs
- **venue_facts:** —
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —

#### №5 — Rollito Vietnamita (2 ud.) · 4.95 € (`yaho_5`)
- **display_name:** Rice-paper rolls: bamboo, meat, rice noodles, 2 pcs
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №6 — Rollito Filipino (8 ud.) · 5.95 € (`yaho_6`)
- **display_name:** Crispy rolls: pork, carrot, pepper, sweet-sour-spicy sauce, mildly spicy (poco picante), 8 pcs
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №7 — Rollito primavera · 1.95 € (`yaho_7`)
- **display_name:** Vegetable spring roll
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №8 — Rollito de pato (8ud.) · 5.95 € (`yaho_8`)
- **display_name:** Crispy duck & sesame rolls with seafood sauce (salsa de marisco), 8 pcs
- **venue_facts:** —
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** Description lists sesame and marisco sauce, icons missing.

#### №10 — Gambas fritas · 8.25 € (`yaho_10`)
- **display_name:** Crispy battered prawns
- **venue_facts:** —
- **contains:** gluten, crustaceans, sulphites, eggs
- **verified_free:** —
- **allergens_notes:** —

#### №11 — Queso frito · 5.95 € (`yaho_11`)
- **display_name:** Fried breaded cheese
- **venue_facts:** —
- **contains:** gluten, crustaceans, milk
- **verified_free:** —
- **allergens_notes:** Menu marks crustaceans (likely shared fryer cross-contamination or misprint).

#### №12 — Goyza de cerdo (4 ud.) · 5.50 € (`yaho_12`)
- **display_name:** Pan-fried pork gyoza, 4 pcs
- **venue_facts:** —
- **highlight_story:** Japanese dumplings with a crisp seared base and juicy pork filling.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":4}`
- **paired_with:** `yaho_22`, `yaho_21`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Likely sesame in sauce, gluten/soy in marinade.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №13 — Dim-Sum mixto (4 ud.) · 5.50 € (`yaho_13`)
- **display_name:** Steamed pork & veg dumplings, 4 pcs
- **venue_facts:** —
- **highlight_story:** Soft steamed dumpling assortment — a light starter without frying.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":4}`
- **paired_with:** `yaho_22`, `yaho_28`
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** Likely sesame, soy, gluten in sauces/marinades.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №14 — Brochetas de pollo Satay (2 ud.) · 5.95 € (`yaho_14`)
- **display_name:** Chicken skewers, peanut sauce, 2 pcs
- **venue_facts:** —
- **highlight_story:** Juicy chicken skewers in a rich, mildly sweet peanut sauce.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":2}`
- **paired_with:** `yaho_65`, `yaho_21`
- **contains:** soybeans, peanuts
- **verified_free:** —
- **allergens_notes:** Likely gluten in soy marinade, tree nuts cross-contamination.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №18 — Gambas y verduras en tempura · 7.95 € (`yaho_18`)
- **display_name:** Prawns & veg in tempura
- **venue_facts:** —
- **contains:** gluten, crustaceans
- **verified_free:** —
- **allergens_notes:** —

#### №19 — Bocadito de pollo · 5.75 € (`yaho_19`)
- **display_name:** Chicken nuggets
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №20 — Gambas al ajillo · 10.50 € (`yaho_20`)
- **display_name:** Garlic oil prawns
- **venue_facts:** —
- **contains:** crustaceans
- **verified_free:** —
- **allergens_notes:** —

### Soups

#### №21 — Sopa de TOM YUM (marisco) · 5.50 € (`yaho_21`)
- **display_name:** Hot Thai sour-spicy prawn & pineapple soup
- **venue_facts:** —
- **highlight_story:** Aromatic broth with citrus tang, sweet pineapple, and warming heat.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_65`, `yaho_12`, `yaho_drink_water`
- **contains:** crustaceans, sulphites
- **verified_free:** —
- **allergens_notes:** Likely fish sauce in broth.
- **facets:** `{"spiciness":2,"kid_friendly":false,"shareable":false}`

#### №22 — Sopa Miso (verdura) · 4.75 € (`yaho_22`)
- **display_name:** Tofu & veg miso soup
- **venue_facts:** —
- **highlight_story:** Warm Japanese miso broth with soft tofu cubes and vegetables.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_12`, `yaho_california_tempurizado`
- **contains:** soybeans, sulphites
- **verified_free:** —
- **allergens_notes:** Dashi base unconfirmed (may contain fish); vegetarian status NOT confirmed.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### №23 — Sopa WON TON (cerdo) · 5.25 € (`yaho_23`)
- **display_name:** Pork & veg wonton soup
- **venue_facts:** —
- **contains:** gluten
- **verified_free:** —
- **allergens_notes:** —

#### №24 — Sopa de coco · 5.50 € (`yaho_24`)
- **display_name:** Coconut soup: ginger, prawn, basil, tom yum paste
- **venue_facts:** —
- **contains:** crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №25 — Sopa agripicante · 4.75 € (`yaho_25`)
- **display_name:** Hot & sour soup with veg and egg
- **venue_facts:** —
- **contains:** soybeans, eggs
- **verified_free:** —
- **allergens_notes:** —

### Salads

#### №26 — Ensalada Yaho · 6.50 € (`yaho_26`)
- **display_name:** Bacon, carrot, pineapple, cheese, tomato, nuts, fried onion, mildly spicy house sauce
- **venue_facts:** —
- **highlight_story:** Contrast shareable salad with fresh veg, bacon, cheese, pineapple, crispy onion, and nuts.
- **description_source:** `ai_draft`
- **portion:** `{"servings":2}`
- **paired_with:** `yaho_33`, `yaho_65`
- **contains:** eggs, peanuts, milk, nuts
- **verified_free:** —
- **allergens_notes:** Fried onion may contain gluten.
- **facets:** `{"spiciness":1,"kid_friendly":false,"shareable":true,"dietary_tags":["contains_pork"]}`

#### №27 — Ensalada de Wakame · 6.50 € (`yaho_27`)
- **display_name:** Seaweed salad
- **venue_facts:** —
- **contains:** sesame, fish
- **verified_free:** —
- **allergens_notes:** —

### Chicken

#### №28 — Pollo con salsa de curry verde · 8.95 € (`yaho_28`)
- **display_name:** Chicken in green curry sauce, spicy on menu
- **venue_facts:** —
- **highlight_story:** Chicken breast in creamy, herbal Thai green curry with mild heat.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_65`, `yaho_22`
- **contains:** gluten, milk, sulphites
- **verified_free:** —
- **allergens_notes:** Curry paste may contain traces of fish or crustaceans.
- **facets:** `{"spiciness":1,"kid_friendly":false,"shareable":true}`

#### №29 — Pollo con anacardos · 8.95 € (`yaho_29`)
- **display_name:** Cashew chicken
- **venue_facts:** —
- **contains:** soybeans, gluten, milk, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №30 — Pollo almendrado con limón · 8.95 € (`yaho_30`)
- **display_name:** Almond-breaded chicken, lemon slices & sauce
- **venue_facts:** —
- **contains:** gluten, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №31 — Pollo Taiwan · 8.95 € (`yaho_31`)
- **display_name:** Leek & button mushrooms, mildly spicy
- **venue_facts:** —
- **contains:** gluten, peanuts, soybeans
- **verified_free:** —
- **allergens_notes:** Some allergen icons need waiter confirmation.

#### №32 — Pollo Gon-Bao · 8.95 € (`yaho_32`)
- **display_name:** Spicy stir-fried chicken & veg (picante)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** No icons on menu (all UNKNOWN); traditionally may contain peanuts/soybeans.

#### №32a — Fingers de pollo con mango · 8.95 € (`yaho_32a`)
- **display_name:** Chicken strips with mango sauce
- **venue_facts:** —
- **contains:** gluten, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №36 — Pollo con almendras · 8.95 € (`yaho_36`)
- **display_name:** Almond chicken
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** No icons on menu; name includes almonds (nuts).

### Duck

#### №33 — Pato a la Pekinesa · 15.95 € (`yaho_33`)
- **display_name:** Peking duck with pancakes, leek, cucumber, salsa de marisco
- **venue_facts:** —
- **highlight_story:** Crispy duck served for the table to wrap in warm thin pancakes with fresh veg and sauce.
- **description_source:** `ai_draft`
- **portion:** `{"servings":2}`
- **paired_with:** `yaho_26`, `yaho_65`, `yaho_drink_wine`
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** salsa de marisco likely contains unmarked soybeans, crustaceans, molluscs.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### №34 — Pato con salsa de curry roja · 13.25 € (`yaho_34`)
- **display_name:** Roast duck in red curry sauce
- **venue_facts:** —
- **contains:** gluten, sulphites, milk
- **verified_free:** —
- **allergens_notes:** —

#### №35 — Pato a la naranja · 13.25 € (`yaho_35`)
- **display_name:** Roast duck in orange sauce
- **venue_facts:** —
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №35a — Pato con albahaca · 13.25 € (`yaho_35a`)
- **display_name:** Wok-fried duck with basil & veg
- **venue_facts:** —
- **contains:** gluten, sulphites
- **verified_free:** —
- **allergens_notes:** —

### Pork & Beef

#### №37 — Cerdo agridulce · 8.95 € (`yaho_37`)
- **display_name:** Sweet & sour pork
- **venue_facts:** —
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №38 — Cerdo picante Coreano · 8.95 € (`yaho_38`)
- **display_name:** Spicy Korean pork
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** No chili icon, 'picante' in name (heat level UNKNOWN).

#### №39 — Solomillo con salsa teriyaki · 13.95 € (`yaho_39`)
- **display_name:** Beef tenderloin in teriyaki sauce
- **venue_facts:** —
- **contains:** gluten, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №40 — Entrecot · 19.00 € (`yaho_40`)
- **display_name:** Entrecôte steak
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №41 — Entrecot de Angus · 27.00 € (`yaho_41`)
- **display_name:** Angus entrecôte steak
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №42 — Ternera Tie-Bang · 9.95 € (`yaho_42`)
- **display_name:** Sizzling plate beef with butter, onion & scallions
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №43 — Ternera Si-Chuan picante · 9.95 € (`yaho_43`)
- **display_name:** Beef & veg in very spicy Sichuan sauce (bastante picante)
- **venue_facts:** —
- **highlight_story:** Bold wok dish with beef and vegetables in a fiery Sichuan sauce.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_65`, `yaho_22`, `yaho_drink_beer`
- **contains:** celery, gluten, peanuts, soybeans, nuts
- **verified_free:** —
- **allergens_notes:** Likely sesame, extra soy/gluten in sauces; shared wok cross-contamination.
- **facets:** `{"spiciness":3,"kid_friendly":false,"shareable":true}`

#### №44 — Ternera con bambú y setas · 9.50 € (`yaho_44`)
- **display_name:** Beef with bamboo & mushrooms
- **venue_facts:** —
- **contains:** gluten, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №44b — Estofado de ternera thailandesa · 9.50 € (`yaho_44b`)
- **display_name:** Thai braised beef
- **venue_facts:** —
- **contains:** milk
- **verified_free:** —
- **allergens_notes:** —

#### №45 — Entrecot Wagyu · 41.00 € (`yaho_45`)
- **display_name:** Wagyu entrecôte steak
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Fish & Seafood

#### №48 — Calamar Tie-Bang · 11.50 € (`yaho_48`)
- **display_name:** Sizzling plate squid
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** No icons on menu; squid dish (likely molluscs).

#### №49 — Salmón a la plancha con salsa teriyaki y sésamo · 13.95 € (`yaho_49`)
- **display_name:** Grilled salmon, teriyaki & sesame
- **venue_facts:** —
- **contains:** fish, sesame
- **verified_free:** —
- **allergens_notes:** Teriyaki in name, gluten/soybeans icons missing.

#### №50 — Tartar de Salmón · 10.50 € (`yaho_50`)
- **display_name:** Raw fresh salmon tartare
- **venue_facts:** —
- **highlight_story:** Finely diced raw salmon — a light cold starter or main.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_california_tempurizado`, `yaho_22`
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** Likely sesame, soybeans, gluten in dressing/marinade; raw fish.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false,"dietary_tags":["raw_fish"]}`

#### №51 — Tartar de Atún · 11.50 € (`yaho_51`)
- **display_name:** Raw fresh tuna tartare (also listed in Sushi at 11,50 €)
- **venue_facts:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### №52 — Tataki de atún a la plancha · 16.00 € (`yaho_52`)
- **display_name:** Seared tuna tataki (seared outside, raw inside)
- **venue_facts:** —
- **contains:** gluten, fish, soybeans, milk, sesame
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### №53 — Ventresca de atún · 19.95 € (`yaho_53`)
- **display_name:** Tuna belly
- **venue_facts:** —
- **contains:** fish
- **verified_free:** —
- **allergens_notes:** —

#### №54 — Solomillo de atún teriyaki · 13.25 € (`yaho_54`)
- **display_name:** Tuna loin in teriyaki sauce
- **venue_facts:** —
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №55 — Rodaballo a la plancha · 16.00 € (`yaho_55`)
- **display_name:** Grilled turbot (white fish)
- **venue_facts:** —
- **contains:** gluten, fish, soybeans, sesame
- **verified_free:** —
- **allergens_notes:** —

#### №56 — Gambas con salsa de curry · 11.50 € (`yaho_56`)
- **display_name:** Prawns in yellow curry sauce
- **venue_facts:** —
- **contains:** gluten, crustaceans, milk, sulphites
- **verified_free:** —
- **allergens_notes:** —

#### №57 — Gamba King Bao · 11.50 € (`yaho_57`)
- **display_name:** Prawns & veg, medium spicy (medio picante)
- **venue_facts:** —
- **contains:** crustaceans, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №58 — Ku-Ba de gambas · 11.50 € (`yaho_58`)
- **display_name:** Crispy rice, veg, prawns, seafood sauce
- **venue_facts:** —
- **contains:** crustaceans, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №59 — Vieira con salsa de curry roja · 19.95 € (`yaho_59`)
- **display_name:** Scallop in red curry sauce
- **venue_facts:** —
- **contains:** milk, mustard, sulphites, molluscs
- **verified_free:** —
- **allergens_notes:** —

### Rice

#### №61 — Arroz frito · 5.25 € (`yaho_61`)
- **display_name:** Tres delicias fried rice: bacon, veg, leek, egg, carrot
- **venue_facts:** —
- **contains:** eggs
- **verified_free:** —
- **allergens_notes:** —

#### №62 — Arroz "Yaho" · 6.95 € (`yaho_62`)
- **display_name:** House fried rice: veg, prawns, chicken, soy sauce
- **venue_facts:** —
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —

#### №63 — Arroz con piña · 6.95 € (`yaho_63`)
- **display_name:** Pineapple fried rice
- **venue_facts:** —
- **contains:** crustaceans, eggs, fish, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №64 — Arroz koreano · 7.25 € (`yaho_64`)
- **display_name:** White rice, fried egg on top, spicy pork sauce
- **venue_facts:** —
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —

#### №65 — Arroz jazmín · 2.50 € (`yaho_65`)
- **display_name:** Plain jasmine white rice
- **venue_facts:** —
- **highlight_story:** Fluffy steamed jasmine rice — neutral side for curries and spicy dishes.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_28`, `yaho_43`, `yaho_33`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** No icons on menu (all UNKNOWN); verify oil, sauces, cross-contamination.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":true}`

#### №66 — Arroz japonés · 7.95 € (`yaho_66`)
- **display_name:** Fried rice: pepper, beef, chopped prawns, teriyaki sauce
- **venue_facts:** —
- **contains:** gluten, crustaceans, eggs, soybeans
- **verified_free:** —
- **allergens_notes:** —

### Noodles

#### №67 — Tallarines "Yaho" · 6.95 € (`yaho_67`)
- **display_name:** House noodles: egg, veg, meat, prawns, light soy sauce
- **venue_facts:** —
- **contains:** gluten, crustaceans, eggs, soybeans, milk, nuts
- **verified_free:** —
- **allergens_notes:** —

#### №68 — Tallarines Udon · 7.25 € (`yaho_68`)
- **display_name:** Thick udon noodles: veg, meat, prawns
- **venue_facts:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №69 — Tallarines finos · 6.95 € (`yaho_69`)
- **display_name:** Thin stir-fried noodles
- **venue_facts:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №70 — Fideos de arroz · 7.25 € (`yaho_70`)
- **display_name:** Thin house rice noodles
- **venue_facts:** —
- **contains:** gluten, crustaceans, soybeans, milk
- **verified_free:** —
- **allergens_notes:** —

#### №71 — Fideos de Pad Thai · 8.25 € (`yaho_71`)
- **display_name:** Wide rice noodles: prawns, meat, veg, Thai sauce
- **venue_facts:** —
- **highlight_story:** Elastic wide rice noodles in tangy-sweet-spicy Thai sauce with prawns, meat, and veg.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_21`, `yaho_12`
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** Likely fish sauce in Thai sauce; shared wok cross-contamination.
- **facets:** `{"spiciness":1,"kid_friendly":null,"shareable":true}`

#### №72 — Fideos de arroz de Singapur · 7.95 € (`yaho_72`)
- **display_name:** Thin rice noodles in spicy curry: veg, prawns, meat
- **venue_facts:** —
- **contains:** gluten, crustaceans, soybeans, milk, peanuts, nuts
- **verified_free:** —
- **allergens_notes:** —

### Kids Menu

#### №73 — Combinado · 6.25 € (`yaho_73`)
- **display_name:** Egg, chicken breast, sausage, fries
- **venue_facts:** —
- **contains:** gluten, eggs
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"kid_friendly":true}`

#### №74 — Fingers de pollo con patatas fritas · 6.25 € (`yaho_74`)
- **display_name:** Breaded chicken strips & fries
- **venue_facts:** —
- **highlight_story:** Mild kid-friendly breaded chicken strips with French fries.
- **description_source:** `ai_draft`
- **portion:** `{"servings":1}`
- **paired_with:** `yaho_22`, `yaho_65`, `yaho_drink_soda`
- **contains:** gluten, eggs, milk
- **verified_free:** —
- **allergens_notes:** Shared fryer cross-contamination.
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

### Rolls (8 pcs)

#### Aguacate · 11.95 € (`yaho_uramaki_aguacate`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Anguila · 17.00 € (`yaho_uramaki_anguila`)
- **display_name:** Eel
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 11.95 € (`yaho_uramaki_atun`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### California · 9.95 € (`yaho_uramaki_california`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### California tempurizado · 9.95 € (`yaho_california_tempurizado`)
- **display_name:** Hot tempura roll
- **venue_facts:** —
- **highlight_story:** Warm roll with crispy tempura batter outside and soft filling inside.
- **description_source:** `ai_draft`
- **portion:** `{"pieces":8}`
- **paired_with:** `yaho_22`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** No icons on menu (all UNKNOWN); typically may contain gluten, fish, crustaceans, eggs, milk, soybeans, sesame.
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":true}`

#### Futomaki de anguila con foie · 15.95 € (`yaho_futomaki_anguila_foie`)
- **display_name:** Large roll: eel & foie gras
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Futomaki tempurizado · 9.95 € (`yaho_futomaki_tempurizado`)
- **display_name:** Large hot tempura roll
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Mango · 11.95 € (`yaho_uramaki_mango`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Rollo de Sakura · 13.95 € (`yaho_rollo_sakura`)
- **display_name:** House roll
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Salmón · 11.95 € (`yaho_uramaki_salmon`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Salmón flameado · 13.95 € (`yaho_uramaki_salmon_flameado`)
- **display_name:** Torched salmon (torched outside, raw inside)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Uramaki gamba dulce · 14.95 € (`yaho_uramaki_gamba_dulce`)
- **display_name:** Sweet prawn
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Uramaki salmón picante · 13.50 € (`yaho_uramaki_salmon_picante`)
- **display_name:** Spicy salmon
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Heat level UNKNOWN.
- **facets:** `{"dietary_tags":["raw_fish"]}`

### Sides & Extras

#### Pan chino frito · 1.95 € (`yaho_otros_pan_chino`)
- **display_name:** Fried Chinese bread
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Pan de gamba · 1.95 € (`yaho_otros_pan_gamba`)
- **display_name:** Prawn crackers
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Likely crustaceans.

#### Patatas fritas · 3.00 € (`yaho_otros_patatas_fritas`)
- **display_name:** Fries
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Tortas finas · 1.95 € (`yaho_otros_tortas_finas`)
- **display_name:** Thin pancakes (e.g., for duck)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Sushi & Sashimi

#### 1/2 Variado de sushi · 19.00 € (`yaho_sushi_variado_half`)
- **display_name:** Half assorted sushi set (piece count not on menu)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Sashimi (Salmón, atún, mantequilla) · 19.00 € (`yaho_sashimi_mix`)
- **display_name:** Salmon, tuna, escolar/butterfish (pez mantequilla)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Fish (unmarked on menu).
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Tarta de gamba dulce · 14.95 € (`yaho_sushi_tarta_gamba_dulce`)
- **display_name:** Sweet prawn tartare tower
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Likely crustaceans.
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Variado de sushi · 35.00 € (`yaho_sushi_variado`)
- **display_name:** Full assorted sushi set (piece count not on menu)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Nigiri (2 pcs)

#### Anguila · 5.75 € (`yaho_nigiri_anguila`)
- **display_name:** Eel
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 4.75 € (`yaho_nigiri_atun`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Ikura · 5.75 € (`yaho_nigiri_ikura`)
- **display_name:** Salmon roe gunkan
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Mantequilla · 4.75 € (`yaho_nigiri_mantequilla`)
- **display_name:** Escolar/butterfish (pez mantequilla)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Salmón · 4.75 € (`yaho_nigiri_salmon`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Salmón flameado · 5.25 € (`yaho_nigiri_salmon_flameado`)
- **display_name:** Torched salmon (torched outside, raw inside)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Toro · 5.75 € (`yaho_nigiri_toro`)
- **display_name:** Fatty tuna belly
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Vieira · 5.75 € (`yaho_nigiri_vieira`)
- **display_name:** Scallop
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Wagyu · 5.75 € (`yaho_nigiri_wagyu`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Temaki Cones (1 pc)

#### Anguila con aguacate · 6.95 € (`yaho_temaki_anguila_aguacate`)
- **display_name:** Eel & avocado
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 4.25 € (`yaho_temaki_atun`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Salmón · 4.25 € (`yaho_temaki_salmon`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

### Maki (8 pcs)

#### Aguacate · 3.75 € (`yaho_maki_aguacate`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Atún · 3.75 € (`yaho_maki_atun`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### Pepino · 3.75 € (`yaho_maki_pepino`)
- **display_name:** Cucumber
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### Salmón · 3.75 € (`yaho_maki_salmon`)
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"dietary_tags":["raw_fish"]}`

### Rice Bowls & Poke

#### Arroz de anguila · 15.95 € (`yaho_gohan_arroz_anguila`)
- **display_name:** Warm rice with glazed eel
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

#### POKE DE SALMÓN o ATÚN · 9.95 € (`yaho_gohan_poke_salmon_atun`)
- **display_name:** Sushi rice, mango, avocado, wakame, edamame, salmon or tuna, corn
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Contains edamame (soybeans) & fish (unmarked on menu).
- **facets:** `{"dietary_tags":["raw_fish"]}`

#### POKE VEGETAL · 9.95 € (`yaho_gohan_poke_vegetal`)
- **display_name:** Veggie poke bowl
- **venue_facts:** —
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —

### Drinks

#### Agua mineral · check card (`yaho_drink_water`)
- **display_name:** Still/sparkling water
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_21`, `yaho_43`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### Café · check card (`yaho_drink_coffee`)
- **display_name:** Espresso/americano/with milk
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_1`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Milk if ordered with dairy; ask for plant milk.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

#### Cerveza · check card (`yaho_drink_beer`)
- **display_name:** Draft/bottled/Asian beer
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_43`, `yaho_12`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Barley/wheat beer contains gluten.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

#### Copa de vino · check card (`yaho_drink_wine`)
- **display_name:** Red/white/rosé wine by the glass
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_33`, `yaho_50`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Wine typically contains sulphites.
- **facets:** `{"spiciness":0,"kid_friendly":false,"shareable":false}`

#### Refresco · check card (`yaho_drink_soda`)
- **display_name:** Soft drink
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_74`, `yaho_california_tempurizado`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** Ask for exact ingredients (sugar/sweeteners).
- **facets:** `{"spiciness":0,"kid_friendly":true,"shareable":false}`

#### Té · check card (`yaho_drink_tea`)
- **display_name:** Ask card for varieties
- **source:** `preview_placeholder`
- **venue_facts:** —
- **paired_with:** `yaho_13`, `yaho_22`
- **contains:** —
- **verified_free:** —
- **allergens_notes:** —
- **facets:** `{"spiciness":0,"kid_friendly":null,"shareable":false}`

## Internal TODO
<!-- Эта секция вырезается компилятором и не попадает в base_context.json и llms.txt -->
- Адрес и вход: в Google указано `Carrer de Manuel Latur Doctor, 7`, в других каталогах — `1 Bajo, Local E-1` (`38.84028, 0.112722`). Уточнить точный адрес входа.
- Бронирование: в Google одновременно отмечены `Accepts reservations` и `Reservations required`. Уточнить политику брони у владельца.
- `yaho_12`: проверить, опечатка ли `Goyza` вместо `Gyoza` на бумажном меню.
- `yaho_22` (Sopa Miso): подтвердить, овощная или рыбная основа бульона даси (до подтверждения `vegetarian` не ставим).
- `yaho_26` (Ensalada Yaho): проверить, какой именно салат подаётся в `Menú del día` (фирменный салат `yaho_26` с беконом или простой зелёный салат), а также расхождение рецепта между цифровой и печатной версиями.
- `yaho_31` (Pollo Taiwan): уточнить третий значок аллергена (на фото похож на `peanuts`/`egg`/`soy`).
- `yaho_71` (Pad Thai): уточнить, какое именно мясо используется в блюде (`carne`).
- `yaho_menu_del_dia`: уточнить итоговую цену для ужина в субботу/воскресенье (`15.00 €` или `17.00 €` — не складываются ли две доплаты `+2 €` + `+2 €`) (`yaho_25` кисло-острый суп уже возвращён и привязан к группе «Первое»).
- Аллергены `verified_free`: пройти весь список с кухней/шефом — сейчас во всех 115 позициях пусто (`—`).
- Проверить `yaho_1` (Takoyaki): наличие осьминога (`molluscs`) и рыбы/сои в соусе.
- Проверить `yaho_28` / `yaho_71`: почему в меню отмечен `milk` (кокосовое молоко или молочный продукт?) и `sulphites`.
- Собрать реальные `image_url` и подтверждённые `nutrition` (КБЖУ), если появятся техкарты.
- Заменить 6 напитков-заглушек (`source: preview_placeholder`, `price: null`) реальными позициями, объёмами и ценами из бумажной карты напитков.
- Проверить `Rollo de Sakura`: точный состав начинки (чтобы понять, нужен ли `raw_fish`).
