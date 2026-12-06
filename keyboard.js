import { copy } from './i18n.js';
import { pitch } from './music.js';

const black = new Set([1, 3, 6, 8, 10]);
function drawKeys(container, first, width) {
  container.replaceChildren();
  let whiteCount = 0;
  for (let semitone = 0; whiteCount < 7; semitone++) {
    const isBlack = black.has((first + semitone) % 12);
    const key = document.createElement('span');
    key.className = 'piano-key ' + (isBlack ? 'black' : 'white');
    key.style.left = ((whiteCount - (isBlack ? .31 : 0)) / 7 * 100) + '%';
    if (semitone <= width) {
      key.textContent = String(semitone);
      key.classList.add('counted');
      if (semitone === 0 || semitone === width) key.classList.add('end');
    }
    container.append(key);
    if (!isBlack) whiteCount++;
  }
}

export function compareSixths(section, round, playMidi, stopSound) {
  const text = copy.keyboard;
  const ends = text.ends[round.first];
  section.hidden = !ends;
  if (!ends) return;
  const first = pitch(round.high).midi;
  const low = copy.notes[pitch(round.high).letter];
  const minor = section.querySelector('[data-width="8"]');
  const major = section.querySelector('[data-width="9"]');
  function select(width) {
    stopSound();
    minor.setAttribute('aria-pressed', String(width === 8));
    major.setAttribute('aria-pressed', String(width === 9));
    const desc = text.span.replace('{low}', low).replace('{high}', ends[width - 8])
      .replace('{steps}', width === 8 ? text.eight : text.nine);
    section.querySelector('.piano-span').textContent = desc;
    drawKeys(section.querySelector('.piano'), first, width);
    section.querySelector('.piano-listen').onclick = () => playMidi([first, first + width]);
    section.querySelector('.piano-walk').onclick = () => playMidi(
      Array.from({length: width + 1}, (_, i) => first + i)
    );
  }
  minor.onclick = () => select(8);
  major.onclick = () => select(9);
  select(round.answer === 'm6' ? 8 : 9);
}
