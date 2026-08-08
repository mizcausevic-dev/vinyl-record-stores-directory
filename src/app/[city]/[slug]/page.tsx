import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllStores, getStoreBySlugs, getCityBySlug, parseAddress } from "@/lib/hub";

export function generateStaticParams() {
  // Full enumeration (city + slug pairs) rather than relying on parent-child
  // generateStaticParams chaining, so `output: 'export'` reliably discovers
  // every /[city]/[slug]/ route regardless of build-tool version quirks.
  return getAllStores().map((store) => ({ city: store.citySlug, slug: store.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { city: string; slug: string };
}): Metadata {
  const store = getStoreBySlugs(params.city, params.slug);
  if (!store) return {};
  return {
    title: `${store.name} | ${store.city}, ${store.state}`,
    description: store.description,
  };
}

export default function StorePage({ params }: { params: { city: string; slug: string } }) {
  const city = getCityBySlug(params.city);
  if (!city) notFound();

  const store = getStoreBySlugs(params.city, params.slug);
  if (!store) notFound();

  const { streetAddress, addressLocality, addressRegion, postalCode } = parseAddress(store.address);

  // schema.org Store (a LocalBusiness subtype for retail businesses), used
  // instead of the board-game-cafes template's plain LocalBusiness: a record
  // store is retail, not a hours-and-service local business the way a cafe is.
  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `/${city.slug}/${store.slug}/`,
    name: store.name,
    description: store.description,
    ...(store.website ? { url: store.website } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality,
      addressRegion,
      ...(postalCode ? { postalCode } : {}),
      addressCountry: "US",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: `${city.name}, ${city.state}`, item: `/${city.slug}/` },
      {
        "@type": "ListItem",
        position: 3,
        name: store.name,
        item: `/${city.slug}/${store.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-6 py-14">
        <nav className="text-sm text-ink/60">
          <Link href="/" className="hover:text-amber">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/${city.slug}/`} className="hover:text-amber">
            {city.name}
          </Link>
          <span className="mx-2">/</span>
          <span>{store.name}</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {store.name}
        </h1>
        <p className="mt-2 text-ink/60">{store.address}</p>

        <p className="mt-6 text-lg leading-relaxed text-ink/85">{store.description}</p>

        {store.website && (
          <a
            href={store.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 font-display text-sm font-semibold text-cream transition hover:bg-amber hover:border-amber"
          >
            Visit official site &rarr;
          </a>
        )}

        <div className="mt-10 rounded-2xl border-2 border-burgundy/30 bg-burgundy/5 p-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-burgundy">
            How we verified this listing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">{store.sourceNote}</p>
        </div>

        <div className="mt-10">
          <Link
            href={`/${city.slug}/`}
            className="font-display text-sm font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:text-amber"
          >
            &larr; Back to all {city.name} record stores
          </Link>
        </div>
      </article>
    </>
  );
}
