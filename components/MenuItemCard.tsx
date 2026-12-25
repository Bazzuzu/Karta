import HeadingParagraph from "@/components/HeadingParagraph";
import type { MenuItem } from "@/lib/types";

interface MenuItemCardProps {
  item: MenuItem;
  menuLanguage: string;
  effectivePrice: number | null;
  originalPrice: number | null;
  outOfStock: boolean;
  onOpen: (item: MenuItem) => void;
  className?: string;
}

function fmtPrice(value: number | null): string {
  if (value === null) return "check card";
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function getTitle(item: MenuItem): string {
  return item.display_name && item.display_name.trim().length > 0
    ? item.display_name
    : item.name_original;
}

function getSpiceInfo(spiciness: NonNullable<MenuItem["facets"]>["spiciness"]): {
  label: string;
  symbol: string;
  isSpicy: boolean;
} | null {
  if (spiciness === 0) return { label: "Not spicy", symbol: "○", isSpicy: false };
  if (spiciness === 1) return { label: "Mild (1/3)", symbol: "▲", isSpicy: true };
  if (spiciness === 2) return { label: "Medium spicy (2/3)", symbol: "▲▲", isSpicy: true };
  if (spiciness === 3) return { label: "Very spicy (3/3)", symbol: "▲▲▲", isSpicy: true };
  return null;
}

/**
 * Menu dish card synced with Figma component "Dishes" (type="Menu",
 * node-id=4:192): 144×144 rounded-[4px] photo with #N corner badge,
 * HeadingParagraph (SM) + mono price, LG description, and "Details" link.
 */
export default function MenuItemCard({
  item,
  menuLanguage,
  effectivePrice,
  originalPrice,
  outOfStock,
  onOpen,
  className = "",
}: MenuItemCardProps) {
  const title = getTitle(item);
  const hasPhoto = Boolean(item.image_url);
  const spice = getSpiceInfo(item.facets?.spiciness);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group flex w-full min-w-[280px] items-start gap-6 text-left transition-opacity hover:opacity-90 ${className}`}
    >
      {hasPhoto && (
        <div className="relative shrink-0 pt-[5px]">
          <div className="size-[144px] overflow-hidden rounded-[4px] bg-surface-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image_url ?? ""}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          {item.dish_number !== null && (
            <span className="type-heading-sm absolute left-0 top-0 rounded-br-[12px] bg-surface py-0.5 pr-2 text-text">
              #{item.dish_number}
            </span>
          )}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col items-start gap-5">
        <div className="flex w-full flex-col items-start gap-1">
          {!hasPhoto && item.dish_number !== null && (
            <span className="type-label text-text-muted">
              #{item.dish_number}
            </span>
          )}
          <HeadingParagraph
            size="sm"
            as="h4"
            heading={
              <span className="group-hover:underline">{title}</span>
            }
            paragraph={
              <span lang={menuLanguage}>{item.name_original}</span>
            }
            className="w-full"
          />
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="type-price-md whitespace-nowrap text-accent">
              {fmtPrice(effectivePrice)}
            </span>
            {effectivePrice !== originalPrice && (
              <span className="text-xs text-text-muted line-through">
                {fmtPrice(originalPrice)}
              </span>
            )}
            {outOfStock && (
              <span className="badge-closed rounded-chip px-2 py-0.5 text-xs font-semibold">
                ✕ Out of stock
              </span>
            )}
            {item.source === "preview_placeholder" && (
              <span className="badge-allergen-unknown rounded-chip px-2 py-0.5 text-xs font-semibold">
                placeholder
              </span>
            )}
            {spice?.isSpicy && (
              <span className="text-xs font-semibold text-text-muted">
                {spice.symbol} {spice.label}
              </span>
            )}
          </div>
        </div>

        {item.highlight_story && (
          <p className="type-body-lg w-full text-text">
            {item.highlight_story}
          </p>
        )}

        <span className="type-action-md text-accent underline underline-offset-4">
          Details
        </span>
      </div>
    </button>
  );
}
