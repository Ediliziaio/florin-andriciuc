import Image from "next/image";
import { PriorityReading } from "@/components/PriorityReading";
import { articleHeadings } from "@/lib/article-headings";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, publishedArticles, todayISO } from "@/lib/articles";

// ISR: un articolo con data futura risponde 404 fino alla sua data, poi
// alla prima rigenerazione dopo la mezzanotte diventa visibile da solo.
export const revalidate = 3600;
import { projects } from "@/lib/projects";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleIllustration, kindFromProject } from "@/components/ArticleIllustration";
import { ShareButtons } from "@/components/ShareButtons";
import { ReadingProgress } from "@/components/ReadingProgress";
import { TrackView } from "@/components/TrackView";
import { Reveal } from "@/components/Reveal";
import { FaqSection, Pill } from "@/components/ui";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";
import { IconArrow, IconExternal } from "@/components/Icons";
import { site } from "@/lib/site";

export function generateStaticParams() {
  // Al build vengono prerenderizzati solo gli articoli già usciti; quelli
  // programmati vengono renderizzati on-demand alla loro data (dynamicParams).
  return publishedArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a || a.date > todayISO()) return { title: "Articolo non trovato" };
  return {
    // Titolo assoluto (senza suffisso "— Florin Andriciuc"): i titoli editoriali
    // sono già lunghi e il suffisso li porterebbe sempre oltre i 60 char della SERP.
    title: { absolute: a.seoTitle ?? a.title },
    description: a.seoDescription ?? a.excerpt,
    ...(a.author ? { authors: [{ name: a.author, url: a.author === "Redazione" ? `${site.domain}/blog` : site.domain }] } : {}),
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      url: `${site.domain}/blog/${a.slug}`,
      images: a.cover ? [a.cover] : [`/blog/${a.slug}/opengraph-image`],
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
}

