import Link from "next/link";
import type { Metadata } from "next";
import { getAllStores, getCities } from "@/lib/hub";

export const metadata: Metadata = {
  title: "Vinyl Record Store Directory | Verified US Record Shops",
  description:
    "Find real vinyl record stores across the US. Every listing is independently sourced and cites where we verified it.",
};

export default function HomePage() {
  const cities = getCities();
  const stores = getAllStores();

  return (
    <>
      <section className="bg-groove-rings border-b-2 border-ink/10">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-amber">
            {cities.length} cities &middot; {stores.length} record stores
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Real record stores, not a scraped list.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/80">
            Every store below was found through direct research, cross-checked against the
            business&apos;s own site or an independent source, and cited. If we couldn&apos;t
            verify a shop was real and currently open, it isn&apos;t listed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/${city.slug}/`}
                className="rounded-full border-2 border-ink bg-ink px-5 py-2.5 font-display text-sm font-semibold text-cream transition hover:bg-amber hover:border-amber"
              >
                {city.name}, {city.state}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold tracking-tight">Cities in this directory</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {cities.map((city) => {
            const cityStores = stores.filter((s) => s.citySlug === city.slug);
            return (
              <Link
                key={city.slug}
                href={`/${city.slug}/`}
                className="group flex flex-col rounded-2xl border-2 border-ink/15 bg-white p-6 transition hover:border-amber hover:shadow-lg"
              >
                <span className="font-display text-xl font-bold">
                  {city.name}, {city.state}
                </span>
                <span className="mt-1 text-sm font-medium text-amber">
                  {cityStores.length} {cityStores.length === 1 ? "store" : "stores"} verified
                </span>
                <p className="mt-3 flex-1 text-sm text-ink/70">{city.blurb}</p>
                <span className="mt-4 font-display text-sm font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 group-hover:text-amber">
                  View {city.name} stores &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t-2 border-ink/10 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Why this directory exists
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-base font-semibold text-amber">
                Google, not guesswork
              </h3>
              <p className="mt-2 text-sm text-ink/70">
                Every listing started as a business Google itself categorizes as a &ldquo;Record
                store,&rdquo; a clean signal, then still got an independent sanity check before it
                shipped here.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-amber">
                Source-cited, always
              </h3>
              <p className="mt-2 text-sm text-ink/70">
                Every listing carries a note on exactly how we confirmed it&apos;s real, its own
                site, a review platform, or local press, so you can spot-check it yourself.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-amber">
                Built to grow, honestly
              </h3>
              <p className="mt-2 text-sm text-ink/70">
                This covers {cities.length} metros today. New cities get added only once each
                store in them clears the same verification bar, not before.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
