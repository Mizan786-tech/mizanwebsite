/* Salaah times, Hijri date and moon for Cape Town, worked out on the device (no internet needed).
   Fajr 18 degrees, Isha 17 degrees, Asr when a shadow equals its object (Shafi'i): this matches the
   timetable the Muslim Judicial Council published for December 2026. */
window.Salaah=(function(){
 var R=Math.PI/180,TZ=2,LAT=-33.925,LON=18.424;
 var MONTHS=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Akhirah','Rajab','Sha\'ban','Ramadaan','Shawwal','Dhul Qa\'dah','Dhul Hijjah'];
 function dayNo(s){return Math.round(Date.parse(s+'T00:00:00Z')/864e5)}
 function iso(n){return new Date(n*864e5).toISOString().slice(0,10)}
 function pos(d){ /* d: days since noon UTC on 1 January 2000 */
  var g=(357.529+0.98560028*d)*R,q=280.459+0.98564736*d,L=(q+1.915*Math.sin(g)+0.02*Math.sin(2*g))*R,e=(23.439-0.00000036*d)*R,
   ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15,eq=q/15-ra;eq-=24*Math.round(eq/24);
  return{dec:Math.asin(Math.sin(e)*Math.sin(L)),eq:eq}}
 /* Local clock hour when the sun stands at altitude alt(dec), before (-1) or after (1) midday. */
 function at(day,alt,side,lat,lon){
  var t=12,i,p,x;for(i=0;i<5;i++){p=pos(day-10957.5+(t-TZ)/24);
   x=side?Math.acos((Math.sin(alt(p.dec))-Math.sin(lat*R)*Math.sin(p.dec))/(Math.cos(lat*R)*Math.cos(p.dec)))/R/15:0;
   t=12+TZ-lon/15-p.eq+side*x}
  return t}
 function fixed(a){return function(){return a*R}}
 function sun(date,lat,lon){var n=dayNo(date);return{up:at(n,fixed(-0.833),-1,lat,lon),down:at(n,fixed(-0.833),1,lat,lon)}}
 function times(date){var n=dayNo(date),s=sun(date,LAT,LON);
  return[{n:'Fajr',t:at(n,fixed(-18),-1,LAT,LON)},{n:'Sunrise',t:s.up,no:1},{n:'Dhuhr',t:at(n,null,0,LAT,LON)},
   {n:'Asr',t:at(n,function(dec){return Math.atan(1/(1+Math.tan(Math.abs(LAT*R-dec))))},1,LAT,LON)},
   {n:'Maghrib',t:s.down},{n:'Isha',t:at(n,fixed(-17),1,LAT,LON)}]}
 /* Months as day numbers. off: announced starts read from the web ({"1448-7":"2026-12-11"}), used only within a
    day of the expected start. fix: this device's own corrections ("1448-8": -1, 0 or 1), which come on top. */
 function months(fix,off){var out=[],T=window.HIJRI;fix=fix||{};off=off||{};
  for(var i=0;i<T.length;i++){var k=T[i][0]+'-'+T[i][1],t=dayNo(T[i][2]),s=t,p=out[i-1],a=fix[k]||0,o=off[k]?dayNo(off[k]):NaN,known=Math.abs(o-t)<=1&&!(p&&p.ok&&(o-p.s<29||o-p.s>30));
   if(known)s=o;if(a)s+=a;else if(!known&&p&&p.moved)s=Math.min(Math.max(s,p.s+29),p.s+30);
   out.push({k:k,y:T[i][0],m:T[i][1],name:MONTHS[T[i][1]-1],s:s,adj:a,moved:s!==t,ok:!a&&(known||T[i][2]<=window.HIJRI_OFFICIAL)})}
  return out}
 function hijri(day,M){for(var i=M.length-2;i>=0;i--)if(day>=M[i].s)return day<M[i+1].s?{i:i,d:day-M[i].s+1,m:M[i]}:null;return null}
 var NAMES=['New moon','First quarter','Full moon','Last quarter'],BETWEEN=['Waxing crescent','Waxing gibbous','Waning gibbous','Waning crescent'];
 function moon(ms){var T=window.MOON,x=ms/6e4,i=0;while(i<T.length&&T[i]<=x)i++;if(!i||i+4>T.length)return null;
  var a=90*((i-1)%4+(x-T[i-1])/(T[i]-T[i-1])),name=BETWEEN[(i-1)%4],h=720;
  if(x-T[i-1]<h)name=NAMES[(i-1)%4];else if(T[i]-x<h)name=NAMES[i%4];
  var next=[];for(var j=i;j<i+4;j++)next.push({n:NAMES[j%4],k:j%4,ms:T[j]*6e4});
  return{a:a,name:name,lit:(1-Math.cos(a*R))/2,next:next}}
 /* Drawn as seen from the southern hemisphere: a growing moon is lit on the left. */
 function disc(a,size){var wax=a<=180,c=Math.cos(a*R),rx=Math.abs(c)*46;
  return'<svg viewBox="0 0 100 100" width="'+size+'" height="'+size+'" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#26454f"/><g'+(wax?'':' transform="matrix(-1 0 0 1 100 0)"')+'><path fill="#f6efcf" d="M50 4A46 46 0 0 0 50 96A'+rx.toFixed(2)+' 46 0 0 '+(c>0?1:0)+' 50 4z"/></g></svg>'}
 return{sun:sun,times:times,months:months,hijri:hijri,moon:moon,disc:disc,dayNo:dayNo,iso:iso}})();
