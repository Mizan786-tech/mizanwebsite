/* The beach picture at the top of the page, drawn as SVG. sun: 0 at sunrise to 1 at sunset. wave: metres.
   moon: phase angle, drawn as seen from Cape Town. */
window.Scene=function(o){
 var night=o.phase==='night',g='',i,A=Math.max(3,Math.min(17,2+o.wave*6));
 var hill={day:'#4d8a78',dawn:'#7d7f93',dusk:'#7a5670',night:'#0c2236'}[o.phase],hill2={day:'#6fa892',dawn:'#a59aa6',dusk:'#a06f7c',night:'#12304a'}[o.phase];
 var sea={day:['#2aa3b8','#1687a3','#0f6f8d'],dawn:['#5fa3b5','#41899f','#2b7089'],dusk:['#8a6f8e','#6a5d86','#4c4f79'],night:['#123e5e','#0e3350','#0a2740']}[o.phase];
 if(o.wet&&!night){hill='#5d7a80';hill2='#86a0a5';sea=['#5d929f','#48808f','#356c7c']}
 if(night){for(i=0;i<34;i++)g+='<circle class="tw'+(i%2?' b':'')+'" cx="'+(i*73%400)+'" cy="'+(28+i*41%80)+'" r="'+(i%5?1:1.7)+'" fill="#fff"/>';
  if(o.moon!==null&&!o.wet)g+='<g transform="translate(306 24)">'+Salaah.disc(o.moon,46)+'</g>'}
 else if(!o.wet){var f=Math.max(0,Math.min(1,o.sun)),x=350-300*f,y=122-88*Math.sin(Math.PI*f),c=o.phase==='day'?'#ffd84a':'#ffb347';
  g+='<circle cx="'+x+'" cy="'+y+'" r="38" fill="'+c+'" opacity=".28"/><circle cx="'+x+'" cy="'+y+'" r="23" fill="'+c+'"/>'}
 function cloud(x,y,s,k){return'<g class="cl"><path transform="translate('+x+' '+y+') scale('+s+')" fill="'+(o.wet?'#e9eff2':'#fff')+'" opacity="'+k+'" d="M0 20a12 12 0 0 1 12-12 17 17 0 0 1 32-3 13 13 0 0 1 22 8 9 9 0 0 1 2 17H10A10 10 0 0 1 0 20z"/></g>'}
 if(!night||o.wet){var k=night?.25:.85;g+=cloud(30,44,.8,k)+cloud(200,34,.6,k);if(o.wet)g+=cloud(100,30,1.2,k)+cloud(280,42,1,k)}
 g+='<path fill="'+hill2+'" d="M150 142l40-14 44-6 38 7 46-16 40 5 42-9v33z"/><path fill="'+hill+'" d="M0 142V92l26-10 34 4 22-9 30 12 24 22 30 13 26 18z"/>';
 function wave(y,a,p,cls,fill,foam){var d='M-100 '+y;for(var x=-100;x<520;x+=p)d+='q'+p/4+' '+-a+' '+p/2+' 0t'+p/2+' 0';
  return'<g class="wv '+cls+'"><path fill="'+fill+'" d="'+d+'V232H-100z"/>'+(foam?'<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="'+(night?.45:.9)+'" d="'+d+'"/>':'')+'</g>'}
 g+='<path fill="'+sea[0]+'" d="M0 140h400v92H0z"/>'+wave(154,A*.5,50,'b',sea[1],0)+wave(170,A,100,'',sea[2],1);
 var sand={day:'#f3d9a0',dawn:'#e8c79c',dusk:'#d9a583',night:'#34435a'}[o.phase];
 g+='<g class="wv c"><path fill="'+sand+'" d="M-100 196q25 -5 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V232H-100z"/></g>';
 /* Beach huts, in colours that are not used for ratings. */
 function hut(x,c,roof){return'<g transform="translate('+x+' 214)"><path fill="'+c+'" d="M0 0v-34h34V0z"/><path fill="'+roof+'" d="M-4 -33L17 -52 38 -33z"/><path fill="#fff" d="M11 0v-22h12V0z"/><path stroke="#fff" stroke-width="2" opacity=".55" d="M5.500 0v-33M28.500 0v-33"/></g>'}
 var H=[['#d6438a','#fff'],['#2f62c9','#ffe9b8'],['#0b8a86','#fff'],['#8a3fa8','#ffe9b8'],['#3fa9dc','#fff']];
 H.forEach(function(h,j){g+=hut(18+j*46,h[0],h[1])});
 g+='<g transform="translate(330 216) rotate(9)"><path fill="#fff" d="M0 0c-10-18-9-46 0-62 9 16 10 44 0 62z"/><path fill="#d6438a" d="M-1.500-1V-61h3V-1z"/></g>';
 if(night||o.phase==='dusk')g+='<path fill="#061a30" opacity="'+(night?.5:.14)+'" d="M0 160h400v72H0z"/>';
 if(night)H.forEach(function(h,j){g+='<path fill="#ffe08a" d="M'+(29+j*46)+' 214v-22h12v22z"/>'});
 return g};
