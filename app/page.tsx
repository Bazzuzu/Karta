import Link from "next/link";
import QRCode from "qrcode";
import { listVenueSlugs, loadVenueContext } from "@/lib/venue";

export const dynamic = "force-static";

function buildPublicVenueUrl(slug: string): string {
  const origin = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://bazzuzu.github.io"
  ).replace(/\/+$/, "");
  const rawBase = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "/Karta";
  const basePath =
    rawBase && rawBase !== "/"
      ? rawBase.startsWith("/")
        ? rawBase.replace(/\/+$/, "")
        : `/${rawBase.replace(/\/+$/, "")}`
      : "";
  return `${origin}${basePath}/${slug}/`;
}

export default async function HomePage() {
  const slugs = listVenueSlugs();
  const venues = await Promise.all(
    slugs
      .map((slug) => loadVenueContext(slug))
      .filter((v): v is NonNullable<typeof v> => v !== null)
      .map(async (ctx) => {
        const publicUrl = buildPublicVenueUrl(ctx.venue.slug);
        const svg = await QRCode.toString(publicUrl, {
          type: "svg",
          margin: 2,
          width: 240,
          errorCorrectionLevel: "M",
        });
        const qrDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        return { ctx, publicUrl, qrDataUrl };
      }),
  );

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
          <span>Europe/Madrid</span> и передача контекста в ваш ИИ.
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
            <ul className="mt-4 space-y-4">
              {venues.map(({ ctx, publicUrl, qrDataUrl }) => (
                <li
                  key={ctx.venue.id}
                  className="rounded-card border border-border bg-surface p-4"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-3">
                      <div>
                        <h3 className="text-xl font-bold text-text">
                          {ctx.venue.name}
                        </h3>
                        <p className="mt-1 text-sm text-text-muted">
                          {ctx.items.length} позиций · {ctx.offers.length}{" "}
                          предложений
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/${ctx.venue.slug}`}
                          className="touch-target inline-flex items-center gap-2 rounded-control bg-accent px-4 py-2 text-sm font-bold text-accent-text transition-colors hover:bg-accent-hover"
                        >
                          <span>Открыть меню</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                        <a
                          href={qrDataUrl}
                          download={`qr-${ctx.venue.slug}.svg`}
                          className="touch-target inline-flex items-center rounded-control border border-border bg-surface px-4 py-2 text-sm font-semibold text-text hover:bg-surface-subtle"
                        >
                          Скачать QR (SVG)
                        </a>
                      </div>

                      <p className="break-all text-xs text-text-muted">
                        {publicUrl}
                      </p>
                    </div>

                    <div className="shrink-0 self-start rounded-control border border-border-subtle bg-qr-surface p-2 sm:self-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={qrDataUrl}
                        alt={`QR-код для перехода к меню: ${ctx.venue.name}`}
                        width={168}
                        height={168}
                        className="block h-[168px] w-[168px]"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="mt-12 border-t border-border-subtle pt-4 text-sm text-text-muted">
        Наведите камеру телефона на QR-код, чтобы открыть меню, или скачайте SVG
        для печати на стол.
      </footer>
    </div>
  );
}
