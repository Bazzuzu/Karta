export type DayOfWeek = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type DogsAllowed = "inside" | "terrace_only" | "no" | "unknown";

export type IngredientSource = "menu_card" | "ai_typical" | "owner_confirmed";
export type MenuItemSource = "menu_card" | "owner_confirmed" | "preview_placeholder";
export type MenuCoverage = "partial" | "full_food_partial_drinks" | "full";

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

export const ALLERGEN_LABELS: Record<AllergenCode, string> = {
  gluten: "Gluten",
  crustaceans: "Crustaceans",
  eggs: "Eggs",
  fish: "Fish",
  peanuts: "Peanuts",
  soybeans: "Soybeans",
  milk: "Milk",
  nuts: "Tree nuts",
  celery: "Celery",
  mustard: "Mustard",
  sesame: "Sesame",
  sulphites: "Sulphites",
  lupin: "Lupin",
  molluscs: "Molluscs",
};

export const DOGS_LABELS: Record<DogsAllowed, string> = {
  inside: "Allowed indoors and outside",
  terrace_only: "Terrace only",
  no: "Not allowed",
  unknown: "Unknown",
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
  menu_language: string;
  content_language: string;
  menu_coverage?: MenuCoverage;
  schedule: {
    weekly: Record<DayOfWeek, TimeSlot[]>;
    kitchen_last_order_minutes_before_close?: number | null;
    holiday_notes: string | null;
  };
  logistics: {
    address?: string | null;
    phone?: string | null;
    geo?: { lat: number; lng: number } | null;
    price_range?: string | null;
    reservations_policy?: string | null;
    wheelchair_accessible?: string | null;
    wifi?: string | null;
    source_menu_url?: string | null;
    terrace: boolean | null;
    high_chairs: boolean | null;
    dogs_allowed: DogsAllowed;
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
  source: IngredientSource;
  components?: string[];
  notes?: string | null;
}

export interface MenuItemPortion {
  pieces?: number | null;
  servings?: number | null;
  notes?: string | null;
}

export interface MenuItemNutrition {
  kcal?: number | null;
  protein_g?: number | null;
  fat_g?: number | null;
  carbs_g?: number | null;
  basis?: "per_serving" | "per_100g" | null;
  notes?: string | null;
}

export interface MenuItem {
  id: string;
  dish_number: string | null;
  category: string;
  name_original: string;
  display_name?: string | null;
  price: number | null;
  source?: MenuItemSource | null;
  venue_facts: string[];
  highlight_story?: string | null;
  description_source?: "venue" | "ai_draft" | null;
  portion?: MenuItemPortion | null;
  nutrition?: MenuItemNutrition | null;
  image_url?: string | null;
  ingredients?: MenuItemIngredient[];
  paired_with?: string[];
  allergens: {
    contains: AllergenCode[];
    verified_free: AllergenCode[];
    notes: string | null;
  };
  facets?: {
    spiciness?: 0 | 1 | 2 | 3 | "unknown";
    kid_friendly?: boolean | null;
    shareable?: boolean | null;
    dietary_tags?: string[];
  };
}

export interface MenuOffer {
  id: string;
  name: string;
  price: number;
  selection_mode?: "fixed_set" | "choice_per_group" | null;
  included_groups: {
    label: string;
    pick_count?: number;
    item_ids: string[];
    unlinked_options?: string[];
    options_text: string[];
  }[];
  includes_extras: string[];
  availability_rules: {
    status?: "scheduled" | "unverified" | null;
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
  price: number | null;
  originalPrice: number | null;
  outOfStock: boolean;
  notes: string[];
}

export interface VenueOpenStatus {
  state: "open" | "siesta" | "closed_today" | "closed_now" | "unknown";
  label: string;
  detail: string;
}
