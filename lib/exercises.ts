/**
 * EXERCÍCIOS NO FIM DOS ARTIGOS EM INGLÊS
 * ---------------------------------------------------------------------------
 * Um exercício por artigo, indexado pelo slug. A página do artigo
 * (app/(marketing)/resources/[cluster]/[slug]/page.tsx) procura o slug aqui e, se achar,
 * desenha o componente Exercise logo depois do último conteúdo do artigo (corpo e FAQ) e antes
 * do aviso, das chamadas finais, da leitura relacionada e do rodapé. Slug que não está aqui
 * continua exatamente como era.
 *
 * Para adicionar um exercício novo: acrescente uma entrada abaixo (texto exato, sem travessões).
 *   - title: título do exercício (obrigatório)
 *   - intro: frase de abertura (opcional)
 *   - steps: lista de passos (opcional); numerada por padrão, `numbered: false` para marcadores
 *   - body: parágrafo único, para exercícios sem lista (opcional)
 *   - closing: frase final (opcional)
 * Não cadastre aqui artigos que já têm um exercício dentro do próprio texto
 * (the-8-patterns, overthinking-racing-thoughts): ficariam com dois.
 * Não mexe no schema Article nem no FAQPage: o exercício é só HTML visível.
 */

export type ExerciseData = {
  title: string
  intro?: string
  steps?: string[]
  numbered?: boolean
  body?: string
  closing?: string
}

export const exercises: Record<string, ExerciseData> = {
  'why-i-second-guess-every-decision-at-work': {
    title: 'A two-minute exercise',
    intro: 'Choose one small decision you made today.',
    steps: [
      'Write the decision in one line.',
      'Write how much time you gave it, and how much time it really deserved: one minute, ten minutes, or a day.',
      'Next time a similar decision comes up, set a timer for that amount, decide, and do not go back to it until tomorrow.',
    ],
    closing: 'Notice how your day feels when one small decision stays closed.',
  },
  'why-i-criticize-my-own-performance-even-when-praised': {
    title: "Judge it like a colleague's work",
    steps: [
      'Choose something you did this week that someone praised.',
      'Write what you would say about it if a colleague had done the same thing.',
      'Next to it, write the sentence you actually told yourself.',
      "Compare the two. Keep the colleague's sentence and read it again tomorrow.",
    ],
  },
  'rebuilding-self-worth-without-relying-on-achievement': {
    title: 'One thing that is not about what you got done',
    body: 'For one week, at the end of each day, write one thing about how you were today that has nothing to do with productivity: patience, honesty, an act of kindness. On the seventh day, read the seven lines. On a slow day, when the voice of pressure shows up, answer it with one of those lines.',
  },
  'burnout-and-loss-of-direction': {
    title: 'A small compass, without deciding anything',
    intro: 'This week there are no big decisions. Just collect three answers:',
    steps: [
      'One thing in your life or work that still gives you energy, even a small one.',
      'One thing that drains you every time.',
      'One question you want to answer when you have more energy.',
    ],
    closing: 'Keep all three. They are the beginning of your direction.',
  },
  'overthinking-at-work-why-it-happens': {
    title: '"Enough" has a number',
    body: 'Before your next important task or message, decide ahead of time what "enough" looks like: how many minutes, how many checks. Write it down. When you reach that point, send it or hand it in. Afterward, write one line: what happened of the things I feared?',
  },
}
