import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="mx-auto min-h-dvh max-w-2xl px-4 pb-16 pt-4">
      <a href="#menu-content" className="skip-link visually-hidden">
        Skip to menu
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-6 space-y-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <Link
            href="/"
            className="touch-target inline-flex items-center gap-1 font-semibold text-accent underline-offset-4 hover:underline"
          >
            <span aria-hidden="true">←</span>
            <span>Karta</span>
          </Link>
          <span className="text-xs text-text-muted">
            Updated: {lastUpdatedDisplay}
          </span>
        </div>

        <div>
          <h1
            id="menu-content"
            tabIndex={-1}
            className="font-display text-3xl font-bold leading-tight text-text"
          >
            {venue.name}
          </h1>
          <LiveVenueStatus
            schedule={venue.schedule}
            initialStatus={openStatus}
            initialDisplayTime={madridDisplayTime}
          />
        </div>

        <p className="text-sm leading-relaxed text-text-muted">{venue.story}</p>

        {/* Details disclosures — NO headings inside <summary> (a11y) */}
        <div className="space-y-2">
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
        </div>
      </header>

      <main className="space-y-8">
        {offers.length > 0 && (
          <section aria-labelledby="offers-heading" className="space-y-3">
            <h2 id="offers-heading" className="text-xl font-bold text-text">
              Set menus &amp; combos
            </h2>
            <ul className="space-y-3">
              {offers.map((offer) => {
                const eff = getEffectiveState(
                  "MenuOffer",
                  offer.id,
                  offer.price,
                  activeOverrides,
                );
                return (
                  <li key={offer.id}>
                    <article className="rounded-card border border-border bg-surface p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold text-text">
                          {offer.name}
                        </h3>
                        <p className="shrink-0 text-base font-bold text-accent">
                          {formatEur(eff.price)}
                        </p>
                      </div>
                      {offer.includes_extras.length > 0 && (
                        <p className="mt-1 text-sm text-text-muted">
                          Included: {offer.includes_extras.join(" · ")}
                        </p>
                      )}
                      {offer.availability_rules.notes && (
                        <p className="mt-1.5 text-xs text-text-muted">
                          {offer.availability_rules.notes}
                        </p>
                      )}
                      {offer.included_groups.length > 0 && (
                        <details className="mt-2">
                          <summary className="touch-target flex cursor-pointer items-center text-sm font-semibold text-accent">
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
                                  <ul className="mt-1 list-disc pl-5 text-text-muted">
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

      <footer className="mt-12 space-y-2 border-t border-border-subtle pt-4 text-xs leading-relaxed text-text-muted">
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
