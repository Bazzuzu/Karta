export type DayOfWeek = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type AllergenCode =
  | "gluten"
  | "crustaceans"
  | "eggs"
  | "fish"
  | "peanuts"
  | "soybeans"
  | "milk"
  | "nuts"
  | "celery"
  | "mustard"
  | "sesame"
  | "sulphites"
  | "lupin"
  | "molluscs";

export const ALLERGEN_LABELS_RU: Record<AllergenCode, string> = {
  gluten: "Глютен",
  crustaceans: "Ракообразные",
  eggs: "Яйца",
  fish: "Рыба",
  peanuts: "Арахис",
  soybeans: "Соя",
  milk: "Молоко",
  nuts: "Орехи",
  celery: "Сельдерей",
  mustard: "Горчица",
  sesame: "Кунжут",
  sulphites: "Сульфиты",
  lupin: "Люпин",
  molluscs: "Моллюски",
};

export interface TimeSlot {
  start: string;
  end: string;
  label?: string;
}

export interface Venue {
  id: string;
  slug: string;
  name: string;
  timezone: "Europe/Madrid";
  base_language: string;
  schedule: {
    weekly: Record<DayOfWeek, TimeSlot[]>;
    kitchen_last_order_minutes_before_close?: number | null;
    holiday_notes: string | null;
  };
  logistics: {
    terrace: boolean | null;
    high_chairs: boolean | null;
    dogs_allowed: boolean | null;
    card_payment: boolean | null;
    takeaway: boolean | null;
    delivery: boolean | null;
    parking: string | null;
    notes: string | null;
  };
  story: string;
  last_updated_at: string;
}

export interface MenuItemIngredient {
  name: string;
  components?: string[];
  verified?: boolean;
  notes?: string | null;
}

export interface MenuItemPortion {
  weight_g?: number | null;
  volume_ml?: number | null;
  pieces?: number | null;
  servings?: number | null;
  notes?: string | null;
}

export interface MenuItem {
  id: string;
  dish_number: string | null;
  category: string;
  name_original: string;
  display_name?: string | null;
  price: number;
  venue_facts: string[];
  highlight_story: string | null;
  description_source?: "venue" | "example" | null;
  portion?: MenuItemPortion | null;
  ingredients?: MenuItemIngredient[];
  paired_with: string[];
  allergens: {
    contains: AllergenCode[];
    verified_free: AllergenCode[];
    notes: string | null;
  };
  facets: {
    spiciness?: 0 | 1 | 2 | 3 | "unknown";
    richness?: "light" | "medium" | "rich" | "unknown";
    cooking_method?: "fried" | "steamed" | "grilled" | "raw" | "stir_fry" | "baked" | "boiled" | "unknown";
    serving_temp?: "hot" | "cold" | "room" | "unknown";
    flavor_profile?: string[];
    dietary_tags?: string[];
    kid_friendly?: boolean | null;
    shareable?: boolean | null;
    [key: string]: unknown;
  };
}

export interface MenuOffer {
  id: string;
  name: string;
  price: number;
  included_groups: {
    label: string;
    pick_count?: number;
    item_ids: string[];
    options_text: string[];
  }[];
  includes_extras: string[];
  availability_rules: {
    days: DayOfWeek[];
    time_slots: TimeSlot[];
    excluded_holidays: string[];
    notes: string | null;
  };
}

export interface Override {
  id: string;
  target_type: "MenuItem" | "MenuOffer";
  target_id: string;
  action: "out_of_stock" | "swap" | "price_override" | "note";
  payload: Record<string, unknown>;
  created_at: string;
  expires_at: string;
}

export interface BaseContextFile {
  venue: Venue;
  items: MenuItem[];
  offers: MenuOffer[];
}

export interface DailyOverridesFile {
  venue_id: string;
  overrides: Override[];
}

export interface VenueContextLoaded extends BaseContextFile {
  activeOverrides: Override[];
  madridNowIso: string;
  madridDisplayTime: string;
}

export interface EffectiveState {
  price: number;
  originalPrice: number;
  outOfStock: boolean;
  notes: string[];
}

export interface VenueOpenStatus {
  state: "open" | "siesta" | "closed_today" | "closed_now" | "unknown";
  label: string;
  detail: string;
}
