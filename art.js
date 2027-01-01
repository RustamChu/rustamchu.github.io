/* Пиксельные картинки сайта рисует код. paint(ctx, край, x, y, w, h), scene(canvas, такт, без героя), hero(ctx, высота).
   Этот же файл вписан в главную между метками ART: вписывает build_site.ps1 */
{
const P=[
 {n:'Пограничье',rock:'#3a4630',dark:'#2c3626',cav:'#6f8a78',far:'#86a08c',edge:'#a5b96a'},
 {n:'Чёрная обитель',rock:'#353d4a',dark:'#272e39',cav:'#62728a',far:'#7888a0',edge:'#9fb0c4'},
 {n:'Каменное море',rock:'#6b4a35',dark:'#523827',cav:'#b08a5f',far:'#c6a277',edge:'#e6c48d'},
 {n:'Иссар',rock:'#5d3440',dark:'#472732',cav:'#a8687a',far:'#bd8090',edge:'#e9b7b4'},
 {n:'Излом',rock:'#1e1b26',dark:'#15121b',cav:'#4a4260',far:'#5b5275',edge:'#8f86b4'}];
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,(s^s>>>14)>>>0)/4294967296);
const G='#c5f2d2',F='#ffb45e';
function paint(g,i,x0,y0,w,h){
 const p=P[i],R=rnd(91+i*17),r=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x0+Math.round(x),y0+Math.round(y),Math.round(a),Math.round(b))};
 g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();
 r(0,0,w,h,p.rock);
 for(let k=0;k<w*h/60;k++)r(R()*w,R()*h,1+R()*5,1+R()*2,R()<.6?p.dark:p.rock);
 const fl=[],ce=[];
 for(let x=0;x<w;x++){fl[x]=h*.84+Math.sin(x*.07+i)*2+Math.sin(x*.19+i*3)*1.3|0;ce[x]=h*.16+Math.sin(x*.05+i*2)*3+Math.abs(Math.sin(x*.31+i))*4|0;
  const e=Math.min(x,w-1-x);if(e<7){const q=(7-e)*h*.035|0;ce[x]+=q;fl[x]-=q}}
 for(let x=0;x<w;x++){r(x,ce[x],1,fl[x]-ce[x],p.cav);r(x,ce[x]+(fl[x]-ce[x])*.5,1,(fl[x]-ce[x])*.5,p.far);r(x,fl[x],1,1,p.edge);r(x,ce[x]-1,1,1,p.dark)}
 const at=x=>fl[Math.max(0,Math.min(w-1,Math.round(x)))],k=h/64;
 const house=(x,c,roof,t)=>{const b=at(x+8)+1,H=14*k;r(x,b-H,17*k,H,c);r(x+11*k,b-H,6*k,H,'#0003');for(let j=0;j<8*k;j++)r(x-2+j,b-H-j,17*k+4-2*j,1,roof);r(x+4*k,b-H+4*k,3*k,4*k,t||'#22201c')};
 if(i==0){
  for(let j=0;j<w/15;j++){const x=R()*w,b=at(x),s=(10+R()*16)*k;r(x,b-3*k,2,3*k,'#2b2a20');for(let q=0;q<s;q++)r(x-(s-q)*.28,b-3*k-q,(s-q)*.56+1,1,q%4?'#38503f':'#2c4033')}
  for(let j=0;j<w/70;j++)house(18+j*70+R()*18,'#7a5b41','#4a3329',j%2?F:0);
  for(let j=0;j<w/90;j++){const x=52+j*90,b=at(x);r(x,b,26,3*k,'#3f7a7c');r(x+3,b,9,1,'#a9dcd2')}
 }
 if(i==1){
  for(let x=10;x<w-20;x+=34){const b=at(x),H=30*k;r(x,b-H,5,H,'#3e4859');r(x,b-H,1,H,'#8b9ab0');for(let q=0;q<9;q++)r(x+5+q,b-H+6-Math.sqrt(81-(q-9)**2)*.7,1,3,'#3e4859'),r(x+34-q,b-H+6-Math.sqrt(81-(q-9)**2)*.7,1,3,'#3e4859');
   if(R()<.55){r(x+17,b-H+1,1,7*k,'#272e39');r(x+14,b-H+8*k,7,6*k,'#b58a4a');r(x+13,b-H+13*k,9,2,'#8a6534')}
   else{r(x+15,b-4,6,4,'#c9cdbf');r(x+16,b-3,1,1,'#272e39');r(x+19,b-3,1,1,'#272e39');r(x+24,b-9,2,9,'#d8d4c0');r(x+24,b-12,2,3,F)}}
 }
 if(i==2){
  const m=w*.5|0;for(let x=m-24;x<m+24;x++)r(x,at(x),1,h,'#3a2418');
  for(let x=m-27;x<m+27;x++){const d=((x-m)/27)**2*-4+4|0;r(x,at(m-27)-2+d,1,2,'#4a2f20');if(x%6==0)r(x,at(m-27)-9+d,1,8,'#4a2f20')}
  for(let j=0;j<w/22;j++){const x=R()*w;if(Math.abs(x-m)<32)continue;const s=(6+R()*12)*k,b=at(x);if(R()<.4){r(x,b-s*.7,3,s*.7,'#7fd0bd');r(x+3,b-s*.45,2,s*.45,'#4f9c92');r(x,b-s*.7,1,s*.7,G)}else for(let q=0;q<s;q++)r(x-(s-q)*.4,b-q,(s-q)*.8+1,1,q<s*.5?'#7f5a3e':'#946b4b')}
  const wx=w*.78,wy=h*.36;r(wx,wy,13,3,'#452a20');for(let q=0;q<10;q++){r(wx+4-q,wy-q*.5,1,5-q*.3,'#452a20');r(wx+9+q,wy-q*.6,1,5-q*.3,'#452a20')}r(wx+13,wy-1,4,2,'#452a20');
 }
 if(i==3){
  for(let x=12;x<w-12;x+=26){const b=at(x),H=34*k;r(x,b-H,6,H,'#d9a5a0');r(x+4,b-H,2,H,'#b47f82');r(x-2,b-H,10,3,'#efc9bf');r(x-2,b-3,10,3,'#efc9bf')}
  for(let j=0;j<w/64;j++){const x=26+j*64,b=at(x);r(x,b-8*k,20,2,'#f3e2d2');r(x+2,b-7*k,2,7*k,'#6d3c49');r(x+16,b-7*k,2,7*k,'#6d3c49');r(x+5,b-10*k,2,2,F);r(x+12,b-10*k,2,2,F);const c=ce[x+10];r(x+10,c,1,8*k,'#472732');r(x+4,c+8*k,13,2,'#e8b45a');for(let q=0;q<4;q++)r(x+4+q*4,c+6*k,1,2,'#fff1c4')}
 }
 if(i==4){
  for(let j=0;j<w/18;j++){const x=R()*w,y=h*.3+R()*h*.4,s=2+R()*7;r(x,y,s,s*.7,'#2b2638');r(x,y,s,1,'#8f86b4')}
  for(let j=0;j<w/62;j++){const x=20+j*62+R()*14,y=ce[x|0]||10;r(x,y,18*k,13*k,'#6a5f88');r(x+12*k,y,6*k,13*k,'#544a70');for(let q=0;q<8*k;q++)r(x-2+q,y+13*k+q,18*k+4-2*q,1,'#35304a');r(x+4*k,y+5*k,3*k,4*k,G)}
  const ex=w*.66,ey=h*.58;r(ex-7,ey-3,15,7,'#d9d3ee');r(ex-9,ey-1,19,3,'#d9d3ee');r(ex-2,ey-3,5,7,'#b5413c');r(ex,ey-1,1,3,'#15121b')
 }
 g.restore()}
