import type { Metadata } from 'next'
import { ogImagesFor, twitterFor } from '@/lib/og'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import SchemaOrg from '@/components/SchemaOrg'
import { articles, clusters, getChildArticles, getRelatedReading } from '@/lib/resources'
import { getArticleSchema } from '@/lib/schema'
import { markdownToHtml, stripFaqHeading } from '@/lib/mdx'
import ArticleFaq from '@/components/ArticleFaq'
import ChooseTrainingCard from '@/components/ChooseTrainingCard'
import { crisisResource, SITE_URL } from '@/lib/config'

export function generateStaticParams() {
  return articles.map((a) => ({ cluster: a.cluster, slug: a.slug }))
}

export function generateMetadata({ params }: { params: { cluster: string; slug: string } }): Metadata {
  const article = articles.find((a) => a.cluster === params.cluster && a.slug === params.slug)
  if (!article) return {}

  return {
    title: article.metaTitle ?? article.title,
    description: article.excerpt,
    alternates: { canonical: `${SITE_URL}/resources/${article.cluster}/${article.slug}/` },
    twitter: twitterFor(article.ogImage, article.title),
    openGraph: {
      title: article.metaTitle ?? article.title,
      description: article.excerpt,
      url: `${SITE_URL}/resources/${article.cluster}/${article.slug}/`,
      type: 'article',
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      images: ogImagesFor(article.ogImage, article.title),
    },
    robots: 'index, follow',
  }
}

export default function ArticlePage({ params }: { params: { cluster: string; slug: string } }) {
  const article = articles.find((a) => a.cluster === params.cluster && a.slug === params.slug)
  if (!article) notFound()

  const cluster = clusters.find((c) => c.slug === article.cluster)
  const schema = getArticleSchema(article, cluster?.name ?? article.cluster)
  // `curatedRelated` só alimenta o atalho (#related) dentro do texto; a lista "Related Reading" do fim
  // vem de getRelatedReading (3 artigos do mesmo tema, sem repetir links do corpo).
  const curatedRelated = articles.filter((a) => article.relatedArticles.includes(a.slug))
  const relatedReading = getRelatedReading(article)
  const seriesArticles = article.tipo === 'pilar' ? getChildArticles(article.slug) : []
  const parentPillar = article.pillarSlug ? articles.find((a) => a.slug === article.pillarSlug) : undefined
  const pillarUrl = parentPillar
    ? `/resources/${parentPillar.cluster}/${parentPillar.slug}/`
    : `/resources/${article.cluster}/`
  const relatedUrl = curatedRelated[0]
    ? `/resources/${curatedRelated[0].cluster}/${curatedRelated[0].slug}/`
    : `/resources/${article.cluster}/`
  const html = markdownToHtml(
    stripFaqHeading(article.content)
      .replaceAll('(#consultation)', '(/book-a-session/)')
      .replaceAll('(#community)', '(/4-week-experience/#application)')
      .replaceAll('(#pillar)', `(${pillarUrl})`)
      .replaceAll('(#related)', `(${relatedUrl})`)
  )

  return (
    <>
      <SchemaOrg data={schema} />
      <main className="max-w-content mx-auto px-6 py-16 md:py-24">
        <nav className="font-body text-xs text-charcoal/50 mb-8">
          <Link href="/" className="hover:text-aqua">
            Home
          </Link>{' '}
          /{' '}
          <Link href="/resources/" className="hover:text-aqua">
            Resources
          </Link>{' '}
          /{' '}
          <Link href={`/resources/${article.cluster}/`} className="hover:text-aqua">
            {cluster?.name}
          </Link>{' '}
          / {article.title}
        </nav>

        <span className="font-body text-xs uppercase tracking-widest text-aqua">
          Published {new Date(article.datePublished).toLocaleDateString('en-US')}
        </span>
        <h1 className="font-display text-4xl text-charcoal mt-2 mb-4 max-w-3xl">{article.title}</h1>

        <p className={`font-body text-sm text-charcoal/60 max-w-3xl ${parentPillar ? 'mb-4' : 'mb-8'}`}>
          Written by{' '}
          <Link href="/about/" className="text-aqua underline underline-offset-2">
            SAL Ray
          </Link>
          , Emotional & Life Rebuilding Coach · Updated {new Date(article.dateModified).toLocaleDateString('en-US')}
        </p>

        {parentPillar && (
          <p className="font-body text-sm text-charcoal/60 mb-8">
            Part of the complete guide:{' '}
            <Link
              href={`/resources/${parentPillar.cluster}/${parentPillar.slug}/`}
              className="text-aqua underline underline-offset-2"
            >
              {parentPillar.title}
            </Link>
          </p>
        )}

        <article className="max-w-2xl" dangerouslySetInnerHTML={{ __html: html }} />

        <ArticleFaq heading="Frequently Asked Questions" items={article.faq} />

        {article.needsProfessionalCareNote && (
          <div className="max-w-2xl mt-4 bg-pale-aqua rounded-lg p-6">
            <p className="font-body text-sm text-charcoal/80 leading-relaxed">{crisisResource}</p>
          </div>
        )}

        {/* Fim do artigo (Fase B do PDF 1): cartão do treinamento no lugar do CTA direto
            da sessão. A sessão continua numa linha discreta logo abaixo; os artigos com
            ctaOverride (12, ansiedade funcional) mantêm o destino 4-Week Experience e o
            mesmo evento de analytics de antes. O botão principal é só "See the trainings"; a
            4-Week Experience e a sessão são sempre links de texto secundários. */}
        <div className="max-w-2xl mt-12">
          <p className="font-body text-xs uppercase tracking-widest text-aqua mb-3">
            End of the article · what to do next
          </p>
          <ChooseTrainingCard />
          <p className="mt-5 text-center font-body text-sm text-charcoal/70">
            Prefer to talk it through?{' '}
            <Link
              href={article.ctaOverride?.href ?? '/book-a-session/'}
              data-event={article.ctaOverride?.event ?? 'book_session_cta_click'}
              className="underline underline-offset-4 hover:text-orange"
            >
              {article.ctaOverride ? 'Apply for the 4-Week Experience' : 'Book a session with me'}
            </Link>
          </p>
        </div>

        {seriesArticles.length > 0 && (
          <div className="max-w-2xl mt-12">
            <h2 className="font-body text-xs uppercase tracking-widest text-aqua mb-4">
              Articles in This Series
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {seriesArticles.map((child) => (
                <li key={child.slug}>
                  <Link
                    href={`/resources/${child.cluster}/${child.slug}/`}
                    className="font-body text-sm text-charcoal hover:text-orange"
                  >
                    {child.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedReading.length > 0 && (
          <div className="max-w-2xl mt-12">
            <h2 className="font-body text-xs uppercase tracking-widest text-aqua mb-4">Related Reading</h2>
            <ul className="space-y-2">
              {relatedReading.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/resources/${r.cluster}/${r.slug}/`}
                    className="font-display text-lg text-charcoal hover:text-orange"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="max-w-2xl mt-12 pt-8 border-t border-charcoal/10">
          <p className="font-body text-sm text-charcoal/60 leading-relaxed">
            Written by SAL Ray, Emotional & Life Rebuilding Coach. This article is educational and does not
            diagnose or treat mental health conditions. See the{' '}
            <Link href="/disclaimer/" className="text-aqua underline underline-offset-2">
              Professional Disclaimer
            </Link>
            .
          </p>
        </div>
      </main>
    </>
  )
}
