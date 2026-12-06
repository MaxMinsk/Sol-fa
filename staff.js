import { copy } from './i18n.js';
import { pitch } from './music.js';

const ink = '#233749';
const moving = '#a03c24';
export const noteName = step => copy.notes[pitch(step).letter];

function label(g, text, x, y, size, color = ink) {
  g.fillStyle = color;
  g.font = '650 ' + size + 'px system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillText(text, x, y);
}

function staffY(step, bottom, space) {
  // E4 (step 2) is the bottom line of the treble staff.
  return bottom - (step - 2) * space / 2;
}

function staff(g, x, end, bottom, space) {
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const y = bottom - i * space;
    g.moveTo(x, y);
    g.lineTo(end, y);
  }
  g.strokeStyle = '#627280';
  g.lineWidth = 1.7;
  g.stroke();

  // The loop of the G clef encircles the second line from the bottom.
  g.save();
  g.translate(x + 1.35 * space, bottom - space);
  g.scale(space / 14, space / 14);
  g.strokeStyle = ink;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.lineWidth = 2.8;
  const clef = new Path2D('M 3 9 C -9 6 -9 -4 -2 -9 C 7 -16 18 -9 17 2 C 16 14 0 20 -11 13 C -23 5 -20 -7 -9 -20 C 2 -32 13 -41 10 -55 C 9 -65 4 -62 1 -55 C -6 -42 -1 -25 2 -8 L 10 29 C 13 46 -5 47 -6 37');
  g.stroke(clef);
  g.beginPath();g.arc(-4.7, 36.1, 3.7, 0, Math.PI*2);g.fillStyle=ink;g.fill();
  g.restore();
}

function note(g, x, step, bottom, space, color) {
  const y = staffY(step, bottom, space);
  g.beginPath();
  for (let ledger = 0; ledger >= step; ledger -= 2) {
    const ly = staffY(ledger, bottom, space);g.moveTo(x-space,ly);g.lineTo(x+space,ly);
  }
  for (let ledger = 12; ledger <= step; ledger += 2) {
    const ly = staffY(ledger, bottom, space);g.moveTo(x-space,ly);g.lineTo(x+space,ly);
  }
  g.strokeStyle = ink;g.lineWidth = 1.8;g.stroke();
  g.fillStyle = color;g.beginPath();
  g.ellipse(x, y, .69*space, .47*space, -.32, 0, Math.PI*2);g.fill();
  const down = step >= 6;
  const side = down ? -1 : 1;
  const sx = x + side * .59 * space;
  g.beginPath();g.moveTo(sx, y);g.lineTo(sx, y - side * 3.05*space);
  g.strokeStyle = color;g.lineWidth = 2.3;g.stroke();
}

// Draw the same exercise in each world. The completed pair is read left to right.
export function drawScore(g, round, progress, compact) {
  const bottom = 207, space = 18;
  const paired = progress !== null && !compact;
  g.fillStyle = '#fffdf6';
  g.fillRect(22, 48, 556, 243);
  const group = (start, end, x1, x2, a, b, caption, movedFirst) => {
    staff(g,start,end,bottom,space);
    note(g,x1,a,bottom,space,movedFirst ? moving : ink);
    note(g,x2,b,bottom,space,movedFirst ? ink : moving);
    if (caption) label(g,caption,(start+end)/2,86,27);
  };
  if (!paired) {
    const [x1,x2] = [244,398];
    group(70,530,x1,x2,round.low,round.high,compact ? '' : copy.before,true);
    label(g,noteName(round.low),x1,265,28,moving);
    label(g,noteName(round.high),x2,265,28);
    return;
  }
  group(38,282,144,221,round.low,round.high,copy.before,true);
  label(g,noteName(round.low),144,265,25,moving);
  label(g,noteName(round.high),221,265,25);
  staff(g,315,560,bottom,space);
  label(g,copy.after,438,86,27);
  const slide = progress * progress * (3-2*progress);
  const movedX = 419+83*slide, fixedX = 502-83*slide;
  note(g,fixedX,round.high,bottom,space,ink);
  note(g,movedX,round.low+7*slide,bottom,space,moving);
  if (progress === 1) {
    label(g,noteName(round.high),419,265,25);
    label(g,noteName(round.low),502,265,25,moving);
  }
}

export function drawWalk(canvas, steps) {
  const g = canvas.getContext('2d');
  g.setTransform(canvas.width/480,0,0,canvas.height/232.5,0,0);
  g.fillStyle='#fffdf6';g.fillRect(0,0,480,233);
  staff(g,14,465,128,15);
  steps.forEach((step,i)=>{
    const x=91+i*350/(steps.length-1);
    note(g,x,step,128,15,i===steps.length-1?moving:ink);
    label(g,noteName(step),x,177,21);
    label(g,String(i+1),x,207,21,moving);
  });
}
