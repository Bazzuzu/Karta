#!/usr/bin/env node
/**
 * Zero-dependency validator for Local Restaurant Context Layer JSON files.
 * Checks structural rules from schemas/venue.schema.json plus cross-field invariants:
 * - EU Reg 1169/2011 allergen enum + empty intersection (contains ∩ verified_free = ∅)
 * - Unique IDs across MenuItem / MenuOffer / Override
 * - Valid references (paired_with, included_groups.item_ids, Override.target_id)
 * - Europe/Madrid timezone and ISO-8601 timestamps with explicit offset
 * - Active vs expired Overrides status report
 *
 * Usage:
 *   node scripts/validate_venue.mjs <base_context.json> [daily_overrides.json]
 */

import fs from "node:fs";
import path from "node:path";

const ALLERGENS = new Set([
  "gluten",
  "crustaceans",
  "eggs",
  "fish",
  "peanuts",
  "soybeans",
  "milk",
  "nuts",
  "celery",
  "mustard",
  "sesame",
  "sulphites",
  "lupin",
  "molluscs",
]);

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAYS_SET = new Set(DAYS);
const ENTITY_ID_RE = /^[a-z0-9]+_[a-z0-9_-]+$/;
const SLUG_RE = /^[a-z0-9-]+$/;
const ISO_DT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function isObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isNullableString(v) {
  return v === null || typeof v === "string";
}

function isNullableBool(v) {
  return v === null || typeof v === "boolean";
}

function checkExactKeys(obj, required, optional, ctx, errors) {
  for (const k of required) {
    if (!(k in obj)) errors.push(`${ctx}: missing required key "${k}"`);
  }
  const allowed = new Set([...required, ...optional]);
  for (const k of Object.keys(obj)) {
    if (!allowed.has(k)) errors.push(`${ctx}: unexpected key "${k}"`);
  }
}

function checkIsoDateTime(val, ctx, errors) {
  if (typeof val !== "string" || !ISO_DT_RE.test(val) || Number.isNaN(Date.parse(val))) {
    errors.push(`${ctx}: invalid ISO-8601 date-time with timezone offset (${JSON.stringify(val)})`);
    return false;
  }
  return true;
}

function checkTimeSlots(slots, ctx, errors) {
  if (!Array.isArray(slots)) {
    errors.push(`${ctx}: expected array of time slots`);
    return;
  }
  slots.forEach((slot, idx) => {
    const sctx = `${ctx}[${idx}]`;
    if (!isObject(slot)) {
      errors.push(`${sctx}: expected object`);
      return;
    }
    checkExactKeys(slot, ["start", "end"], ["label"], sctx, errors);
    if (typeof slot.start !== "string" || !TIME_RE.test(slot.start)) {
      errors.push(`${sctx}.start: invalid HH:MM (${JSON.stringify(slot.start)})`);
    }
    if (typeof slot.end !== "string" || !TIME_RE.test(slot.end)) {
      errors.push(`${sctx}.end: invalid HH:MM (${JSON.stringify(slot.end)})`);
    }
    if ("label" in slot && typeof slot.label !== "string") {
      errors.push(`${sctx}.label: expected string`);
    }
  });
}

function checkUniqueArray(arr, ctx, errors) {
  const seen = new Set();
  for (const v of arr) {
    if (seen.has(v)) errors.push(`${ctx}: duplicate value ${JSON.stringify(v)}`);
    seen.add(v);
  }
  return seen;
}

