import Link from "next/link";
import { listVenueSlugs, loadVenueContext } from "@/lib/venue";

export const dynamic = "force-static";

export default function HomePage() {
  const slugs = listVenueSlugs();
  const venues = slugs
    .map((slug) => loadVenueContext(slug))
    .filter((v): v is NonNullable<typeof v> => v !== null);

  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">
          Karta · Dénia MVP
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-text">
          Понятное меню рядом с бумажным
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          Компаньон к меню ресторана: перевод и объяснение блюд, честные статусы
          аллергенов (EU Reg 1169/2011), время работы по{" "}
          <span>Europe/Madrid</span> и помощник, который ссылается на реальные
          позиции меню.
        </p>
      </header>

      <main className="flex-1">
        <section aria-labelledby="venues-heading">
          <h2 id="venues-heading" className="text-lg font-bold text-text">
            Доступные заведения
          </h2>
          {venues.length === 0 ? (
            <p className="mt-3 rounded-card border border-border-subtle bg-surface p-4 text-text-muted">
              Заведения ещё не скомпилированы. Запустите{" "}
              <code>npm run compile:data</code>.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {venues.map((ctx) => (
                <li key={ctx.venue.id}>
                  <Link
                    href={`/${ctx.venue.slug}`}
                    className="touch-target flex items-center justify-between gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:bg-surface-subtle"
                  >
                    <div>
                      <p className="text-lg font-bold text-text">
                        {ctx.venue.name}
                      </p>
                      <p className="mt-1 text-sm text-text-muted">
                        {ctx.items.length} позиций · {ctx.offers.length}{" "}
                        предложений
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-lg font-bold text-accent"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="mt-12 border-t border-border-subtle pt-4 text-sm text-text-muted">
        Данные хранятся в Git и проверяются по схеме перед публикацией.
      </footer>
    </div>
  );
}
