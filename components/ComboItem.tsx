import HeadingParagraph from "@/components/HeadingParagraph";
import type { MenuOffer } from "@/lib/types";
import { formatEur } from "@/lib/venue";

interface ComboItemProps {
  offer: MenuOffer;
  effectivePrice: number | null;
  className?: string;
}

/**
 * Promo / set-menu card synced with Figma component "Combo item"
 * (node-id=4:133): dashed top divider, HeadingParagraph (MD) + mono price,
 * body notes (LG), and expandable "What's included" action link.
 */
export default function ComboItem({
  offer,
  effectivePrice,
  className = "",
}: ComboItemProps) {
  return (
    <article
      className={`flex h-full flex-col items-start gap-5 border-t border-dashed border-border-subtle pt-5 ${className}`}
    >
      <div className="flex w-full items-start gap-2">
        <HeadingParagraph
          size="md"
          as="h3"
          heading={offer.name}
          paragraph={
            offer.includes_extras.length > 0
              ? `Included: ${offer.includes_extras.join(" · ")}`
              : undefined
          }
          className="min-w-0 flex-1"
        />
        <p className="type-price-md shrink-0 whitespace-nowrap text-accent">
          {formatEur(effectivePrice)}
        </p>
      </div>

      {offer.availability_rules.notes && (
        <p className="type-body-lg w-full text-text">
          {offer.availability_rules.notes}
        </p>
      )}

      {offer.included_groups.length > 0 && (
        <details className="mt-auto w-full">
          <summary className="type-action-md inline-flex min-h-[44px] cursor-pointer items-center text-accent underline underline-offset-4">
            What&apos;s included
          </summary>
          <div className="mt-2 space-y-2 text-sm">
            {offer.included_groups.map((g, i) => (
              <div key={i}>
                <p className="font-semibold text-text">
                  {g.label}
                  {g.pick_count ? ` (pick ${g.pick_count})` : ""}
                </p>
                {g.options_text.length > 0 && (
                  <ul className="mt-0.5 list-disc pl-5 text-text-muted">
                    {g.options_text.map((opt, oi) => (
                      <li key={oi}>{opt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </details>
      )}
    </article>
  );
}
