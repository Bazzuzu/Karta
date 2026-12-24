import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LiveVenueStatus from "@/components/LiveVenueStatus";
import MenuExplorer from "@/components/MenuExplorer";
import {
  buildSchemaOrgJsonLd,
  DAY_LABELS_RU,
  DAY_ORDER,
  formatEur,
  formatUpdatedDateRu,
  getEffectiveState,
  getVenueOpenStatus,
  listVenueSlugs,
  loadVenueContext,
} from "@/lib/venue";
import { DOGS_LABELS_RU } from "@/lib/types";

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
  if (!ctx) return { title: "Заведение не найдено | Karta" };
  return {
    title: `${ctx.venue.name} — понятное меню | Karta`,
    description: ctx.venue.story.slice(0, 160),
  };
}

export default async function VenuePage({ params }: PageProps) {
  const { slug } = await params;
  const ctx = loadVenueContext(slug);
  if (!ctx) notFound();

  const { venue, items, offers, activeOverrides, madridDisplayTime } = ctx;
  const openStatus = getVenueOpenStatus(venue);
  const lastUpdatedDisplay = formatUpdatedDateRu(venue.last_updated_at);
  const jsonLd = buildSchemaOrgJsonLd(ctx);

  const logisticsRows: { label: string; value: string }[] = [];
  if (venue.logistics.address) {
    logisticsRows.push({ label: "Адрес", value: venue.logistics.address });
  }
  if (venue.logistics.phone) {
    logisticsRows.push({ label: "Телефон", value: venue.logistics.phone });
  }
  if (venue.logistics.price_range) {
    logisticsRows.push({ label: "Средний чек", value: venue.logistics.price_range });
  }
  if (venue.logistics.reservations_policy) {
    logisticsRows.push({ label: "Бронирование", value: venue.logistics.reservations_policy });
  }
  if (venue.logistics.wheelchair_accessible) {
    logisticsRows.push({ label: "Доступность", value: venue.logistics.wheelchair_accessible });
  }
  if (venue.logistics.wifi) {
    logisticsRows.push({ label: "Wi-Fi", value: venue.logistics.wifi });
  }
  logisticsRows.push(
    {
      label: "Терраса",
      value:
        venue.logistics.terrace === true
          ? "Да"
          : venue.logistics.terrace === false
            ? "Нет"
            : "Неизвестно",
    },
    {
      label: "Детские стульчики",
      value:
        venue.logistics.high_chairs === true
          ? "Да"
          : venue.logistics.high_chairs === false
            ? "Нет"
            : "Неизвестно",
    },
    {
      label: "Собаки",
      value: DOGS_LABELS_RU[venue.logistics.dogs_allowed] ?? "Неизвестно",
    },
    {
      label: "Оплата картой",
      value:
        venue.logistics.card_payment === true
          ? "Да"
          : venue.logistics.card_payment === false
            ? "Нет"
            : "Неизвестно",
    },
    {
      label: "На вынос / доставка",
      value: `${venue.logistics.takeaway === true ? "на вынос — да" : "на вынос — уточнить"}, ${
        venue.logistics.delivery === true ? "доставка — да" : "доставка — уточнить"
      }`,
    },
  );
  if (venue.logistics.parking) {
    logisticsRows.push({ label: "Парковка", value: venue.logistics.parking });
  }

  return (
    <div className="mx-auto min-h-dvh max-w-2xl px-4 pb-16 pt-4">
      <a href="#menu-content" className="skip-link visually-hidden">
        Перейти к меню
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
            Обновлено: {lastUpdatedDisplay}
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
              Часы работы и праздники
            </summary>
            <table className="mt-2 w-full text-left text-sm">
              <caption className="visually-hidden">
                Расписание работы {venue.name} (Europe/Madrid)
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
                        {DAY_LABELS_RU[day]}
                      </th>
                      <td className="py-1.5 text-text-muted">
                        {slots.length === 0
                          ? "Выходной"
                          : slots
                              .map((s) => `${s.start}–${s.end}`)
                              .join(", ")}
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
              Адрес, удобства и доступность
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
              Комбо и спецпредложения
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
                          Включено: {offer.includes_extras.join(" · ")}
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
                            Состав предложения
                          </summary>
                          <div className="mt-2 space-y-2 text-sm">
                            {offer.included_groups.map((g, i) => (
                              <div key={i}>
                                <p className="font-semibold text-text">
                                  {g.label}
                                  {g.pick_count ? ` (выбрать: ${g.pick_count})` : ""}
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
          Компаньон к бумажному меню. Данные обновлены {lastUpdatedDisplay}.
          Наличие позиций в реальном времени и безопасность при тяжёлой
          аллергии всегда уточняйте у официанта.
        </p>
        <p>
          Машиночитаемая версия для ИИ:{" "}
          <a href="llms.txt" className="font-semibold text-accent underline">
            llms.txt
          </a>
        </p>
      </footer>
    </div>
  );
}
