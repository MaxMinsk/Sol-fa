import { copy, language, message } from './i18n.js';
import { invertedSteps, pitch, rounds } from './music.js';
import { drawWorld, palettes } from './art.js';
import { compareSixths } from './keyboard.js';
import { drawWalk, noteName } from './staff.js';

const el = id => document.getElementById(id);
document.documentElement.lang = language;
document.title = copy.title;
for (const element of document.querySelectorAll('[data-keyboard]')) element.textContent = copy.keyboard[element.dataset.keyboard];
for (const element of document.querySelectorAll('[data-text]')) element.textContent = copy[element.dataset.text];
for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', copy[element.dataset.label]);

let active = 0, index = 0, frame = 0, fromGame = false;
let context, playback = 0;
let voices = [];

function stopSound() {
  playback++;
  for (const voice of voices) voice.stop();
  voices = [];
}

function sound(steps) {
  return soundMidi(steps.map(step => pitch(step).midi));
}

async function soundMidi(notes) {
  stopSound();
  const request = playback;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  context ||= new Audio();
  if (context.state !== 'running') {
    try { await context.resume(); } catch { return; }
  }
  if (request !== playback) return;
  const startTime = context.currentTime + .04;
  notes.forEach((midi, i) => {
    const start = startTime + i * .46;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(.19, start + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, start + .4);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    oscillator.start(start); oscillator.stop(start + .42);
    voices.push(oscillator);
  });
}

function action(label, fn, secondary = false) {
  const button = document.createElement('button');
  button.textContent = label;
  button.classList.toggle('listen', secondary);
  button.onclick = fn;
  el('buttons').append(button);
}

function explain(round) {
  const steps = invertedSteps(round);
  el('count').textContent = copy.hints[round.first].count;
  el('quality').textContent = copy.hints[round.first].quality;
  drawWalk(el('walk'), steps);
  el('walk').setAttribute('aria-label', message('stepsAlt', {sequence: steps.map(noteName).join(', ')}));
  el('stepSound').onclick = () => sound(steps);
  compareSixths(el('sixths'), round, soundMidi, stopSound);
  el('lesson').hidden = false;
  el('lesson').scrollIntoView({block:'start'});
}

function ask(round, names) {
  el('scene').setAttribute('aria-label', message('staffAfter', names));
  el('question').textContent = message('question', names);
  el('buttons').replaceChildren();
  const listen = () => sound([round.high, round.low + 7]);
  for (const choice of round.choices) {
    action(copy.intervals[choice], () => {
      if (choice !== round.answer) {
        el('feedback').textContent = copy.retry;
        explain(round);
        return;
      }
      el('feedback').textContent = message('success', {answer:copy.intervals[choice]});
      el('buttons').replaceChildren();
      action(index === rounds.length-1 ? copy.again : copy.next, () => {
        index = (index + 1) % rounds.length;
        begin();
        el('scene').scrollIntoView({block:'nearest'});
      });
      action(copy.listen, listen, true);
      action(copy.stepAction, () => explain(round), true);
    });
  }
  action(copy.listen, listen, true);
  action(copy.stepAction, () => explain(round), true);
}

function begin() {
  cancelAnimationFrame(frame);
  stopSound();
  const round = rounds[index];
  const names = {low:noteName(round.low), high:noteName(round.high)};
  el('scene').setAttribute('aria-label', message('staffBefore', names));
  drawWorld(el('scene'),active,round);
  el('lesson').hidden = true;
  el('feedback').textContent = '';
  el('question').textContent = message('pair', {...names, interval:copy.intervals[round.first]});
  el('buttons').replaceChildren();
  action(message('raise', {note:names.low}), () => {
    const start = performance.now();
    function tick(now) {
      const progress = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1,(now-start)/550);
      drawWorld(el('scene'), active, round, progress);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
    sound([round.high, round.low + 7]);
    ask(round, names);
  });
  action(copy.listen, () => sound([round.low, round.high]), true);
}

function renderRoute() {
  cancelAnimationFrame(frame);
  stopSound();
  const match = /^#world-([1-9]\d*)$/.exec(location.hash);
  const requested = match ? Number(match[1]) - 1 : -1;
  const catalog = location.hash === '#catalog';
  el('home').hidden = !catalog;
  el('play').hidden = catalog;
  if (catalog) {
    if (fromGame) {
      const tile = document.querySelectorAll('.tile')[active];
      tile.focus({preventScroll:true});
      tile.scrollIntoView({block:'center', behavior:'instant'});
      fromGame = false;
    }
    return;
  }
  active = requested >= 0 && requested < copy.worlds.length
    ? requested
    : Math.floor(Math.random() * copy.worlds.length);
  index = 0;
  fromGame = true;
  const world = copy.worlds[active];
  el('name').textContent = world.name;
  el('premise').textContent = world.premise;
  el('more').textContent = world.more;
  el('play').style.setProperty('--sky', palettes[active][0]);
  window.scrollTo({top:0, behavior:'instant'});
  begin();
}

copy.worlds.forEach((world,i) => {
  const button = document.createElement('button');
  button.className = 'tile';
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 340;
  canvas.setAttribute('aria-hidden','true');
  drawWorld(canvas, i, rounds[0], null, true);
  const title = document.createElement('h3');
  title.textContent = world.name;
  const description = document.createElement('p');
  description.textContent = world.desc;
  button.append(canvas,title,description);
  button.onclick = () => { location.hash = 'world-' + (i+1); };
  el('grid').append(button);
});
drawWorld(el('cover'), 0, rounds[0], null, true);
el('start').onclick = () => { location.hash = ''; };
el('back').onclick = () => { location.hash = 'catalog'; };
window.addEventListener('hashchange',renderRoute);
renderRoute();