function hero(g,hy){const r=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(x,y,a,b)};hy=Math.round(hy);
 r(131,104,1,hy-104,'#2a201a');r(129,hy,6,8,'#a4492f');r(130,hy-5,4,5,'#f0c9a0');r(129,hy-6,6,2,'#3a2418');r(129,hy+8,2,4,'#2a201a');r(133,hy+8,2,4,'#2a201a');r(136,hy+2,3,4,F);r(137,hy+3,1,2,'#fff6d6')}
function scene(c,t,empty){
 const W=c.width=264,H=c.height=372,g=c.getContext('2d'),R=rnd(7),r=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
 ['#8fa39c','#9aaea5','#a8bbaf','#b9c9ba','#c9d5c4'].forEach((q,i)=>r(0,i*21,W,22,q));
 for(let k=0;k<90;k++)r(R()*W,R()*96,6+R()*16,1,R()<.5?'#a3b5aa':'#bccbbd');
 for(let a=0;a<Math.PI;a+=.006){const x=132+Math.cos(a)*116,y=100-Math.sin(a)*90;r(x,y,2,1,'#eafbe9')}
 const tower=(x,w,h,col,roof)=>{r(x,102-h,w,h,col);r(x+w*.65,102-h,w*.35,h,'#0002');if(roof)for(let q=0;q<w*.9;q++)r(x-1+q/2,102-h-q,w+2-q,1,roof);else for(let q=0;q<w;q+=4)r(x+q,100-h,2,2,col);
  for(let y=102-h+4;y<97;y+=6)for(let q=2;q<w-2;q+=4)if(R()<.5)r(x+q,y,2,2,(R()*9+t|0)%8?F:'#5a4a44')};
 for(let k=0;k<15;k++)tower(26+k*14+R()*4,9+R()*6,14+R()*18,'#73857f',R()<.6?'#5f716d':0);
 for(let k=0;k<12;k++)tower(36+k*16+R()*5,10+R()*7,20+R()*18,'#4c5d59',R()<.7?'#a4492f':0);
 tower(118,26,52,'#36453f','#e8714e');tower(106,11,34,'#3f504a','#a4492f');tower(146,11,36,'#3f504a','#a4492f');
 r(0,102,W,7,'#2c3a34');r(0,102,W,1,'#8fa37f');
 for(let i=0;i<5;i++)paint(g,i,0,108+i*53,W,53);
 for(let y=104;y<H;y++){const w=10-(y-104)*.022;g.globalAlpha=.55;r(132-w/2,y,w,1,G);g.globalAlpha=.9;r(132-w/6,y,w/3+.5,1,'#f4fff2')}
 g.globalAlpha=1;
 for(let x=0;x<5;x++)r(119+x*6,101,3,8,'#d6dccb');r(117,99,31,3,'#eef3e4');
 if(!empty)hero(g,182+(t%2));
}
window.ART={paint,scene,hero,P};
}
