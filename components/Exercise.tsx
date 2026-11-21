import type { ExerciseData } from '@/lib/exercises'

/**
 * Exercício do fim do artigo (dados em lib/exercises.ts). Cartão escuro no mesmo visual do cartão de
 * treinamentos, com os números dos passos em laranja da marca; coluna única, legível no celular.
 * É só HTML visível: não entra em nenhum schema.
 */
export default function Exercise({ exercise }: { exercise: ExerciseData }) {
  const { title, intro, steps, numbered = true, body, closing } = exercise

  return (
    <section
      aria-labelledby="article-exercise-heading"
      className="max-w-2xl mt-12 rounded-2xl border border-charcoal/15 bg-[#171717] p-6 sm:p-8"
    >
      <p className="font-body text-xs uppercase tracking-widest text-aqua mb-3">Exercise</p>
      <h2 id="article-exercise-heading" className="font-display text-2xl sm:text-3xl text-charcoal leading-tight mb-4">
        {title}
      </h2>
      {intro && <p className="font-body text-charcoal/85 leading-relaxed mb-5">{intro}</p>}
      {steps && steps.length > 0 && (
        <ol className="space-y-4 mb-5">
          {steps.map((step, index) => (
            <li key={index} className="flex gap-4">
              <span
                aria-hidden="true"
                className="shrink-0 w-6 font-display text-2xl leading-none text-orange"
              >
                {numbered ? index + 1 : '•'}
              </span>
              <span className="font-body text-charcoal/85 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      )}
      {body && <p className="font-body text-charcoal/85 leading-relaxed mb-5">{body}</p>}
      {closing && <p className="font-body text-charcoal leading-relaxed font-medium">{closing}</p>}
    </section>
  )
}