function countWords(a: NonNullable<ReturnType<typeof getArticle>>) {
  const text = a.body
    .map((b) => ("text" in b ? b.text : b.type === "ul" ? b.items.join(" ") : ""))
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a || a.date > todayISO()) notFound();

  const related = a.relatedProject ? projects.find((p) => p.slug === a.relatedProject) : undefined;
  // "Continua a leggere": prima gli articoli della stessa leva/categoria,
  // poi i più recenti — link interni tematici, non casuali.
  const others = publishedArticles().filter((x) => x.slug !== a.slug);
  const sameTopic = others.filter(
    (x) => (a.relatedProject && x.relatedProject === a.relatedProject) || x.category === a.category,
  );
  // Il secondo posto va all'articolo che segue nell'elenco (a giro): con i soli
  // criteri tematici alcuni articoli non comparivano mai e avevano come unico
  // link interno l'indice del blog.
  const published = publishedArticles();
  const position = published.findIndex((x) => x.slug === a.slug);
  const next = position >= 0 && published.length > 1 ? published[(position + 1) % published.length] : undefined;
  const ranked = [...sameTopic, ...others.filter((x) => !sameTopic.includes(x))];
  const more = next
    ? [...ranked.filter((x) => x.slug !== next.slug).slice(0, 1), next]
    : ranked.slice(0, 2);
  const url = `${site.domain}/blog/${a.slug}`;
  const headings = articleHeadings(a.body);

  return (
    <>
      <ReadingProgress />
      <TrackView event="ViewContent" name={a.title} category={a.category} />
      <JsonLd
        data={[
          articleSchema({ headline: a.title, description: a.excerpt, url, datePublished: a.date, dateModified: a.updated, image: a.cover ? `${site.domain}${a.cover}` : `${url}/opengraph-image`, wordCount: countWords(a), ...(a.author === "Redazione" ? { author: { "@type": "Organization", name: a.author, url: `${site.domain}/blog` } } : {}) }),
          breadcrumbSchema([
            { name: "Home", url: site.domain },
            { name: "Blog", url: `${site.domain}/blog` },
            { name: a.title, url },
          ]),
          // FAQPage lo emette già <FaqSection> in fondo alla pagina (evita duplicati).
        ]}
      />

      {/* Hero articolo */}
      <section className="relative overflow-hidden border-b border-line bg-bg-soft">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-200/40 blur-3xl" />
        <div className="container-fa relative py-14 sm:py-20">
          <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-brand-600">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-navy-900">{a.category}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="flex items-center gap-3 text-sm">
                <Pill>{a.category}</Pill>
                <span className="text-muted">{formatDate(a.date)} · {a.readingTime} di lettura</span>
              </div>
              <h1 className="mt-5 text-[2.2rem] sm:text-[3rem] font-extrabold leading-[1.06]">{a.title}</h1>
              <p className="mt-5 text-lg text-muted leading-relaxed">{a.excerpt}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 font-display text-sm font-extrabold text-white" aria-hidden="true">{a.author === "Redazione" ? "R" : "FA"}</span>
                <div className="leading-tight">
                  <p className="font-display text-sm font-bold text-navy-900">{a.author ?? "Florin Andriciuc"}</p>
                  {a.author !== "Redazione" && <p className="text-xs text-muted">{site.role}</p>}
                </div>
              </div>
              {/* Aggiungi ai preferiti su Google: link diretto, senza script di Google */}
              <div className="gpref-wrap">
                <a
                  className="gpref"
                  href="https://www.google.com/preferences/favorites?q=florinandriciuc.com"
                  target="_blank"
                  rel="noopener"
                  aria-label="Aggiungi Florin Andriciuc ai preferiti su Google"
                >
                  <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                  <span>Aggiungi ai preferiti su Google</span>
                </a>
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <ShareButtons url={url} title={a.title} />
              </div>
            </div>

            {/* Copertina editoriale o illustrazione dei contenuti precedenti */}
            <div className={a.cover ? "" : "hidden lg:block"}>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
                <div className="relative">
                  {a.cover ? <Image src={a.cover} alt={a.coverAlt ?? a.title} width={1200} height={630} sizes="(min-width: 1024px) 480px, 100vw" priority className="h-auto w-full rounded-xl" /> : <ArticleIllustration kind={kindFromProject(a.relatedProject)} className="block h-auto w-full" />}
                  {a.coverCaption ? <p className="mt-3 text-center text-xs leading-relaxed text-muted">{a.coverCaption}</p> : <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-accent-600">{a.category}</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corpo */}
      <article className="container-fa py-16 sm:py-20">
        {headings.length >= 4 && (
          <details className="prose-fa mb-10 rounded-2xl border border-line bg-bg-soft p-5">
            <summary className="cursor-pointer font-display font-bold text-navy-900">Indice dell’articolo</summary>
            <nav aria-label="Indice dell’articolo" className="mt-4">
              <ol className="grid gap-2 text-sm text-brand-700">{headings.map(heading => <li key={heading.id}><a href={`#${heading.id}`} className="underline underline-offset-4">{heading.text}</a></li>)}</ol>
            </nav>
          </details>
        )}
        <ArticleBody blocks={a.body} projectSlug={a.relatedProject} />
        <PriorityReading current={`/blog/${a.slug}`} />

        {/* CTA brand collegato */}
        {related && (
          <Reveal>
            <div className="prose-fa mt-12">
              <div className="not-prose relative overflow-hidden rounded-2xl border border-line bg-navy-900 p-7 sm:p-8">
                <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/25 blur-2xl" />
                <p className="relative text-xs font-semibold uppercase tracking-wider text-gold-400">Dall&apos;ecosistema</p>
                <h3 className="relative mt-2 font-display text-xl font-bold text-white">{related.name} — {related.tagline}</h3>
                <p className="relative mt-2 text-brand-100/85 leading-relaxed">{related.description}</p>
                <a href={related.url} target="_blank" rel="noopener noreferrer" className="relative btn btn-primary mt-5">
                  Scopri {related.name}
                  <IconExternal className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        )}

        {/* Condivisione a fine articolo */}
        <div className="prose-fa mt-12 border-t border-line pt-8">
          <p className="mb-4 font-display text-lg font-bold text-navy-900">Ti è stato utile? Passa parola.</p>
          <ShareButtons url={url} title={a.title} />
        </div>
      </article>

      {a.faq && a.faq.length > 0 && <FaqSection title="Domande frequenti" intro="" items={a.faq} />}

      {/* Altri articoli */}
      <section className="bg-bg-soft py-20">
        <div className="container-fa">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-navy-900">Continua a leggere</h2>
            <Link href="/blog" className="btn btn-ghost">Tutti gli articoli<IconArrow className="arrow h-4 w-4" /></Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/blog/${m.slug}`} className="card-lift group rounded-2xl border border-line bg-white p-6 hover:border-brand-400">
                <div className="flex items-center gap-2 text-xs"><Pill>{m.category}</Pill><span className="text-muted">{m.readingTime}</span></div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy-900 group-hover:text-brand-700">{m.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{m.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
