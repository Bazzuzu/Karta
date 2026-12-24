import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LiveVenueStatus from "@/components/LiveVenueStatus";
import MenuExplorer from "@/components/MenuExplorer";
import {
  buildSchemaOrgJsonLd,
  DAY_LABELS,
  DAY_ORDER,
  formatEur,
  formatUpdatedDate,
  getEffectiveState,
  getVenueOpenStatus,
  listVenueSlugs,
  loadVenueContext,
} from "@/lib/venue";
import { DOGS_LABELS } from "@/lib/types";

export const dynamic = "force-static";

export function generateStaticParams() {
  return listVenueSlugs().map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const ctx = loadVenueContext(slug);
  if (!ctx) return { title: "Venue not found | Karta" };
  return {
    title: `${ctx.venue.name} — smart menu | Karta`,
    description: ctx.venue.story.slice(0, 160),
  };
}

export default async function VenuePage({ params }: PageProps) {
  const { slug } = await params;
  const ctx = loadVenueContext(slug);
  if (!ctx) notFound();

  const { venue, items, offers, activeOverrides, madridDisplayTime } = ctx;
  const openStatus = getVenueOpenStatus(venue);
  const lastUpdatedDisplay = formatUpdatedDate(venue.last_updated_at);
  const jsonLd = buildSchemaOrgJsonLd(ctx);

  const logisticsRows: { label: string; value: string }[] = [];
  if (venue.logistics.address) {
    logisticsRows.push({ label: "Address", value: venue.logistics.address });
  }
  if (venue.logistics.phone) {
    logisticsRows.push({ label: "Phone", value: venue.logistics.phone });
  }
  if (venue.logistics.price_range) {
    logisticsRows.push({ label: "Price range", value: venue.logistics.price_range });
  }
  if (venue.logistics.reservations_policy) {
    logisticsRows.push({ label: "Reservations", value: venue.logistics.reservations_policy });
  }
  if (venue.logistics.wheelchair_accessible) {
    logisticsRows.push({ label: "Accessibility", value: venue.logistics.wheelchair_accessible });
  }
  if (venue.logistics.wifi) {
    logisticsRows.push({ label: "Wi-Fi", value: venue.logistics.wifi });
  }
  logisticsRows.push(
    {
      label: "Terrace",
      value:
        venue.logistics.terrace === true
          ? "Yes"
          : venue.logistics.terrace === false
            ? "No"
            : "Unknown",
    },
    {
      label: "High chairs",
      value:
        venue.logistics.high_chairs === true
          ? "Yes"
          : venue.logistics.high_chairs === false
            ? "No"
            : "Unknown",
    },
    {
      label: "Dogs",
      value: DOGS_LABELS[venue.logistics.dogs_allowed] ?? "Unknown",
    },
    {
      label: "Card payment",
      value:
        venue.logistics.card_payment === true
          ? "Yes"
          : venue.logistics.card_payment === false
            ? "No"
            : "Unknown",
    },
    {
      label: "Takeaway / delivery",
      value: `${venue.logistics.takeaway === true ? "takeaway: yes" : "takeaway: ask staff"}, ${
        venue.logistics.delivery === true ? "delivery: yes" : "delivery: ask staff"
      }`,
    },
  );
  if (venue.logistics.parking) {
    logisticsRows.push({ label: "Parking", value: venue.logistics.parking });
  }

  return (
    <div className="mx-auto min-h-dvh max-w-4xl px-4 pb-28 pt-5">
      <a href="#menu-content" className="skip-link visually-hidden">
        Skip to menu
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-7 space-y-3">
        <LiveVenueStatus
          schedule={venue.schedule}
          initialStatus={openStatus}
          initialDisplayTime={madridDisplayTime}
        />

        <h1
          id="menu-content"
          tabIndex={-1}
          className="font-display text-[2rem] font-bold leading-tight tracking-tight text-text"
        >
          {venue.name}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-text">
          {venue.story}
        </p>
      </header>

      <main className="space-y-7">
        {offers.length > 0 && (
          <section aria-label="Special offers">
            <h2 className="visually-hidden">Set menus &amp; combos</h2>
            <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
              {offers.map((offer) => {
                const eff = getEffectiveState(
                  "MenuOffer",
                  offer.id,
                  offer.price,
                  activeOverrides,
                );
                return (
                  <li
                    key={offer.id}
                    className="w-[78%] max-w-xs shrink-0 snap-start border-t border-dashed border-border-subtle pt-4 md:w-auto md:max-w-none"
                  >
                    <article className="flex h-full flex-col">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-bold leading-snug text-text">
                          {offer.name}
                        </h3>
                        <p className="shrink-0 text-lg font-bold tabular-nums text-accent">
                          {formatEur(eff.price)}
                        </p>
                      </div>
                      {offer.includes_extras.length > 0 && (
                        <p className="mt-1 text-sm text-text">
                          Included: {offer.includes_extras.join(" · ")}
                        </p>
                      )}
                      {offer.availability_rules.notes && (
                        <p className="mt-4 text-sm leading-relaxed text-text">
                          {offer.availability_rules.notes}
                        </p>
                      )}
                      {offer.included_groups.length > 0 && (
                        <details className="mt-auto pt-4">
                          <summary className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-accent underline underline-offset-4">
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
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <MenuExplorer
          venue={venue}
          lastUpdatedDisplay={lastUpdatedDisplay}
          items={items}
          offers={offers}
          activeOverrides={activeOverrides}
        />
      </main>

      <section aria-label="Hours and venue details" className="mt-10 space-y-2">
        <details className="rounded-card border border-border-subtle bg-surface p-3">
          <summary className="touch-target flex cursor-pointer items-center text-sm font-bold text-text">
            Opening hours &amp; holidays
          </summary>
          <table className="mt-2 w-full text-left text-sm">
            <caption className="visually-hidden">
              Opening hours for {venue.name} (Europe/Madrid)
            </caption>
            <tbody>
              {DAY_ORDER.map((day) => {
                const slots = venue.schedule.weekly[day] ?? [];
                return (
                  <tr
                    key={day}
                    className="border-t border-border-subtle first:border-t-0"
                  >
                    <th scope="row" className="py-1.5 pr-3 font-semibold text-text">
                      {DAY_LABELS[day]}
                    </th>
                    <td className="py-1.5 text-text-muted">
                      {slots.length === 0
                        ? "Closed"
                        : slots.map((s) => `${s.start}–${s.end}`).join(", ")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {venue.schedule.holiday_notes && (
            <p className="mt-2 text-xs text-text-muted">
              {venue.schedule.holiday_notes}
            </p>
          )}
        </details>

        <details className="rounded-card border border-border-subtle bg-surface p-3">
          <summary className="touch-target flex cursor-pointer items-center text-sm font-bold text-text">
            Address, amenities &amp; accessibility
          </summary>
          <dl className="mt-2 space-y-1.5 text-sm">
            {logisticsRows.map((row) => (
              <div key={row.label} className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-text">{row.label}:</dt>
                <dd className="text-text-muted">{row.value}</dd>
              </div>
            ))}
          </dl>
          {venue.logistics.notes && (
            <p className="mt-2 text-xs leading-relaxed text-text-muted">
              {venue.logistics.notes}
            </p>
          )}
        </details>
      </section>

      <footer className="mt-8 space-y-2 border-t border-border-subtle pt-4 text-xs leading-relaxed text-text-muted">
        <p>
          Companion to the printed menu. Last updated {lastUpdatedDisplay}.
          Always confirm live availability and severe allergy safety with your
          waiter.
        </p>
        <p>
          Machine-readable version for AI:{" "}
          <a href="llms.txt" className="font-semibold text-accent underline">
            llms.txt
          </a>
        </p>
      </footer>
    </div>
  );
}