function validateBaseContext(data, errors) {
  if (!isObject(data)) {
    errors.push("base_context: root must be a JSON object");
    return null;
  }
  checkExactKeys(data, ["venue", "items", "offers"], [], "base_context", errors);

  // Venue
  const v = data.venue;
  if (!isObject(v)) {
    errors.push("venue: expected object");
  } else {
    checkExactKeys(
      v,
      ["id", "slug", "name", "timezone", "base_language", "schedule", "logistics", "story", "last_updated_at"],
      [],
      "venue",
      errors,
    );
    if (typeof v.id !== "string" || !SLUG_RE.test(v.id)) errors.push(`venue.id: invalid (${JSON.stringify(v.id)})`);
    if (typeof v.slug !== "string" || !SLUG_RE.test(v.slug)) errors.push(`venue.slug: invalid (${JSON.stringify(v.slug)})`);
    if (!isNonEmptyString(v.name)) errors.push("venue.name: must be a non-empty string");
    if (v.timezone !== "Europe/Madrid") errors.push(`venue.timezone: must be "Europe/Madrid", got ${JSON.stringify(v.timezone)}`);
    if (typeof v.base_language !== "string" || v.base_language.length < 2 || v.base_language.length > 5) {
      errors.push(`venue.base_language: expected 2-5 char code, got ${JSON.stringify(v.base_language)}`);
    }
    if (typeof v.story !== "string") errors.push("venue.story: expected string");
    checkIsoDateTime(v.last_updated_at, "venue.last_updated_at", errors);

    if (!isObject(v.schedule)) {
      errors.push("venue.schedule: expected object");
    } else {
      checkExactKeys(v.schedule, ["weekly", "holiday_notes"], ["kitchen_last_order_minutes_before_close"], "venue.schedule", errors);
      if (!isNullableString(v.schedule.holiday_notes)) errors.push("venue.schedule.holiday_notes: expected string|null");
      if (
        "kitchen_last_order_minutes_before_close" in v.schedule &&
        v.schedule.kitchen_last_order_minutes_before_close !== null &&
        (!Number.isInteger(v.schedule.kitchen_last_order_minutes_before_close) || v.schedule.kitchen_last_order_minutes_before_close < 0)
      ) {
        errors.push("venue.schedule.kitchen_last_order_minutes_before_close: expected integer >= 0 or null");
      }
      if (!isObject(v.schedule.weekly)) {
        errors.push("venue.schedule.weekly: expected object");
      } else {
        checkExactKeys(v.schedule.weekly, DAYS, [], "venue.schedule.weekly", errors);
        for (const day of DAYS) {
          if (day in v.schedule.weekly) checkTimeSlots(v.schedule.weekly[day], `venue.schedule.weekly.${day}`, errors);
        }
      }
    }

    if (!isObject(v.logistics)) {
      errors.push("venue.logistics: expected object");
    } else {
      checkExactKeys(
        v.logistics,
        ["terrace", "high_chairs", "dogs_allowed", "card_payment", "takeaway", "delivery", "parking", "notes"],
        [],
        "venue.logistics",
        errors,
      );
      for (const bKey of ["terrace", "high_chairs", "dogs_allowed", "card_payment", "takeaway", "delivery"]) {
        if (bKey in v.logistics && !isNullableBool(v.logistics[bKey])) {
          errors.push(`venue.logistics.${bKey}: expected boolean|null`);
        }
      }
      for (const sKey of ["parking", "notes"]) {
        if (sKey in v.logistics && !isNullableString(v.logistics[sKey])) {
          errors.push(`venue.logistics.${sKey}: expected string|null`);
        }
      }
    }
  }

  // Items
  const itemIds = new Set();
  if (!Array.isArray(data.items)) {
    errors.push("items: expected array");
  } else {
    data.items.forEach((item, idx) => {
      const ictx = `items[${idx}]`;
      if (!isObject(item)) {
        errors.push(`${ictx}: expected object`);
        return;
      }
      checkExactKeys(
        item,
        ["id", "dish_number", "category", "name_original", "price", "venue_facts", "highlight_story", "paired_with", "allergens", "facets"],
        ["display_name", "description_source", "portion", "ingredients"],
        ictx,
        errors,
      );
      if ("display_name" in item && !isNullableString(item.display_name)) {
        errors.push(`${ictx}.display_name: expected string|null`);
      }
      if ("description_source" in item && item.description_source !== null && item.description_source !== "venue" && item.description_source !== "example") {
        errors.push(`${ictx}.description_source: expected "venue"|"example"|null`);
      }
      if ("portion" in item && item.portion !== null) {
        if (!isObject(item.portion)) {
          errors.push(`${ictx}.portion: expected object|null`);
        } else {
          checkExactKeys(item.portion, [], ["weight_g", "volume_ml", "pieces", "servings", "notes"], `${ictx}.portion`, errors);
          for (const nk of ["weight_g", "volume_ml", "servings"]) {
            if (nk in item.portion && item.portion[nk] !== null && (typeof item.portion[nk] !== "number" || !Number.isFinite(item.portion[nk]) || item.portion[nk] < 0)) {
              errors.push(`${ictx}.portion.${nk}: expected number >= 0 or null`);
            }
          }
          if ("pieces" in item.portion && item.portion.pieces !== null && (!Number.isInteger(item.portion.pieces) || item.portion.pieces < 1)) {
            errors.push(`${ictx}.portion.pieces: expected integer >= 1 or null`);
          }
          if ("notes" in item.portion && !isNullableString(item.portion.notes)) {
            errors.push(`${ictx}.portion.notes: expected string|null`);
          }
        }
      }
      if ("ingredients" in item) {
        if (!Array.isArray(item.ingredients)) {
          errors.push(`${ictx}.ingredients: expected array`);
        } else {
          item.ingredients.forEach((ing, iidx) => {
            const gctx = `${ictx}.ingredients[${iidx}]`;
            if (!isObject(ing)) {
              errors.push(`${gctx}: expected object`);
              return;
            }
            checkExactKeys(ing, ["name"], ["components", "verified", "notes"], gctx, errors);
            if (!isNonEmptyString(ing.name)) errors.push(`${gctx}.name: must be non-empty string`);
            if ("components" in ing && (!Array.isArray(ing.components) || !ing.components.every(isNonEmptyString))) {
              errors.push(`${gctx}.components: expected array of non-empty strings`);
            }
            if ("verified" in ing && typeof ing.verified !== "boolean") {
              errors.push(`${gctx}.verified: expected boolean`);
            }
            if ("notes" in ing && !isNullableString(ing.notes)) {
              errors.push(`${gctx}.notes: expected string|null`);
            }
          });
        }
      }
      if (typeof item.id !== "string" || !ENTITY_ID_RE.test(item.id)) {
        errors.push(`${ictx}.id: invalid entity id (${JSON.stringify(item.id)})`);
      } else if (itemIds.has(item.id)) {
        errors.push(`${ictx}.id: duplicate id "${item.id}"`);
      } else {
        itemIds.add(item.id);
      }
      if (!isNullableString(item.dish_number)) errors.push(`${ictx}.dish_number: expected string|null`);
      if (!isNonEmptyString(item.category)) errors.push(`${ictx}.category: must be non-empty string`);
      if (!isNonEmptyString(item.name_original)) errors.push(`${ictx}.name_original: must be non-empty string`);
      if (typeof item.price !== "number" || !Number.isFinite(item.price) || item.price < 0) {
        errors.push(`${ictx}.price: expected finite number >= 0`);
      }
      if (!Array.isArray(item.venue_facts) || !item.venue_facts.every(isNonEmptyString)) {
        errors.push(`${ictx}.venue_facts: expected array of non-empty strings`);
      }
      if (!isNullableString(item.highlight_story)) errors.push(`${ictx}.highlight_story: expected string|null`);
      if (!Array.isArray(item.paired_with)) {
        errors.push(`${ictx}.paired_with: expected array`);
      } else {
        checkUniqueArray(item.paired_with, `${ictx}.paired_with`, errors);
      }

      if (!isObject(item.allergens)) {
        errors.push(`${ictx}.allergens: expected object`);
      } else {
        checkExactKeys(item.allergens, ["contains", "verified_free", "notes"], [], `${ictx}.allergens`, errors);
        if (!isNullableString(item.allergens.notes)) errors.push(`${ictx}.allergens.notes: expected string|null`);
        const containsSet = Array.isArray(item.allergens.contains)
          ? checkUniqueArray(item.allergens.contains, `${ictx}.allergens.contains`, errors)
          : (errors.push(`${ictx}.allergens.contains: expected array`), new Set());
        const freeSet = Array.isArray(item.allergens.verified_free)
          ? checkUniqueArray(item.allergens.verified_free, `${ictx}.allergens.verified_free`, errors)
          : (errors.push(`${ictx}.allergens.verified_free: expected array`), new Set());
        for (const a of containsSet) {
          if (!ALLERGENS.has(a)) errors.push(`${ictx}.allergens.contains: unknown EU allergen "${a}"`);
        }
        for (const a of freeSet) {
          if (!ALLERGENS.has(a)) errors.push(`${ictx}.allergens.verified_free: unknown EU allergen "${a}"`);
          if (containsSet.has(a)) {
            errors.push(`${ictx}.allergens: contradiction — "${a}" is in both contains and verified_free`);
          }
        }
      }

      if (!isObject(item.facets)) {
        errors.push(`${ictx}.facets: expected object`);
      } else {
        if ("spiciness" in item.facets) {
          const sp = item.facets.spiciness;
          if (sp !== "unknown" && !(Number.isInteger(sp) && sp >= 0 && sp <= 3)) {
            errors.push(`${ictx}.facets.spiciness: expected 0..3 or "unknown", got ${JSON.stringify(sp)}`);
          }
        }
        if ("kid_friendly" in item.facets && !isNullableBool(item.facets.kid_friendly)) {
          errors.push(`${ictx}.facets.kid_friendly: expected boolean|null`);
        }
        if ("shareable" in item.facets && !isNullableBool(item.facets.shareable)) {
          errors.push(`${ictx}.facets.shareable: expected boolean|null`);
        }
        if ("richness" in item.facets && !["light", "medium", "rich", "unknown"].includes(item.facets.richness)) {
          errors.push(`${ictx}.facets.richness: invalid value ${JSON.stringify(item.facets.richness)}`);
        }
        if ("cooking_method" in item.facets && !["fried", "steamed", "grilled", "raw", "stir_fry", "baked", "boiled", "unknown"].includes(item.facets.cooking_method)) {
          errors.push(`${ictx}.facets.cooking_method: invalid value ${JSON.stringify(item.facets.cooking_method)}`);
        }
        if ("serving_temp" in item.facets && !["hot", "cold", "room", "unknown"].includes(item.facets.serving_temp)) {
          errors.push(`${ictx}.facets.serving_temp: invalid value ${JSON.stringify(item.facets.serving_temp)}`);
        }
        if ("flavor_profile" in item.facets && (!Array.isArray(item.facets.flavor_profile) || !item.facets.flavor_profile.every(isNonEmptyString))) {
          errors.push(`${ictx}.facets.flavor_profile: expected array of non-empty strings`);
        }
        if ("dietary_tags" in item.facets && (!Array.isArray(item.facets.dietary_tags) || !item.facets.dietary_tags.every(isNonEmptyString))) {
          errors.push(`${ictx}.facets.dietary_tags: expected array of non-empty strings`);
        }
      }
    });

    // Cross-reference paired_with
    data.items.forEach((item, idx) => {
      if (!isObject(item) || !Array.isArray(item.paired_with)) return;
      for (const pid of item.paired_with) {
        if (pid === item.id) errors.push(`items[${idx}].paired_with: item cannot pair with itself ("${pid}")`);
        if (!itemIds.has(pid)) errors.push(`items[${idx}].paired_with: unknown MenuItem id "${pid}"`);
      }
    });
  }

  // Offers
  const offerIds = new Set();
  if (!Array.isArray(data.offers)) {
    errors.push("offers: expected array");
  } else {
    data.offers.forEach((offer, idx) => {
      const octx = `offers[${idx}]`;
      if (!isObject(offer)) {
        errors.push(`${octx}: expected object`);
        return;
      }
      checkExactKeys(
        offer,
        ["id", "name", "price", "included_groups", "includes_extras", "availability_rules"],
        [],
        octx,
        errors,
      );
      if (typeof offer.id !== "string" || !ENTITY_ID_RE.test(offer.id)) {
        errors.push(`${octx}.id: invalid entity id (${JSON.stringify(offer.id)})`);
      } else if (offerIds.has(offer.id) || itemIds.has(offer.id)) {
        errors.push(`${octx}.id: duplicate id "${offer.id}"`);
      } else {
        offerIds.add(offer.id);
      }
      if (!isNonEmptyString(offer.name)) errors.push(`${octx}.name: must be non-empty string`);
      if (typeof offer.price !== "number" || !Number.isFinite(offer.price) || offer.price < 0) {
        errors.push(`${octx}.price: expected finite number >= 0`);
      }
      if (!Array.isArray(offer.includes_extras) || !offer.includes_extras.every(isNonEmptyString)) {
        errors.push(`${octx}.includes_extras: expected array of non-empty strings`);
      }
      if (!Array.isArray(offer.included_groups)) {
        errors.push(`${octx}.included_groups: expected array`);
      } else {
        offer.included_groups.forEach((g, gidx) => {
          const gctx = `${octx}.included_groups[${gidx}]`;
          if (!isObject(g)) {
            errors.push(`${gctx}: expected object`);
            return;
          }
          checkExactKeys(g, ["label", "item_ids", "options_text"], ["pick_count"], gctx, errors);
          if (!isNonEmptyString(g.label)) errors.push(`${gctx}.label: must be non-empty string`);
          if ("pick_count" in g && (!Number.isInteger(g.pick_count) || g.pick_count < 1)) {
            errors.push(`${gctx}.pick_count: expected integer >= 1`);
          }
          if (!Array.isArray(g.item_ids)) {
            errors.push(`${gctx}.item_ids: expected array`);
          } else {
            checkUniqueArray(g.item_ids, `${gctx}.item_ids`, errors);
            for (const id of g.item_ids) {
              if (!itemIds.has(id)) errors.push(`${gctx}.item_ids: unknown MenuItem id "${id}"`);
            }
          }
          if (!Array.isArray(g.options_text) || !g.options_text.every(isNonEmptyString)) {
            errors.push(`${gctx}.options_text: expected array of non-empty strings`);
          }
        });
      }
      if (!isObject(offer.availability_rules)) {
        errors.push(`${octx}.availability_rules: expected object`);
      } else {
        checkExactKeys(offer.availability_rules, ["days", "time_slots", "excluded_holidays", "notes"], [], `${octx}.availability_rules`, errors);
        if (!Array.isArray(offer.availability_rules.days)) {
          errors.push(`${octx}.availability_rules.days: expected array`);
        } else {
          const dset = checkUniqueArray(offer.availability_rules.days, `${octx}.availability_rules.days`, errors);
          for (const d of dset) {
            if (!DAYS_SET.has(d)) errors.push(`${octx}.availability_rules.days: unknown day "${d}"`);
          }
        }
        checkTimeSlots(offer.availability_rules.time_slots, `${octx}.availability_rules.time_slots`, errors);
        if (
          !Array.isArray(offer.availability_rules.excluded_holidays) ||
          !offer.availability_rules.excluded_holidays.every(isNonEmptyString)
        ) {
          errors.push(`${octx}.availability_rules.excluded_holidays: expected array of non-empty strings`);
        }
        if (!isNullableString(offer.availability_rules.notes)) {
          errors.push(`${octx}.availability_rules.notes: expected string|null`);
        }
      }
    });
  }

  return { venueId: v?.id, itemIds, offerIds };
}

