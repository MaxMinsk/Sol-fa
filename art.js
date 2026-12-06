'use strict';
const palettes=[
 ['#c6dfd3','#2c6657','#efab4e','#184337'],['#f5debf','#58865a','#c9583e','#284f39'],
 ['#232e59','#858bd2','#efbd66','#464273'],['#c0dce2','#357186','#d67043','#284b59'],
 ['#fcdeb8','#586e9e','#d35c50','#373f62'],['#f1c7b9','#a4434c','#f6ca77','#553b47'],
 ['#cce6ed','#3c8b9f','#e4ac59','#1a556b'],['#cabfe8','#63558e','#f4ad5c','#36374d'],
 ['#e4dbb4','#968354','#cb7653','#51493a'],['#eed7db','#a76e86','#e5ad5f','#584353']
];
function drawWorld(canvas,id,shift=0,round={gap:4,low:'до',high:'ми'}){
 const g=canvas.getContext('2d'),[sky,mid,gold,dark]=palettes[id];
 g.setTransform(canvas.width/600,0,0,canvas.height/340,0,0);
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function ellipse(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
 function path(pts,c,width=0){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke()}else{g.closePath();g.fillStyle=c;g.fill()}}
 function text(s,x,y,c,size){g.font='bold '+size+'px system-ui';g.fillStyle=c;g.textAlign='center';g.fillText(s,x,y)}
 function pine(x,y,s){rect(x-3,y-13,6,20,dark);path([[x-s,y-10],[x,y-90*s/40],[x+s,y-10]],mid)}
 rect(0,0,600,340,sky);
 if(id===0){
  ellipse(492,63,36,36,'#f7d79a');for(let i=0;i<10;i++){let y=180+(i*19)%54;rect(i*64-8,y,58,340-y,'#9fbfb1');for(let j=0;j<3;j++)rect(i*64+7+j*12,y+12,5,10,sky)}
  path([[100,317],[100,62],[142,32],[448,32],[502,66],[502,317]],mid);
  for(const x of [138,330]){rect(x,57,132,260,'#dcebe3');for(let y=61;y<317;y+=25){rect(x,y,132,2,'#aac5b6')}rect(x+61,57,4,259,'#748d80')}
  rect(88,307,428,16,dark);
 }else if(id===1){
  ellipse(465,64,35,35,'#fff0c6');ellipse(86,302,220,111,'#a7bc7c');ellipse(460,300,300,108,'#88ac76');
  for(const [x,y,s] of [[55,295,42],[542,250,36],[485,271,25],[103,249,22],[578,310,54]])pine(x,y,s);
  rect(0,307,600,33,dark);
 }else if(id===2){
  for(let i=0;i<46;i++)ellipse((i*83+17)%590,(i*i*43+29)%325,i%3+1,i%3+1,'#ddd5f1');
  g.save();g.translate(474,89);g.rotate(-.35);ellipse(0,0,66,14,gold);ellipse(0,-3,34,34,mid);g.restore();
  ellipse(80,391,233,90,dark);ellipse(497,374,235,70,mid);
 }else if(id===3){
  ellipse(89,57,28,28,'#fff1c9');path([[0,242],[173,102],[280,206],[400,84],[600,241],[600,340],[0,340]],'#8aa9ab');
  path([[0,273],[162,145],[279,227],[461,129],[600,270],[600,340],[0,340]],mid);
  for(let x=25;x<600;x+=74)rect(x,267,11,72,dark);rect(0,260,600,12,dark);for(let x=6;x<600;x+=18)rect(x,254,9,6,gold);
 }else if(id===4){
  for(let j=0;j<5;j++)for(let i=0;i<9;i++){let x=i*75-22,y=j*74-20;
  if((i+j)%4===0)path([[x,y],[x+65,y],[x,y+65]],mid);if((i+2*j)%5===1)ellipse(x+32,y+32,27,27,gold)}
  rect(99,54,402,234,'#fff3d7');for(let x=102;x<501;x+=28)rect(x,55,1,232,'#e5d6ba');for(let y=56;y<288;y+=28)rect(100,y,400,1,'#e5d6ba');
 }else if(id===5){
  rect(0,0,600,295,'#f5daae');for(let i=0;i<7;i++){ellipse(24+i*22,-3,30,242-i*22,i%2?mid:dark);ellipse(576-i*22,-3,30,242-i*22,i%2?mid:dark)}
  rect(0,280,600,60,mid);for(let x=0;x<600;x+=45)path([[x,340],[x+65,281]],dark,2);
 }else if(id===6){
  ellipse(469,63,34,34,'#ffe3a0');for(let j=0;j<4;j++){rect(0,220+j*29,600,40,j%2?mid:dark);for(let x=-40;x<640;x+=65)ellipse(x+(j%2)*34,219+j*29,38,12,j%2?mid:dark)}
  path([[48,238],[60,111],[82,111],[96,238]],'#fff2d2');rect(57,156,29,19,gold);rect(57,101,29,13,dark);path([[50,101],[71,85],[92,101]],gold);
 }else if(id===7){
  rect(45,33,510,274,dark);rect(64,52,472,159,'#a7d4b7');
  for(let x=65;x<534;x+=13)rect(x,53,1,157,'#95bfaa');
  for(let j=0;j<2;j++)for(let i=0;i<8;i++)rect(69+i*45,227+j*28,34,18,(i+j)%3===0?gold:mid);
  for(let i=0;i<2;i++){ellipse(472+i*32,249,13,13,sky);path([[472+i*32,249],[467+i*32,240]],dark,3)}
 }else if(id===8){
  for(let j=0;j<7;j++)for(let i=0;i<14;i++)ellipse(15+i*45,18+j*52,1.6,1.6,mid);
  g.save();g.translate(180,168);g.rotate(-.13);rect(-101,-108,202,218,'#fff6db');rect(-45,-117,91,18,'#c4b783');g.restore();
  g.save();g.translate(411,163);g.rotate(.12);rect(-80,-103,160,212,'#f8e7ba');rect(-34,-110,70,18,'#bda87f');g.restore();
  path([[486,236],[535,285]],dark,15);ellipse(470,217,41,41,dark);ellipse(470,217,32,32,'#c6ded1');
 }else{
  rect(58,51,484,242,dark);path([[65,45],[166,30],[300,56],[300,281],[168,255],[65,272]],'#fff4da');
  path([[300,56],[434,30],[535,45],[535,272],[432,255],[300,281]],'#fff0d4');
  for(let i=0;i<3;i++){rect(90,79+i*14,84-i*13,3,'#d7bfa8');rect(436,80+i*14,62-i*9,3,'#d7bfa8')}
  path([[460,38],[476,38],[475,90],[468,84],[460,92]],mid);
 }
 const xs=id===0?[204,396]:[200,389],ys=[237-144*shift,237-12*round.gap];
 xs.forEach((x,i)=>{const y=ys[i],color=i?'#253a4a':'#a84732';
  if(id===0){rect(x-34,y-42,68,66,dark);rect(x-28,y-36,56,53,i?'#9fbfaf':gold)}
  else if(id===2){g.strokeStyle='#ddd2ef';g.lineWidth=2;g.beginPath();g.ellipse(x,y,56,29,-.3,0,7);g.stroke()}
  else if(id===1){rect(x-3,y,6,307-y,mid);ellipse(x+12,y+36,16,7,mid)}
  else if(id===3){rect(x-34,y+12,68,15,gold);ellipse(x-20,y+29,8,8,dark);ellipse(x+20,y+29,8,8,dark)}
  ellipse(x,y,27,24,color);text(i?round.high:round.low,x,y+7,'#fff',20);
 });
}
