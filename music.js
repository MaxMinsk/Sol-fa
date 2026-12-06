// A diatonic step is one staff position (line to space, or space to line).
// Step zero is middle C; MIDI numbers are used only for sound.
const letters = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const semitones = [0, 2, 4, 5, 7, 9, 11];
export function pitch(step) {
  const degree = (step % 7 + 7) % 7;
  return { letter: letters[degree], midi: 60 + 12 * Math.floor(step / 7) + semitones[degree] };
}
export const rounds = [
  {low: 0, high: 2, first: 'M3', answer: 'm6', choices: ['M6', 'm6', 'P5']},
  {low: 1, high: 4, first: 'P4', answer: 'P5', choices: ['P5', 'm6', 'P4']},
  {low: 2, high: 4, first: 'm3', answer: 'M6', choices: ['m6', 'M3', 'M6']}
];
export function invertedSteps(round) {
  return Array.from({length: round.low + 8 - round.high}, (_, i) => round.high + i);
}

