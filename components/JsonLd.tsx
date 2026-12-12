import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// sameAs identifica la stessa persona; progetti e interventi restano entità distinte.
const socialSameAs = Object.values(site.social).filter((u) => u.startsWith("http"));
// Fonti terze (Wikidata, Crunchbase, …): pesano più dei social perché non le controlli.
const externalSameAs = Object.entries(site.externalProfiles).filter(([key, url]) => key !== "tedTalk" && url.startsWith("http")).map(([, url]) => url);
const AEDIX = projects.find((p) => p.slug === "aedix")!;

export const personSchema: Json = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.domain}/#florin`,
  name: site.name,
  url: site.domain,
  image: `${site.domain}/florin.jpg`,
  jobTitle: "Imprenditore · Founder & CEO di AEDIX",
  description: site.description,
  knowsAbout: [
    "Software gestionale per imprese edili",
    "Marketing per imprese edili",
    "Vendita nel settore edile",
    "Controllo di gestione edilizia",
    "Digitalizzazione delle imprese di costruzioni",
  ],
  worksFor: { "@id": `${AEDIX.url}#organization` },
  affiliation: projects.map((p) => ({ "@type": "Organization", name: p.name, url: p.url })),
  sameAs: [...externalSameAs, ...socialSameAs],
  subjectOf: { "@type": "CreativeWork", name: "Come Realizzare i Propri Obiettivi — TEDxCoriano", url: site.externalProfiles.tedTalk },
};

// Organizzazione principale: AEDIX (casa madre). I brand sono subOrganization/brand.
export const organizationSchema: Json = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${AEDIX.url}#organization`,
  name: "AEDIX",
  url: AEDIX.url,
  logo: `${site.domain}/brands/aedix.png`,
  description: AEDIX.description,
  founder: { "@id": `${site.domain}/#florin` },
  areaServed: "IT",
  knowsAbout: [...new Set(projects.flatMap((p) => p.knowsAbout))],
  subOrganization: projects
    .filter((p) => p.slug !== "aedix")
    .map((p) => ({ "@type": "Organization", name: p.name, url: p.url, description: p.tagline })),
  brand: projects.filter((p) => p.slug !== "aedix").map((p) => ({ "@type": "Brand", name: p.name, url: p.url })),

};

// ItemList dei brand → aiuta i sitelink e la comprensione dell'ecosistema (GEO/AEO).
export function ecosystemItemListSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ecosistema AEDIX per l'impresa edile",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: p.url,
      name: p.name,
      description: p.tagline,
    })),
  };
}

/** ProfilePage per /chi-sono: dice a Google e agli LLM che quella pagina È la persona.
 *  Usa lo stesso @id del Person, così i due nodi si fondono in un'unica entità. */
export const profilePageSchema: Json = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site.domain}/chi-sono#profilepage`,
  url: `${site.domain}/chi-sono`,
  name: `Chi è ${site.name}`,
  description: site.bio.short,
  inLanguage: "it-IT",
  mainEntity: { "@id": `${site.domain}/#florin` },
  isPartOf: { "@id": `${site.domain}/#website` },
};

export const websiteSchema: Json = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.domain}/#website`,
  url: site.domain,
  name: site.name,
  inLanguage: "it-IT",
  publisher: { "@id": `${site.domain}/#florin` },
};

export function breadcrumbSchema(items: { name: string; url: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  wordCount?: number;
  author?: { "@type": "Organization"; name: string; url: string };
  image?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    image: opts.image ?? `${site.domain}/opengraph-image`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: "it-IT",
    author: opts.author ?? { "@id": `${site.domain}/#florin` },
    // L'@id deve coincidere con quello dichiarato in organizationSchema (AEDIX),
    // altrimenti il publisher resta un nodo vuoto per Google e gli LLM.
    publisher: { "@id": `${AEDIX.url}#organization` },
    isPartOf: { "@id": `${site.domain}/#website` },
    mainEntityOfPage: opts.url,
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
  };
}
