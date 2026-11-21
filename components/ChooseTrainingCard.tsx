import Link from 'next/link'
import { PUBLISHED_TRAININGS, TRAININGS, type TrainingLang } from '@/lib/trainings'

/**
 * Cartão compacto do fim dos artigos: leva para a página de todos os treinamentos
 * (/first-steps/ em inglês, /pt/primeiros-passos/ em português). É o mesmo em todos os artigos;
 * não escolhe treinamento por tema. Mostra as capas dos treinamentos publicados (até 3), pequenas
 * e inclinadas, cada uma com texto alternativo "Cover of the training: [título]" (PT: "Capa do
 * treinamento: [título]").
 */
const TILTS = ['-rotate-6', 'rotate-3', '-rotate-3']

const COPY = {
  en: {
    coverAltPrefix: 'Cover of the training',
    eyebrow: 'Interactive training PDFs',
    title: 'Choose your training',
    body: 'Thirty days to find the pattern running your life. Every box can be filled in. About 20 minutes a day.',
    button: 'See the trainings',
    href: '/first-steps/',
  },
  pt: {
    coverAltPrefix: 'Capa do treinamento',
    eyebrow: 'PDFs interativos de treinamento',
    title: 'Escolha o seu treinamento',
    body: 'Trinta dias para encontrar o padrão que comanda a sua vida. Cada caixa pode ser preenchida. Cerca de 20 minutos por dia.',
    button: 'Ver os treinamentos',
    href: '/pt/primeiros-passos/',
  },
} as const

export default function ChooseTrainingCard({ lang = 'en' }: { lang?: TrainingLang }) {
  const shown = PUBLISHED_TRAININGS.slice(0, 3)
  const copy = COPY[lang]

  return (
    <div className="rounded-2xl border border-charcoal/15 bg-[#171717] p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
      <div className="shrink-0 flex items-center justify-center gap-2 py-2">
        {shown.map((id, i) => (
          <img
            key={id}
            src={TRAININGS[id].cover[lang]}
            width={630}
            height={1120}
            alt={`${copy.coverAltPrefix}: ${TRAININGS[id].title[lang]}`}
            loading="lazy"
            decoding="async"
            style={{ height: 'auto' }}
            className={`w-[64px] sm:w-[72px] ${TILTS[i % TILTS.length]} rounded-sm shadow-[0_14px_28px_rgba(0,0,0,0.6)]`}
          />
        ))}
      </div>
      <div className="min-w-0 flex-1 text-center sm:text-left">
        <p className="font-body text-xs uppercase tracking-widest text-aqua mb-2">{copy.eyebrow}</p>
        <h2 className="font-display text-xl sm:text-2xl text-charcoal leading-tight mb-2">{copy.title}</h2>
        <p className="font-body text-charcoal/80 leading-relaxed mb-4">{copy.body}</p>
        <Link
          href={copy.href}
          className="inline-block rounded-md bg-orange px-6 py-3 font-body text-sm font-semibold text-offwhite transition-colors hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
        >
          {copy.button}
        </Link>
      </div>
    </div>
  )
}
