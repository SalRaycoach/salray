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
    title: 'Who I am, not what I do',
    intro: 'Take ten minutes.',
    steps: [
      'Write three qualities that are true of you even on a day when you accomplish little.',
      'Write one example of each from the last month.',
      'Choose one rest practice you will do this week without earning it.',
      'Do it, and write how the pattern reacted.',
      'At the end of the day, write one thing that reflected your values.',
    ],
  },
  'burnout-and-loss-of-direction': {
    title: 'Protect, reduce, try',
    intro: 'Take ten minutes.',
    steps: [
      'Write which signs of burnout you notice.',
      'Write one thing you will protect this week, such as a daily break.',
      'Write one thing you will reduce or say no to.',
      'Write one small experiment that could give you information about your direction.',
      'Review your notes at the end of the week.',
    ],
  },
  'overthinking-at-work-why-it-happens': {
    title: '"Enough" has a number',
    body: 'Before your next important task or message, decide ahead of time what "enough" looks like: how many minutes, how many checks. Write it down. When you reach that point, send it or hand it in. Afterward, write one line: what happened of the things I feared?',
  },
  'chemistry-and-consistency-in-early-dating': {
    title: 'The two lists',
    intro: 'Take ten minutes with a pen and paper. Think of someone you are seeing or recently saw.',
    steps: [
      'Chemistry list. Write three words that describe how you feel around them.',
      'Consistency list. Write three things they did, with dates, that you can point to.',
      'Ask yourself one question and write the answer: "If I only had the consistency list, would I want to continue?"',
      'Choose one small step for this week: ask one honest question about intentions, or suggest one ordinary-day plan and see how they respond.',
    ],
    closing: 'Come back to your two lists in a week and add to them.',
  },
  'lack-of-confidence-vs-low-self-worth': {
    title: 'One thing that is not about performance',
    intro: 'Take ten minutes.',
    steps: [
      'Write down one thing you are doing well at, a skill or a task. Next to it, write what practice could improve it this week. This is your confidence work.',
      'Write down one thing you value about yourself that has nothing to do with what you accomplish, such as how you treat people, your humor, or your loyalty.',
      'Write one sentence you would say to a friend who felt the way you feel right now.',
      'Read the sentence out loud once, and choose one small way to act on it today.',
    ],
    closing: 'Repeat this once a day for a week and notice which of the two feels harder. That tells you where to focus.',
  },
  'understanding-attachment-without-turning-it-into-a-label': {
    title: 'Describe one moment',
    intro: 'Take ten minutes.',
    steps: [
      'Choose one recent moment in a relationship when you felt a strong reaction.',
      'Write four short lines: what happened, what you felt in your body, what you wanted to do, and what you did.',
      'Write one sentence about what this moment might remind you of from earlier in your life, if anything.',
      'Write one more direct sentence you could say next time, and say it out loud once.',
    ],
    closing: 'Repeat with a different moment each day this week. After seven moments, read them together and look for what repeats.',
  },
  'when-your-partner-asks-for-space': {
    title: 'Steady yourself during the space',
    intro: 'Take ten minutes.',
    steps: [
      'Write the story your mind is telling you in one sentence.',
      'Underneath, write what you actually know for sure. Facts only.',
      'Write one thing you need from the relationship and one sentence you could say when you reconnect.',
      'Choose one grounding activity for today, such as a walk, a call with a friend, or an early night, and do it.',
    ],
    closing: 'If the same fear comes up in several relationships, that is useful information about a pattern, and it is something you can work on.',
  },
  'why-do-i-keep-reacting-the-same-way': {
    title: 'The four-part pattern map',
    intro: 'Take ten minutes with a pen and paper.',
    steps: [
      'Choose one reaction you wish you could change.',
      'Write it in four lines: trigger, reaction, payoff, cost.',
      'Repeat for two more recent examples of the same reaction.',
      'Look at the three maps together and underline what repeats.',
      'Write one small new response for the trigger, and decide when you will practice it first.',
    ],
    closing: 'Review your map in one week and add anything you noticed.',
  },
  'how-to-recognize-your-own-self-sabotage-pattern': {
    title: 'Your signature situation',
    intro: 'Take ten minutes.',
    steps: [
      'Finish this sentence three times: "When ___ happens, I usually ___."',
      'Circle the one that costs you most.',
      'Write what that reaction protects you from.',
      'Choose a five-minute action that moves toward what you want in that same situation.',
      'Write the exact moment when you will do it this week.',
    ],
    closing: 'Check back in seven days and note what happened, without judging it.',
  },
  'self-sabotage-why-we-undermine-what-we-want': {
    title: 'The protection and the cost',
    intro: 'Take ten minutes.',
    steps: [
      'Choose one thing you want that you have delayed or undermined.',
      'Write what the delay protects you from today.',
      'Write what it has cost you in the last year.',
      'Write the smallest step you could take toward it in five minutes.',
      'Do that step today, and write one sentence about how it felt.',
    ],
    closing: 'Repeat the same step for the next six days, then decide on the next one.',
  },
  'impostor-syndrome-why-success-doesnt-silence-doubt': {
    title: 'The evidence record',
    intro: 'Take ten minutes.',
    steps: [
      'Write three things you did in the last month that went well.',
      'Next to each one, write what you personally did, not luck or help.',
      'Write the explanation your mind used to dismiss each one.',
      'Write what a fair colleague would say about it.',
      'Keep this page. Add one new line every day for a week.',
    ],
    closing: 'When the doubt appears, read the page before you decide anything.',
  },
  'how-to-stop-people-pleasing-without-feeling-selfish': {
    title: 'One no, one pause',
    intro: 'Take ten minutes.',
    steps: [
      'Write three recent times you said yes when you wanted to say no.',
      'Choose one phrase from this article, or write your own, that you could use next time.',
      'Pick one low-stakes situation this week where you will use it.',
      'After you do it, write what you felt before, during, and after.',
      'Note what actually happened, compared to what you feared.',
    ],
    closing: 'Repeat with one new situation each week.',
  },
  'why-big-life-changes-trigger-old-patterns': {
    title: 'The two columns',
    intro: 'Take ten minutes.',
    steps: [
      'Name the change you are going through.',
      'Write the reaction you notice, and what it reminds you of.',
      'In one column, write what the old pattern says. In the other, write what the situation actually requires.',
      'Choose one routine to rebuild this week and write exactly when you will do it.',
      'Write one thing you can do now that you could not do in the past.',
    ],
    closing: 'Read both columns again at the end of the week.',
  },
  'perfectionism-when-doing-your-best-becomes-a-trap': {
    title: 'The "done" sentence',
    intro: 'Take ten minutes.',
    steps: [
      'Choose one task you have been polishing or delaying.',
      'Write one sentence that describes what "done" looks like for it.',
      'Set a timer for the time you will allow, and write it down.',
      'When the timer ends, send or submit it as it is.',
      'Write what you feared, and what actually happened.',
    ],
    closing: 'Repeat with a different task tomorrow.',
  },
  'why-do-i-seek-validation-from-everyone': {
    title: 'Your voice first',
    intro: 'Take ten minutes.',
    steps: [
      'Think of something you did today. Before you think about what others would say, write what you think of it.',
      'Write one reason you did it that has nothing to do with approval.',
      'Choose one small moment this week where you will state a preference without softening it.',
      'After you do it, write what you felt and what actually happened.',
    ],
    closing: 'Repeat daily for a week.',
  },
  'why-saying-no-feels-physically-uncomfortable': {
    title: 'Feel it, then choose',
    intro: 'Take ten minutes.',
    steps: [
      'Think of a request you might receive this week that you would like to decline.',
      'Write where you expect to feel it in your body.',
      'Write your pause phrase and your short no.',
      'When the moment comes, breathe out slowly three times, then use your phrase.',
      'Afterward, write what you felt, what you chose, and what actually happened.',
    ],
    closing: 'Choose a slightly bigger no next week.',
  },
  'limiting-beliefs-the-quiet-rules-that-run-decisions': {
    title: 'One belief, one experiment',
    intro: 'Take ten minutes.',
    steps: [
      'Write one thing you avoid or hold back from.',
      'Finish the sentence: "I do not do it because I believe ...".',
      'Write one piece of evidence for and one against the belief.',
      'Design one small experiment that you can do this week, and write when.',
      'After you do it, write what happened, compared to what the belief predicted.',
    ],
    closing: 'Repeat with the same belief in a different setting next week.',
  },
  'a-five-minute-pause-before-you-respond': {
    title: 'Your pause ladder',
    intro: 'Take ten minutes.',
    steps: [
      'Write your first body signal when you react too fast.',
      'Write the three situations where it happens most.',
      'Choose one phrase from the ladder, or write your own.',
      'Pick one pause point this week and decide exactly when you will use the phrase.',
      'Afterward, write what you noticed and what you chose.',
    ],
    closing: 'Repeat for one week, and then add a second pause point.',
  },
  'a-simple-relationship-pattern-map': {
    title: 'Your first map',
    intro: 'Take fifteen minutes.',
    steps: [
      'Choose three recent moments and write trigger, feeling, reaction, and cost for each.',
      'Underline what repeats.',
      'Write the pattern in one sentence: "When ___ happens, I usually ___, and it costs me ___."',
      'Choose one small habit that could interrupt it.',
      'Decide when you will start day 1 of the thirty days.',
    ],
    closing: 'Keep the page where you can see it for the next week.',
  },
  'a-week-of-small-ways-to-reconnect-with-yourself': {
    title: 'Your first small promise',
    intro: 'Take ten minutes.',
    steps: [
      'Write two moments in the last week when you disconnected from yourself.',
      'Choose one small promise you can keep tomorrow, ten minutes or less.',
      'Write exactly when and where you will do it.',
      'Do it, and write one sentence about how it felt.',
      'Repeat for seven days, and then choose one practice to keep.',
    ],
  },
  'how-to-rebuild-direction-without-all-answers': {
    title: 'The one-week experiment',
    intro: 'Take ten minutes.',
    steps: [
      'Finish the sentence three times: "I will start when I know ___."',
      'Choose one curiosity you could test this week.',
      'Write the smallest action that tests it.',
      'Decide what you want to learn from it.',
      'Do it, and write what energized you, what drained you, and what surprised you.',
    ],
  },
  'identity-crisis-when-you-dont-recognize-your-life': {
    title: 'Three lists',
    intro: 'Take ten minutes.',
    steps: [
      'Write what in your life still feels like you.',
      'Write what no longer fits.',
      'Write what you are unsure about.',
      'Choose one small decision this week based only on what you prefer, and write when you will make it.',
      'After you do it, write how it felt.',
    ],
  },
  'why-comparing-yourself-to-others-keeps-pattern-alive': {
    title: 'Your own measures',
    intro: 'Take ten minutes.',
    steps: [
      'Write the last time you compared yourself to someone, and what you felt.',
      'Write what the comparison was pointing to, something you want.',
      'Write three things you can do now that you could not a year ago.',
      'Write two measures of a good week that belong only to you.',
      'Review them at the end of the week.',
    ],
  },
  'link-between-perfectionism-and-fear-of-rejection': {
    title: 'Predict and compare',
    intro: 'Take ten minutes.',
    steps: [
      'Choose something you have been polishing or hiding.',
      'Write what you fear will happen if it is not perfect.',
      'Share it, or send it, as it is, today.',
      'Write what actually happened.',
      'Write one sentence about what this shows you about the fear.',
    ],
    closing: 'Repeat with a slightly bigger share next week.',
  },
  'fear-of-failure-why-its-not-about-the-outcome': {
    title: 'What failure would mean',
    intro: 'Take ten minutes.',
    steps: [
      'Write something you are avoiding because you might fail.',
      'Finish the sentence three times: "If I fail, it means ___."',
      'Write the smallest version of the task you could try this week.',
      'Do it, and write what worked, what did not, and what you will try next.',
      'Write one sentence about what this shows about your ability to take risks.',
    ],
  },
  'why-do-i-keep-doubting-myself': {
    title: 'Decide first',
    intro: 'Take ten minutes.',
    steps: [
      'Choose one small decision you face today.',
      'Write what you think, and why, before asking anyone.',
      'Set a time limit and decide within it.',
      'Keep the decision for the whole day.',
      'Write how it went and what it says about your judgment.',
    ],
    closing: 'Add a new line to your record each day this week.',
  },
  'why-cant-i-let-go-of-the-past': {
    title: 'Give it a place',
    intro: 'Take ten minutes.',
    steps: [
      'Write a few lines about what keeps replaying: what happened and what you believe it means.',
      'Write one different question that has an answer in the present.',
      'Answer it.',
      'Choose a return practice and write when you will use it.',
      'Close the page, and decide where you will keep it.',
    ],
    closing: 'Use the return practice each time the replay starts this week.',
  },
  'feeling-lost-at-40-or-50-not-behind': {
    title: 'Less of, more of',
    intro: 'Take ten minutes.',
    steps: [
      'Write three things you want less of in your life.',
      'Write three things you want more of.',
      'Write one thing you have postponed that still matters to you.',
      'Choose one small experiment for this month and write when you will start.',
      'After the first try, write what energized you and what drained you.',
    ],
    closing: 'Review your lists at the end of the month.',
  },
  'people-pleasing-perfectionism': {
    title: 'Find your lead pattern',
    intro: 'Take ten minutes.',
    steps: [
      'Write one recent moment when you said yes and wanted to say no, one when you polished or avoided something, and one when you pulled back from something good.',
      'For each, write the trigger and what you feared.',
      'Circle the pattern that costs you most right now.',
      'Choose one small pause or new response for it, and write when you will use it this week.',
      'At the end of the week, write what changed.',
    ],
  },
  'life-direction-identity-starting-over': {
    title: 'Where you are and the next step',
    intro: 'Take ten minutes.',
    steps: [
      'Write which of the four statements above sounds most like you.',
      'Write three things in your life that still feel like you, and three that no longer fit.',
      'Choose one small experiment for the next seven days.',
      'Write what you want to learn from it.',
      'After you try it, write what energized you, what drained you, and what surprised you.',
    ],
  },
  'self-worth-self-esteem-failure': {
    title: 'Worth apart from performance',
    intro: 'Take ten minutes.',
    steps: [
      'Write which statement above sounds most like you.',
      'Write three qualities that are true of you even on a day when you accomplish little, with one recent example of each.',
      'Write one decision you made and kept this week, and what it says about you.',
      'Choose one small risk for the next seven days, and write when you will take it.',
      'After you take it, write what happened and what you learned.',
    ],
  },
  'why-dont-i-feel-good-enough-no-matter-what-i-achieve': {
    title: 'Define enough, then close the day',
    intro: 'Take ten minutes.',
    steps: [
      'Choose one task or goal you are working on.',
      'Finish the sentence: "This is enough when ___."',
      'Write three things from today that are done or moved forward.',
      'Read them aloud without adding "but."',
      'Choose a two-minute closing ritual and decide when you will do it tomorrow.',
    ],
    closing: 'Repeat each evening for a week.',
  },
  'why-do-i-feel-like-i-dont-know-my-purpose': {
    title: 'Three threads',
    intro: 'Take ten minutes.',
    steps: [
      'Write three moments from the last month when you felt alive or useful.',
      'Write what was common among them.',
      'Write one value you want to live more.',
      'Choose one small action that follows one thread, and write when you will do it this week.',
      'After you do it, write what you noticed.',
    ],
  },
  'rebuilding-your-life-without-starting-from-zero': {
    title: 'Keep, adjust, release',
    intro: 'Take fifteen minutes.',
    steps: [
      'Draw three columns: keep, adjust, release.',
      'Write at least three items in each.',
      'Circle one item you will change in the next 30 days.',
      'Write the first small step and when you will do it.',
      'At the end of the week, write what you kept, adjusted, or released.',
    ],
    closing: 'Review the columns again at the 30-day mark.',
  },
}
