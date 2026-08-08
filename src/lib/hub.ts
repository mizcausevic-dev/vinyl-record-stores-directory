import { vinylRecordStores, type VinylRecordStore } from "@/data/vinyl-record-stores-bundle";

export type { VinylRecordStore };

export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  blurb: string;
}

/**
 * Editorial copy per city. Not sourced data (no facts about specific
 * businesses live here), just directory framing text. Add a new city here
 * when its stores are added to data/vinyl_record_stores.json.
 */
const CITY_BLURBS: Record<string, string> = {
  "new-york":
    "New York's record shops run from Greenwich Village institutions that have outlasted three formats of decline to newer Brooklyn crate-digging spots built for a generation that never bought a CD.",
  "los-angeles":
    "Los Angeles has the deepest bench in this directory, a sprawl of Hollywood and Melrose storefronts alongside neighborhood shops from Palms to West Adams, anchored by Amoeba as the city's best-known destination.",
  dallas:
    "Dallas's record stores cluster around the Bishop Arts District and downtown, small, independently run shops built more on relationships with regular diggers than foot traffic.",
  houston:
    "Houston's scene spans specialty Latin-music dealers, buy-sell-trade shops, and neighborhood stores that have quietly operated for decades without much national attention.",
  washington:
    "Washington DC's record stores are concentrated along U Street and in Northeast, several with roots in the city's go-go and punk scenes.",
  miami:
    "Miami's shops lean toward Latin, dance, and DJ-culture vinyl, small storefronts in Wynwood and Little Haiti built for crate-diggers over casual browsers.",
  philadelphia:
    "Philadelphia's stores are spread across Fishtown, Fairmount, and Germantown, a mix of genre specialists and general used-vinyl shops with real depth in their bins.",
  atlanta:
    "Atlanta's record store scene centers on Little Five Points and East Atlanta, longtime independent shops that have anchored those neighborhoods through multiple waves of vinyl's ups and downs.",
  phoenix:
    "Phoenix's shops are scattered from Central Avenue to the East Valley, small operations built on buy-sell-trade counters and regulars who know the owners by name.",
  boston:
    "Boston's record stores run from Beacon Hill research-library-style shops to Allston's long-running used-vinyl standbys, serving a college-town crate-digging crowd.",
  "san-francisco":
    "San Francisco has the second-deepest bench in this directory, a dense cluster of Haight Street shops plus scattered neighborhood stores from the Mission to the Richmond, with Amoeba as its most famous address.",
  detroit:
    "Detroit's record stores sit close to the city's outsized musical legacy, from Motown to techno, including Jack White's Third Man Records pressing plant and storefront.",
  minneapolis:
    "Minneapolis's scene is anchored by Electric Fetus, a longtime local institution, alongside smaller South Minneapolis shops built around buy-trade counters.",
  "san-diego":
    "San Diego's record stores are a small but committed group, appointment-only collector shops alongside walk-in stores built for regular diggers.",
  tampa:
    "Tampa's record stores are concentrated in Seminole Heights, a short strip of independent shops serving the city's small but dedicated vinyl scene.",
  baltimore:
    "Baltimore's record stores cluster in Charles Village, Fells Point, and Hampden, independent shops with deep punk, soul, and jazz specialties.",
  denver:
    "Denver's record store scene is dense for its size, anchored by long-running shops on South Broadway alongside newer boutique stores across the city.",
};

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getAllStores(): VinylRecordStore[] {
  return vinylRecordStores;
}

export function getCities(): CityInfo[] {
  const bySlug = new Map<string, CityInfo>();
  for (const store of vinylRecordStores) {
    if (!bySlug.has(store.citySlug)) {
      bySlug.set(store.citySlug, {
        slug: store.citySlug,
        name: store.city,
        state: store.state,
        blurb: CITY_BLURBS[store.citySlug] ?? `Vinyl record stores in ${store.city}, ${store.state}.`,
      });
    }
  }
  return Array.from(bySlug.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function getCityBySlug(citySlug: string): CityInfo | undefined {
  return getCities().find((c) => c.slug === citySlug);
}

export function getStoresByCity(citySlug: string): VinylRecordStore[] {
  return vinylRecordStores
    .filter((store) => store.citySlug === citySlug)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getStoreBySlugs(citySlug: string, storeSlug: string): VinylRecordStore | undefined {
  return vinylRecordStores.find((store) => store.citySlug === citySlug && store.slug === storeSlug);
}

export function getStoreCount(): number {
  return vinylRecordStores.length;
}

export interface ParsedAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
}

/**
 * Best-effort parse of a "Street, [Suite,] City, ST ZIP" address string into
 * schema.org PostalAddress parts, for JSON-LD only. Falls back gracefully
 * (empty postal code, etc.) rather than throwing on an address without a
 * ZIP, since a couple of listings intentionally omit ZIP precision.
 */
export function parseAddress(address: string): ParsedAddress {
  const parts = address.split(",").map((p) => p.trim());
  const stateZip = parts[parts.length - 1] ?? "";
  const addressLocality = parts[parts.length - 2] ?? "";
  const streetAddress = parts.slice(0, Math.max(parts.length - 2, 1)).join(", ");

  const stateZipMatch = stateZip.match(/^([A-Z]{2})\s*(\d{5}(-\d{4})?)?$/);
  const addressRegion = stateZipMatch?.[1] ?? stateZip;
  const postalCode = stateZipMatch?.[2] ?? "";

  return { streetAddress, addressLocality, addressRegion, postalCode };
}

export { slugToTitle };
