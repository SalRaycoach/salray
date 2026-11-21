import type { Faq } from '@/lib/config'

/**
 * FAQ visível no fim do corpo do artigo. Mostra exatamente as mesmas perguntas e respostas que o
 * schema FAQPage declara (ambos leem o mesmo campo `faq`), em lista simples: pergunta em destaque e
 * resposta embaixo, em coluna única, legível no celular. Sem itens, não desenha nada (nem o título).
 */
export default function ArticleFaq({ heading, items }: { heading: string; items: Faq[] }) {
  if (items.length === 0) return null

  return (
    <section className="max-w-2xl" aria-labelledby="article-faq-heading">
      <h2 id="article-faq-heading" className="font-display text-3xl text-charcoal mt-10 mb-4">
        {heading}
      </h2>
      <dl>
        {items.map((item) => (
          <div key={item.question} className="mb-6">
            <dt className="font-display text-xl text-charcoal mb-2">{item.question}</dt>
            <dd className="font-body text-charcoal/85 leading-relaxed">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