function validateOverrides(data, refs, errors, warnings) {
  if (!isObject(data)) {
    errors.push("daily_overrides: root must be a JSON object");
    return;
  }
  checkExactKeys(data, ["venue_id", "overrides"], [], "daily_overrides", errors);
  if (typeof data.venue_id !== "string" || !SLUG_RE.test(data.venue_id)) {
    errors.push(`daily_overrides.venue_id: invalid (${JSON.stringify(data.venue_id)})`);
  } else if (refs?.venueId && data.venue_id !== refs.venueId) {
    errors.push(`daily_overrides.venue_id: mismatch ("${data.venue_id}" !== "${refs.venueId}")`);
  }
  if (!Array.isArray(data.overrides)) {
    errors.push("daily_overrides.overrides: expected array");
    return;
  }

  const nowMs = Date.now();
  const seenIds = new Set();
  let activeCount = 0;
  let expiredCount = 0;

  data.overrides.forEach((ov, idx) => {
    const octx = `overrides[${idx}]`;
    if (!isObject(ov)) {
      errors.push(`${octx}: expected object`);
      return;
    }
    checkExactKeys(
      ov,
      ["id", "target_type", "target_id", "action", "payload", "created_at", "expires_at"],
      [],
      octx,
      errors,
    );
    if (typeof ov.id !== "string" || !ENTITY_ID_RE.test(ov.id)) {
      errors.push(`${octx}.id: invalid entity id (${JSON.stringify(ov.id)})`);
    } else if (seenIds.has(ov.id)) {
      errors.push(`${octx}.id: duplicate override id "${ov.id}"`);
    } else {
      seenIds.add(ov.id);
    }

    const validTypes = new Set(["MenuItem", "MenuOffer"]);
    if (!validTypes.has(ov.target_type)) {
      errors.push(`${octx}.target_type: expected MenuItem|MenuOffer, got ${JSON.stringify(ov.target_type)}`);
    } else if (refs) {
      const pool = ov.target_type === "MenuItem" ? refs.itemIds : refs.offerIds;
      if (!pool.has(ov.target_id)) {
        errors.push(`${octx}.target_id: unknown ${ov.target_type} id "${ov.target_id}"`);
      }
    }

    const validActions = new Set(["out_of_stock", "swap", "price_override", "note"]);
    if (!validActions.has(ov.action)) {
      errors.push(`${octx}.action: invalid action (${JSON.stringify(ov.action)})`);
    }
    if (!isObject(ov.payload)) {
      errors.push(`${octx}.payload: expected object`);
    } else {
      if (ov.action === "price_override" && (typeof ov.payload.new_price !== "number" || !Number.isFinite(ov.payload.new_price) || ov.payload.new_price < 0)) {
        errors.push(`${octx}.payload.new_price: price_override requires finite number >= 0`);
      }
      if (ov.action === "swap" && "replacement_item_id" in ov.payload && refs && !refs.itemIds.has(ov.payload.replacement_item_id)) {
        errors.push(`${octx}.payload.replacement_item_id: unknown MenuItem id "${ov.payload.replacement_item_id}"`);
      }
    }

    const okCreated = checkIsoDateTime(ov.created_at, `${octx}.created_at`, errors);
    const okExpires = checkIsoDateTime(ov.expires_at, `${octx}.expires_at`, errors);
    if (okCreated && okExpires) {
      const createdMs = Date.parse(ov.created_at);
      const expiresMs = Date.parse(ov.expires_at);
      if (expiresMs <= createdMs) {
        errors.push(`${octx}: expires_at must be after created_at`);
      }
      if (expiresMs <= nowMs) {
        expiredCount++;
        warnings.push(`${octx} ("${ov.id}"): expired at ${ov.expires_at} — will be ignored at runtime`);
      } else {
        activeCount++;
      }
    }
  });

  if (data.overrides.length > 0) {
    warnings.push(`overrides summary: ${activeCount} active, ${expiredCount} expired (checked at ${new Date(nowMs).toISOString()})`);
  }
}

function readJson(filePath) {
  const abs = path.resolve(filePath);
  return JSON.parse(fs.readFileSync(abs, "utf8"));
}

const args = process.argv.slice(2);
if (args.length < 1 || args.length > 2) {
  console.error("Usage: node scripts/validate_venue.mjs <base_context.json> [daily_overrides.json]");
  process.exit(2);
}

const errors = [];
const warnings = [];
let refs = null;

try {
  const baseData = readJson(args[0]);
  refs = validateBaseContext(baseData, errors);
} catch (err) {
  errors.push(`Failed to load ${args[0]}: ${err.message}`);
}

if (args[1]) {
  try {
    const ovData = readJson(args[1]);
    validateOverrides(ovData, refs, errors, warnings);
  } catch (err) {
    errors.push(`Failed to load ${args[1]}: ${err.message}`);
  }
}

for (const w of warnings) console.log(`INFO: ${w}`);

if (errors.length > 0) {
  console.error(`\nFAIL: ${errors.length} validation error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`OK: ${args.join(" + ")} passed schema & invariant checks (${refs?.itemIds.size ?? 0} items, ${refs?.offerIds.size ?? 0} offers).`);
