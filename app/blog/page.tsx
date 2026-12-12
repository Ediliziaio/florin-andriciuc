import Image from "next/image";
import { PriorityReading } from "@/components/PriorityReading";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Pill, CtaBand } from "@/components/ui";
import { IconArrow } from "@/components/Icons";
import { ArticleIllustration, kindFromProject } from "@/components/ArticleIllustration";
import { publishedArticles } from "@/lib/articles";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

// ISR: gli articoli programmati compaiono da soli alla loro data.
export const revalidate = 3600;

// Blog schema con l'elenco dei post USCITI: aiuta Google e gli LLM a
// capire il perimetro editoriale del sito in una sola lettura.
// Calcolato a render time per rispettare la pubblicazione programmata.
function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.domain}/blog#blog`,
    url: `${site.domain}/blog`,
    name: `Blog di ${site.name}`,
    description:
      "Idee pratiche per l’impresa edile: gestione, marketing, vendita e numeri. Articoli di Florin Andriciuc e guide della Redazione.",
    inLanguage: "it-IT",
    author: { "@id": `${site.domain}/#florin` },
    isPartOf: { "@id": `${site.domain}/#website` },
    blogPost: publishedArticles().map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: `${site.domain}/blog/${a.slug}`,
      datePublished: a.date,
      ...(a.updated ? { dateModified: a.updated } : {}),
      author: a.author ? { "@type": "Organization", name: a.author, url: `${site.domain}/blog` } : { "@id": `${site.domain}/#florin` },
    })),
  };
}

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Idee pratiche per l’impresa edile: gestione, marketing, vendita e numeri. Articoli di Florin Andriciuc e guide della Redazione.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogPage() {
  const [featured, ...rest] = publishedArticles();
  return (
    <>
      <JsonLd data={blogSchema()} />
      <PageHero
        eyebrow="Il blog"
        crumb="Blog"
        path="/blog"
        cta={false}
        title={<>Idee dritte per far crescere l&apos;<span className="text-gradient">impresa edile</span></>}
        intro="Le cose che, da imprenditore, avrei voluto sapere prima. Gestione, marketing, vendita e numeri — spiegati come al bar, non come in aula."
      />

      <section className="container-fa py-20 sm:py-28">
        {/* Articolo in evidenza */}
        <Reveal>
          <Link
            href={`/blog/${featured.slug}`}
            className="card-lift group grid overflow-hidden rounded-[1.75rem] border border-line bg-white md:grid-cols-2 hover:border-brand-400"
          >
            <div className="relative flex min-h-[220px] items-center justify-center bg-gradient-to-br from-brand-50 to-accent-100 p-8">
              <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
              <span className="absolute left-6 top-6 z-10 inline-flex w-fit rounded-full bg-navy-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">In evidenza</span>
              {featured.author && featured.cover ? (
                <Image src={featured.cover} alt={featured.coverAlt ?? featured.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              ) : (
                <ArticleIllustration kind={kindFromProject(featured.relatedProject)} className="relative block h-auto w-full max-w-[280px]" />
              )}
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>{formatDate(featured.date)}</span><span>·</span><span>{featured.readingTime}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-navy-900 group-hover:text-brand-700">
                {featured.title}
              </h2>
              <p className="mt-3 text-muted leading-relaxed">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-bold text-accent-600">
                Leggi l&apos;articolo <IconArrow className="arrow h-4 w-4" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Griglia */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <Link href={`/blog/${a.slug}`} className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-white p-6 hover:border-brand-400">
                {a.author && a.cover && <Image src={a.cover} alt={a.coverAlt ?? a.title} width={1200} height={630} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="mb-4 aspect-[1200/630] w-full rounded-xl object-cover" />}
                <div className="flex items-center gap-2 text-xs">
                  <Pill>{a.category}</Pill>
                  <span className="text-muted">{a.readingTime}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-900 group-hover:text-brand-700">{a.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted leading-relaxed">{a.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs text-muted">{formatDate(a.date)}</span>
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-accent-600">
                    Leggi <IconArrow className="arrow h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <PriorityReading current="/blog" />
      <CtaBand secondary={{ label: "Scopri l'ecosistema", href: "/ecosistema" }} />
      <div className="h-4" />
    </>
  );
}
