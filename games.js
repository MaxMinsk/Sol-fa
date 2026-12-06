'use strict';
const worlds=[
 ['Нотный лифт','Две кабины на разных этажах.','Подними нижнюю кабину на октаву. Вторая останется на своём этаже.','Гамма — проехать по всем ступеням подряд. Трезвучие — расставить три кабины на нужных этажах.'],
 ['Поющий сад','Ноты растут на стеблях.','Вырастет только стебель нижней ноты. Посмотри, какая нота окажется выше.','Мелодия — вырастить по слуху ряд цветов разной высоты. Ритм — полить их в заданном пульсе.'],
 ['Орбиты','Две ноты в звёздном небе.','Отправь нижнюю ноту на октаву выше и послушай новую пару.','Слух — найти планету, которая звучит выше. Лад — услышать незаконченный оборот и выбрать тонику для посадки.'],
 ['Горная железная дорога','Вагончики едут на разной высоте.','Переведи нижний вагон на верхний путь. Как теперь звучит пара?','Ритм — собрать такт из вагонов разной длины. Размер — выбрать состав на две, три или четыре доли.'],
 ['Звуковая мозаика','Цветные детали на бумаге в клетку.','Переставь плитку нижнего звука на октаву вверх.','Длительности — закрыть такт подходящими плитками. Аккорды — сложить трезвучие из двух терций.'],
 ['Кукольный театр','Ноты-солисты на сцене.','Нижний голос споёт октавой выше. Послушай, кому теперь досталась нижняя партия.','Мелодия — повторить реплику персонажа на клавишах. Штрихи — узнать, какую реплику герой спел легато, а какую стаккато.'],
 ['Музыкальный маяк','Огни подают сигналы с моря.','Подними нижний сигнал на октаву и прослушай ответ маяка.','Ритм — отстучать световой сигнал. Слух — услышать две ноты в тумане и выбрать направление мелодии.'],
 ['Карманная студия','Мини-синтезатор с пэдами.','Переключи октаву у первого звука. Сравни две записи.','Ритм — набить рисунок на одном пэде. Диктант — подобрать короткий мотив на нескольких клавишах.'],
 ['Нотный детектив','Звуковые улики на пробковой доске.','Проследи за нижней нотой. Куда она переместилась и какой интервал получился?','Слух — найти изменённую ноту во второй мелодии. Нотная грамота — выбрать запись, которая совпадает с уликой на слух.'],
 ['Книжка с секретом','Ноты на развороте сказки.','Представь язычок книжки, который поднимает одну ноту. Вторая останется на странице.','Фразы — дослушать музыкальное предложение и выбрать окончание. Динамика — озвучить сцену тише или громче по знаку в нотах.']
];
const rounds=[
 {low:'до',high:'ми',midi:60,gap:4,first:'большая терция',answer:'Малая секста',choices:['Большая секста','Малая секста','Чистая квинта'],hint:'Терция обращается в сексту, большая — в малую.'},
 {low:'ре',high:'соль',midi:62,gap:5,first:'чистая кварта',answer:'Чистая квинта',choices:['Чистая квинта','Малая секста','Чистая кварта'],hint:'4 + 5 = 9. Чистый интервал остаётся чистым.'},
 {low:'ми',high:'соль',midi:64,gap:3,first:'малая терция',answer:'Большая секста',choices:['Малая секста','Большая терция','Большая секста'],hint:'3 + 6 = 9. Малая терция становится большой секстой.'}
];
const el=id=>document.getElementById(id);
let active=0,index=0,phase='before',frame=0,restoreFocus=false,ctx=null,voices=[];
function stopSound(){for(const v of voices){try{v.stop()}catch{}}voices=[]}
function sound(notes){
 stopSound();
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 ctx=ctx||new Audio();if(ctx.state!=='running')ctx.resume().catch(()=>{});
 notes.forEach((n,i)=>{const start=ctx.currentTime+.045+i*.43;
 const osc=ctx.createOscillator(),vol=ctx.createGain();osc.type='triangle';osc.frequency.value=440*2**((n-69)/12);
 vol.gain.setValueAtTime(.0001,start);vol.gain.exponentialRampToValueAtTime(.19,start+.02);vol.gain.exponentialRampToValueAtTime(.0001,start+.38);
 osc.connect(vol);vol.connect(ctx.destination);osc.start(start);osc.stop(start+.40);voices.push(osc);});
}
function action(label,fn,secondary=false){let b=document.createElement('button');b.textContent=label;if(secondary)b.className='listen';b.onclick=fn;el('buttons').append(b)}
function openWorld(id){location.hash='world-'+(id+1)}
function renderRoute(){
 cancelAnimationFrame(frame);stopSound();let match=/^#world-(10|[1-9])$/.exec(location.hash);el('home').hidden=!!match;el('play').hidden=!match;
 if(!match){if(restoreFocus){document.querySelectorAll('.tile')[active].focus({preventScroll:true});document.querySelectorAll('.tile')[active].scrollIntoView({block:'center',behavior:'instant'});restoreFocus=false}return}
 active=Number(match[1])-1;index=0;restoreFocus=true;const [name,,premise,more]=worlds[active];
 el('name').textContent=name;el('premise').textContent=premise;el('more').textContent=more;el('play').style.setProperty('--sky',palettes[active][0]);window.scrollTo({top:0,behavior:'instant'});begin();
}
function begin(){phase='before';const r=rounds[index];drawWorld(el('scene'),active,0,r);el('feedback').textContent='';el('buttons').replaceChildren();
 el('question').textContent=r.low+' – '+r.high+' · '+r.first;
 action('Поднять «'+r.low+'»',()=>{phase='after';sound([r.midi+r.gap,r.midi+12]);const t=performance.now();
 function tick(now){const p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t)/550);drawWorld(el('scene'),active,p,r);if(p<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick);ask(r)});
 action('Послушать',()=>sound([r.midi,r.midi+r.gap]),true)
}
function ask(r){el('question').textContent='Теперь '+r.high+' – '+r.low+'. Какой это интервал?';el('buttons').replaceChildren();
 r.choices.forEach(c=>action(c,()=>{if(c!==r.answer){el('feedback').textContent=r.hint+' Попробуй ещё раз.';return}
 el('feedback').textContent='Верно! '+r.hint;el('buttons').replaceChildren();action(index===rounds.length-1?'Сыграть снова':'Следующая пара',()=>{cancelAnimationFrame(frame);stopSound();index=(index+1)%rounds.length;begin()});action('Послушать',()=>sound([r.midi+r.gap,r.midi+12]),true)}));action('Послушать',()=>sound([r.midi+r.gap,r.midi+12]),true)
}
worlds.forEach(([name,desc],i)=>{const b=document.createElement('button');b.className='tile';const c=document.createElement('canvas');c.width=600;c.height=340;c.setAttribute('aria-hidden','true');drawWorld(c,i,0);
 const title=document.createElement('h3');title.textContent=name;const p=document.createElement('p');p.textContent=desc;b.append(c,title,p);b.onclick=()=>openWorld(i);el('grid').append(b)});
drawWorld(el('cover'),0,0);el('start').onclick=()=>openWorld(0);el('back').onclick=()=>{location.hash='catalog'};window.addEventListener('hashchange',renderRoute);renderRoute();
