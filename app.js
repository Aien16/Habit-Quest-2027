const KEY='hq2027v2',$=s=>document.querySelector(s),lastW={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>fmt(new Date());
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return fmt(d)};
const P={drop:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',dumb:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',twist:'<path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4"/>',squat:'<path d="M12 4v13M8 13l4 4 4-4M6 21h12"/>',stretch:'<circle cx="12" cy="5" r="2"/><path d="M12 8v6M5 10l7-2 7 2M9 21l3-7 3 7"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M11 22l2-6-3-3 1-5 3 2 3 1M9 11l-2 3"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',calm:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 2 2 0-3-1-5 1-8z"/>',play:'<path d="M7 4v16l13-8z"/>',check:'<path d="M5 12l5 5 9-10"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',scale:'<path d="M5 4h14l2 16H3z"/><path d="M9 9a3 3 0 0 0 6 0"/>',crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8H8"/>',code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',sword:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',shield:'<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/>',helm:'<path d="M4 14a8 8 0 0 1 16 0v3H4zM9 17v-4h6v4"/>',vest:'<path d="M8 3 4 7v5h3v9h10v-9h3V7l-4-4-4 3z"/>',boot:'<path d="M8 3h6v8l6 3v5H4v-5l4-2z"/>',glove:'<path d="M7 21v-8L5 9a1.5 1.5 0 0 1 3-1l1 2V4a1.5 1.5 0 0 1 3 0v6V3a1.5 1.5 0 0 1 3 0v8V5a1.5 1.5 0 0 1 3 0v10c0 4-2 6-6 6z"/>',cape:'<path d="M7 3h10l3 17-8-3-8 3z"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',bag:'<path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0"/>',brain:'<path d="M12 4.5C12 3.5 11 3 10 3C8.5 3 7.5 4 7.5 5.2C6 5.5 5 6.8 5 8.2C5 9 5.3 9.6 5.8 10.1C5.3 10.6 5 11.3 5 12C5 13 5.5 13.8 6.3 14.2C6.2 15.8 7.3 17 8.8 17C9.3 18.5 10.5 19.5 12 19.5Z"/><path d="M12 4.5C12 3.5 13 3 14 3C15.5 3 16.5 4 16.5 5.2C18 5.5 19 6.8 19 8.2C19 9 18.7 9.6 18.2 10.1C18.7 10.6 19 11.3 19 12C19 13 18.5 13.8 17.7 14.2C17.8 15.8 16.7 17 15.2 17C14.7 18.5 13.5 19.5 12 19.5Z"/><path d="M8.5 9.5C9.5 9.5 10.5 10.2 10.5 11.2M7 14C8 13.8 9 14.4 9.4 15.3"/><path d="M15.5 9.5C14.5 9.5 13.5 10.2 13.5 11.2M17 14C16 13.8 15 14.4 14.6 15.3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3 3.7M6.6 7.6C3.9 9.3 2 12 2 12s4 7 10 7c1.5 0 2.9-.4 4.1-1"/>',chevl:'<path d="M15 5l-7 7 7 7"/>',chevr:'<path d="M9 5l7 7-7 7"/>',happy:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2M9 9.5h.01M15 9.5h.01"/>',sad:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16.5c1-1.5 2.2-2.2 3.5-2.2s2.5.7 3.5 2.2M9 9.5h.01M15 9.5h.01"/>',stress:'<circle cx="12" cy="12" r="9"/><path d="M8 15l1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4 1.6-1.4M8 8.2l2.2 1M16 8.2l-2.2 1M9 11h.01M15 11h.01"/>',tired:'<circle cx="12" cy="12" r="9"/><path d="M7.8 10h2.6M13.6 10h2.6"/><ellipse cx="12" cy="15.5" rx="1.5" ry="2"/>'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||P.star}</svg>`;
const CN={body:'Body',mind:'Mind',create:'Create',life:'Routine'},CI={body:'dumb',mind:'book',create:'scissors',life:'list'};
const SL=[['am','Morning','sun'],['day','Daytime','bolt'],['pm','Evening','moon'],['any','Anytime','star']],NX={am:'pm',pm:'any',any:'am'};

/* Gear: every level from 2 to 49 drops one item. 8 slots x 6 tiers. Slot order: weapon, helm, armor, boots, shield, gloves, cape, aura. */
const SLN=['Weapon','Helm','Armor','Boots','Shield','Gloves','Cape','Aura'],SI=['sword','helm','vest','boot','shield','glove','cape','sun'];
const GN=[['Wooden Stick','Iron Blade','Violet Edge','Amethyst Saber','Voidfang','Eclipse Sword'],['Cloth Hood','Iron Cap','Horned Helm','Crested Helm','Void Crown','Eclipse Crown'],['Worn Tunic','Leather Vest','Chainmail','Plate Cuirass','Nightplate','Eclipse Armor'],['Sandals','Leather Boots','Iron Greaves','Swift Boots','Shadowstriders','Eclipse Treads'],['Pot Lid','Iron Buckler','Rune Shield','Crystal Aegis','Nightguard','Mythic Bulwark'],['Cloth Wraps','Leather Gloves','Iron Gauntlets','Rune Gauntlets','Voidgrips','Eclipse Fists'],['Rag Cape','Wool Cloak','Violet Cloak','Star Mantle','Nightfall Cape','Eclipse Mantle'],['Faint Spark','Calm Glow','Violet Aura','Rising Flame','Storm Halo','Eclipse Wings']];
const TC=['#6b6385','#9aa3bd','#8b5cf6','#c084fc','#e879f9','#fcd34d'],TA=['#4a4560','#cbd5e1','#c4b5fd','#f5d0fe','#fdf4ff','#fff7d6'];
const tiers=L=>{const K=Math.max(0,L-1);return[0,1,2,3,4,5,6,7].map(s=>K>s?Math.min(5,Math.floor((K-s-1)/8)):-1)};
const gearAt=L=>{const k=L-2;if(k<0||k>=48)return null;const s=k%8,t=Math.floor(k/8);return{s,t,name:GN[s][t],slot:SLN[s]}};
function sprite(L,od){const T=tiers(L),g=(s,f)=>T[s]>=0?f(T[s],TC[T[s]],TA[T[s]]):'';
const aura=g(7,(t,c,a)=>`<g class="au"><ellipse cx="32" cy="56" rx="${24+t*3}" ry="${46+t*2}" fill="${c}" opacity=".13"/><ellipse cx="32" cy="56" rx="${18+t*2}" ry="${38+t*2}" fill="${c}" opacity=".16"/>${t>=2?`<ellipse class="sp2" cx="32" cy="56" rx="${26+t*3}" ry="${48+t*2}" fill="none" stroke="${a}" stroke-width=".8" stroke-dasharray="3 6" opacity=".7"/>`:''}${t>=5?`<path d="M22 38Q-2 18 3 56Q11 46 22 52z" fill="${a}" opacity=".85"/><path d="M42 38Q66 18 61 56Q53 46 42 52z" fill="${a}" opacity=".85"/>`:''}</g>`);
const cape=g(6,(t,c,a)=>`<path d="M23 34L41 34L${45+t*1.6} ${74+t*2.4}L${19-t*1.6} ${74+t*2.4}Z" fill="${c}" opacity=".92"/><path d="M${19-t*1.6} ${74+t*2.4}L${45+t*1.6} ${74+t*2.4}" stroke="${a}" stroke-width="1.4"/>`);
const body='<g fill="#000" stroke="#4c1d95" stroke-width="1"><circle cx="32" cy="22" r="10"/><rect x="22" y="33" width="20" height="28" rx="5"/><rect x="14" y="35" width="7" height="25" rx="3.5"/><rect x="43" y="35" width="7" height="25" rx="3.5"/><rect x="23" y="59" width="8" height="30" rx="3"/><rect x="33" y="59" width="8" height="30" rx="3"/></g><circle cx="28" cy="22" r="1.7" fill="#e9d5ff"/><circle cx="36" cy="22" r="1.7" fill="#e9d5ff"/>';
const boots=g(3,(t,c,a)=>`<g fill="${c}"><rect x="22" y="${84-t}" width="10" height="${5+t}" rx="2"/><rect x="32" y="${84-t}" width="10" height="${5+t}" rx="2"/></g><g fill="${a}"><rect x="22" y="${84-t}" width="10" height="1.5"/><rect x="32" y="${84-t}" width="10" height="1.5"/></g>${t>=3?`<path d="M22 87l-5 2 5 1zM42 87l5 2-5 1z" fill="${a}"/>`:''}`);
const armor=g(2,(t,c,a)=>`<path d="M22 33h20v26q-10 4-20 0z" fill="${c}"/>${t>=1?`<path d="M32 33v27" stroke="${a}" stroke-width="1"/><rect x="22" y="55" width="20" height="3" fill="${a}"/>`:''}${t>=2?`<ellipse cx="21" cy="35" rx="5.5" ry="3.5" fill="${c}" stroke="${a}" stroke-width=".8"/><ellipse cx="43" cy="35" rx="5.5" ry="3.5" fill="${c}" stroke="${a}" stroke-width=".8"/>`:''}${t>=4?`<path d="M32 40l3.5 4.5-3.5 4.5-3.5-4.5z" fill="${a}"/>`:''}`);
const weapon=g(0,(t,c,a)=>{const len=18+t*4,w=2.4+t*.4,x=46.9-w/2;return `<g style="filter:drop-shadow(0 0 ${t>=3?3:0}px ${a})"><rect x="${x}" y="${58-len}" width="${w}" height="${len}" fill="${c}"/><path d="M${x} ${58-len}l${w/2} -4 l${w/2} 4z" fill="${a}"/><rect x="43" y="57.5" width="7.8" height="2.2" fill="${a}"/><rect x="45.9" y="59.5" width="2" height="6" fill="#2d1b4e"/></g>`});
const gloves=g(5,(t,c,a)=>`<rect x="13.2" y="56" width="8.6" height="6.5" rx="2.2" fill="${c}"/><rect x="42.2" y="56" width="8.6" height="6.5" rx="2.2" fill="${c}"/>${t>=1?`<rect x="13.2" y="56" width="8.6" height="1.4" fill="${a}"/><rect x="42.2" y="56" width="8.6" height="1.4" fill="${a}"/>`:''}`);
const shield=g(4,(t,c,a)=>`<path d="M5 44h16v12q0 10-8 14q-8-4-8-14z" fill="${c}" stroke="${a}" stroke-width="1"/>${t>=1?`<circle cx="13" cy="54" r="${2+t*.3}" fill="${a}"/>`:''}${t>=3?`<path d="M8 47h10" stroke="${a}" stroke-width="1"/>`:''}`);
const helm=g(1,(t,c,a)=>`<path d="M21.5 19.5A10.5 10.5 0 0 1 42.5 19.5z" fill="${c}"/><rect x="21.5" y="18.2" width="21" height="1.6" fill="${a}"/>${t>=2?`<path d="M23.5 13L17 4l9.5 5zM40.5 13L47 4l-9.5 5z" fill="${a}"/>`:''}${t===3?`<path d="M32 11.5q-1.5-8 5.5-10-2 4.5 0 8z" fill="${a}"/>`:''}${t>=4?`<path d="M24.5 8l2.5-5 5 4 5-4 2.5 5z" fill="${a}"/>`:''}`);
return `<svg class="spr${od?' od':''}" viewBox="0 0 64 100" role="img" aria-label="Your hero at level ${L}">${aura}${cape}${body}${boots}${armor}${weapon}${gloves}${shield}${helm}</svg>`}

/* Systems: character stats, boss armor, streaks and gold. */
const STK=['str','int','vit','dis','cft'],STN={str:'Strength',int:'Intellect',vit:'Vitality',dis:'Discipline',cft:'Craft'},STI={str:'dumb',int:'book',vit:'drop',dis:'target',cft:'scissors'},AB={str:'STR',int:'INT',vit:'VIT',dis:'DIS',cft:'CFT'};
const PERK={str:{5:'+10% boss damage',10:'+20% boss damage',20:'Crits deal ×2.5'},int:{5:'+10% gold',10:'+20% gold',20:'Weekly quests give +50% XP'},vit:{5:'Boss heals 25% less',10:'One free missed day per week',20:'Hold up to 3 Streak Freezes'},dis:{5:'Streak bonus arrives a day sooner',10:'Freezes cost 25% less',20:'Streak bonus cap +0.25'},cft:{5:'Create quests deal +15% damage',10:'Create quests earn +15% gold',20:'+10% crit chance'}};
const statOf=(n,c)=>c==='body'?(/stretch|yoga|walk|stroll|cycl|bike/i.test(n)?'vit':'str'):c==='mind'?'int':c==='create'?'cft':(/water|hydrat|sleep|bedtime|breath|meditat|mindful|relax/i.test(n)?'vit':'dis');
const BN='The boss';
const PH=[['Awakening','flame','Normal damage.'],['Armored','shield','Damage is −20% unless you clear a Hard quest (30+ base XP) today.'],['Enraged','bolt','Crits deal ×2.5 and gold is +25%, but missed days heal the boss double.'],['Last Stand','target','The final 5% of armor only breaks after you clear a weekly bonus quest.']];
const weekId=d=>addDays(d,-((dt(d).getDay()+6)%7));
const cat=l=>l.c||auto(l.n).c,entStat=l=>l.st||statOf(l.n,cat(l));
const PIL=[['Code','code',l=>/\bcod(e|ing)\b|program|develop|debug/i.test(l.n)&&!/morse/i.test(l.n)],['Exercise','dumb',l=>cat(l)==='body'&&!/stretch|yoga/i.test(l.n)],['Clip','scissors',l=>cat(l)==='create']];
const pillarState=(d=today())=>{const L=QL().filter(l=>l.d===d),rs=restAuto(d);return PIL.map((p,i)=>({n:p[0],i:p[1],ok:L.some(p[2])||(i===1&&rs)}))};
const keyCount=d=>pillarState(d).filter(x=>x.ok).length,pillar=l=>PIL.some(p=>p[2](l));
function statXP(){const o={str:0,int:0,vit:0,dis:0,cft:0};S.log.forEach(l=>{if(l.h==='bonus'||l.h.startsWith('q:')||l.h.startsWith('sv:')||l.h.startsWith('md:')){o.dis+=l.x;return}if(l.h==='weigh'){o.vit+=l.x;return}o[entStat(l)]+=l.x;if(pillar(l))o.dis+=Math.round(l.x/2)});return o}
const statLvs=()=>{const x=statXP(),o={};STK.forEach(s=>o[s]=Math.floor(Math.sqrt(x[s]/25)));return o},lv=s=>statLvs()[s];
const maxFz=()=>lv('vit')>=20?3:2,fzCost=()=>Math.round(100*(lv('dis')>=10?.75:1));
const effStk=()=>S.stk+(lv('dis')>=5?1:0);
const smult=()=>{const e=effStk(),i=[3,7,14,30].filter(t=>e>=t).length;return [1,1.1,1.25,1.5,1.75][i]+(i===4&&lv('dis')>=20?.25:0)};
const critCh=()=>Math.min(.4,.05*S.stk)+(lv('cft')>=20?.1:0);
const phase=()=>{const f=S.arm.hp/S.arm.max,k=f>.75?0:f>.5?1:f>.25?2:3;return{k,n:PH[k][0],i:PH[k][1],t:PH[k][2]}};
const capOf=hp=>{const f=hp/S.arm.max;return S.arm.max*(f>.75?1:f>.5?.75:f>.25?.5:.25)};
function hitArmor(d){const A=S.arm,open=S.ls===weekId(today()),lo=open?0:A.max*.05,nh=Math.max(Math.min(lo,A.hp),A.hp-d),real=A.hp-nh;A.hp=nh;A.cap=Math.min(A.cap,capOf(A.hp));return Math.round(real)}
function unhit(dm){if(!dm)return;const A=S.arm;A.hp=Math.min(A.max,A.hp+dm);A.cap=Math.max(A.cap,capOf(A.hp))}
const goldBal=()=>Math.max(0,S.log.reduce((a,l)=>a+(l.g!=null?l.g:Math.round(l.x*.2)),0)-S.spent);
const newArm=hs=>{const d=hs.filter(h=>h.a!=='ex').reduce((a,h)=>a+h.x,0)+25,m=Math.max(5000,Math.round(d*365*1.8/1000)*1000);return{max:m,hp:m,cap:m}};
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2700)}
function settle(){const y=addDays(today(),-1);let d=S.settled||y;if(d>=y)return;if(d<addDays(y,-60))d=addDays(y,-60);while(d<y){d=addDays(d,1);dayEnd(d)}S.settled=y;save()}
function dayEnd(d){if(keyCount(d)>=S.need){S.stk++;S.bst=Math.max(S.bst,S.stk);S.mm=0;return}
if(S.rest[d])return;const wk=weekId(d);
if(S.fz.n>0){S.fz.n--;S.fzd.push(d);return}
if(lv('vit')>=10&&S.free!==wk){S.free=wk;S.fzd.push(d);return}
S.mm=(S.mm||0)+1;const A=S.arm,ph=phase();if(S.hw.w!==wk)S.hw={w:wk,v:0};
let amt=A.max*[0,.01,.02,.03][Math.min(3,S.mm)]*(lv('vit')>=5?.75:1)*(ph.k===2?2:1);amt=Math.max(0,Math.min(amt,A.max*.06-S.hw.v,A.cap-A.hp));
A.hp+=amt;S.hw.v+=amt;const idx=[3,7,14,30].filter(t=>S.stk>=t).length,ni=Math.max(0,idx-1);S.stk=ni>0?[3,7,14,30][ni-1]:0;S.cb=true;
S.miss.push({d,h:Math.round(amt)});S.miss=S.miss.slice(-10)}
function loot(af0){const A=S.arm,af=A.hp/A.max,out=[];[[.75,'Awakening broken',300],[.5,'Armor cracked',300],[.25,'Enraged phase survived',300],[0,'Armor shattered',500]].forEach(([t,n,g])=>{if(af0>t&&af<=t&&!S.pb[t]){S.pb[t]=1;S.log.push({d:today(),h:'q:ph'+Math.round(t*100),n:'Loot chest: '+n,i:'trophy',c:'life',x:0,s:0,g,dm:0});out.push(n+' (+'+g+' gold)')}});return out}

/* Auto XP.
Physical tasks: XP = MET x minutes, with MET values from the Compendium of Physical Activities (2024): moderate calisthenics 3.8, light calisthenics 2.8,
vigorous 7.5, stretching/yoga 2.5, walking 3.0, leisure cycling 4.0, light housework 2.5. Rep-based tasks: reps x seconds per rep + 1.5 min setup and rest.
Mental and creative work has no Compendium values, so it earns a flat game-balance rate per focused minute. */
const EX=[[/water|hydrat|drink/i,'Hydration',0,0,0,'drop',0,'life',0],[/push[- ]?up/i,'Push-ups, moderate calisthenics',3.8,3,2,'dumb',0,'body',0],[/\bdips?\b/i,'Dips, moderate calisthenics',3.8,3,2,'dumb',0,'body',0],[/super ?man|back extension/i,'Back extensions, light calisthenics',2.8,3,2,'dumb',0,'body',0],[/bridge/i,'Glute bridges, light calisthenics',2.8,3,2,'squat',0,'body',0],[/twist|crunch|leg raise/i,'Core work, light calisthenics',2.8,1.5,2,'twist',0,'body',0],[/plank/i,'Plank, light calisthenics',2.8,0,1,'dumb',0,'body',0],[/squat|lunge|sit[- ]?up|pull[- ]?up/i,'Moderate calisthenics',3.8,3,2,'squat',0,'body',0],[/jumping jack|burpee|jump rope/i,'Vigorous calisthenics',7.5,1.5,2,'bolt',0,'body',0],[/stretch|yoga/i,'Stretching and yoga',2.5,0,3,'stretch',1,'body',0],[/walk|stroll/i,'Walking',3.0,0,10,'walk',0,'body',0],[/cycl|bike|biking/i,'Leisure cycling',4.0,0,15,'bike',0,'body',0],[/workout|exercise|gym|train|cardio/i,'General exercise',3.8,0,10,'dumb',0,'body',0],[/breath|meditat|mindful|relax/i,'Mindful rest',1.5,0,3,'calm',1,'life',0],[/sleep|bedtime|wind[- ]?down/i,'Sleep routine',1.5,0,5,'moon',1,'life',0],[/morse/i,'Studying',0,0,25,'book',0,'mind',1],[/\bcod(e|ing)\b|program|develop|debug|\bapp\b|website|javascript|python|html|css|leetcode|script/i,'Programming',0,0,30,'code',0,'mind',1],[/clip|edit|video|content|reel|upload|\bpost|draw|design|sketch|animat|thumbnail|render/i,'Content creation',0,0,30,'scissors',0,'create',1],[/\bread|journal|\bwrit/i,'Reading and writing',0,0,15,'book',0,'mind',.7],[/study|homework|assignment|revis|exam|lesson|class|research|learn|practi[cs]e|math|essay|thesis|review/i,'Studying',0,0,25,'book',0,'mind',1],[/\bbed\b/i,'Light housework',2.5,0,2,'bed',0,'life',0],[/clean|laundry|dish|vacuum|sweep|tidy|declutter/i,'Light housework',2.5,0,8,'bed',0,'life',0],[/routine|skincare|brush|shower|vitamin|meds|medicine|pack|meal prep|budget|\bplan\b|organi[sz]e|inbox|email/i,'Daily routine',0,0,10,'list',0,'life',.5]];
function auto(n){const e=EX.find(x=>x[0].test(n))||[0,'Light task (estimate)',2,0,5,'star',0,'life',0],m=n.match(/(\d+(?:\.\d+)?)\s*-?\s*(hours?|hrs?|h|minutes?|mins?|min|seconds?|secs?|s)?\b/i),v=m?+m[1]:0,u=m&&m[2]?m[2][0].toLowerCase():'';
let min=e[4];if(v&&u==='m')min=v;else if(v&&u==='s')min=v/60;else if(v&&u==='h')min=v*60;else if(v&&e[3])min=v*e[3]/60+1.5;
min=+min.toFixed(1);const raw=e[2]?e[2]*min:e[8]?e[8]*min:5;return{xp:Math.max(5,Math.min(150,Math.round(raw))),label:e[1],met:e[2],rate:e[8],min,icon:e[5],r:e[6],c:e[7]}}
const LCAT={mind:'Mind and strategy',comm:'Communication',money:'Money',sci:'Science and tech',hist:'History',skill:'Skills and practice'};
const LDEF=[['l1','Mental math','mind'],['l2','Chess','mind'],['l3','Military strategy','mind'],['l4','Philosophy','mind'],['l5','Persuasion','comm'],['l6','Propaganda / how people get manipulated','comm'],['l7','Debate without getting emotional','comm'],['l8','How money actually grows','money'],['l9','How banks work','money'],['l10','Neuroscience','sci'],['l11','How AI actually works','sci'],['l12','Morse code','skill'],['l13','Roman empire','hist'],['l14','Magic trick','skill'],['l15','Sign language','skill'],['l16','Martial art','skill'],['l17','Rubik’s cube','skill']];
const MUS=[[/pike/i,['shoulders','arms']],[/push[- ]?up/i,['chest','shoulders','arms']],[/\bdips?\b/i,['arms','chest']],[/pull[- ]?up|\brow\b/i,['back','arms']],[/super ?man|back extension/i,['back','glutes']],[/plank/i,['core','shoulders']],[/twist|crunch|sit[- ]?up|leg raise/i,['core']],[/bridge/i,['glutes','legs']],[/squat|lunge/i,['legs','glutes']],[/jumping jack|burpee|jump rope/i,['legs','shoulders','heart']],[/walk|stroll|jog|run|cycl|bike|stair/i,['legs','heart']],[/stretch|yoga|mobility/i,['back','legs','shoulders']]];
const muscles=n=>{const m=MUS.find(x=>x[0].test(n));return m?m[1]:['core']};
const focusOf=n=>{const m=muscles(n);return m[0]==='core'?2:m.includes('legs')?1:0};
const mk=(id,n,l,o={})=>{const a=auto(n),act=o.a||(a.c==='body'?'ex':a.c==='life'?'rt':'wk'),c=act==='wk'&&a.c==='life'?'mind':a.c;
const h={id,n,i:a.icon,x:a.xp,r:a.r,c,s:statOf(n,c),m:a.min,l:['am','pm','any'].includes(l)?l:'any',a:act};
if(act==='ex'){h.dt=o.dt||(/stretch|yoga/i.test(n)?'rest':/walk|stroll|cycl|bike|jump|burpee|jog|run/i.test(n)?'car':'str');h.fo=o.fo!=null?o.fo:focusOf(n)}
if(act==='wk')h.k=/\bcod(e|ing)\b|program|develop|debug/i.test(n)&&!/morse/i.test(n)?'code':c==='create'?'clip':'study';
return h};
const DEF=[['d6','Make your bed','am'],['d4','Drink a glass of water','am'],['d19','Brush teeth and wash face','am'],['d7','2 minutes of slow breathing','pm'],['d20','Plan tomorrow for 5 minutes','pm'],['d21','Night skincare','pm'],['d22','Tidy up for 5 minutes','any'],['d1','10 incline push-ups','any',{dt:'str',fo:0}],['d11','10 tricep dips','any',{dt:'str',fo:0}],['d12','10 supermans','any',{dt:'str',fo:0}],['d2','10 squats','any',{dt:'str',fo:1}],['d13','10 lunges','any',{dt:'str',fo:1}],['d14','10 glute bridges','any',{dt:'str',fo:1}],['d0','10 Russian twists','any',{dt:'str',fo:2}],['d15','30-second plank','any',{dt:'str',fo:2}],['d16','10 crunches','any',{dt:'str',fo:2}],['d5','10-minute walk','any',{dt:'car'}],['d17','20 jumping jacks','any',{dt:'car'}],['d3','2-minute stretch','any',{dt:'rest'}],['d18','5-minute easy stroll','any',{dt:'rest'}],['d8','Study for 30 minutes','any'],['d9','Code for 30 minutes','any'],['d10','Clip for 30 minutes','any']].map(x=>mk(x[0],x[1],x[2],x[3]||{}));
const RANKS=['Couch Potato','Sofa Scout','Snack Squire','Stretch Apprentice','Twist Rookie','Habit Knight','Iron Sloth','Momentum Mage','Discipline Warden','Shadow Athlete','Routine Legend','Mythic Grinder'],RN=['I','II','III','IV'];
const title=L=>L>48?'Mythic Grinder IV +'+(L-48):RANKS[(L-1)>>2]+' '+RN[(L-1)&3];
const need=L=>Math.round(70*Math.pow(L-1,1.75)),lvl=x=>{let L=1;while(x>=need(L+1))L++;return L};
const SYS=['bonus','weigh'],isSys=h=>SYS.includes(h)||h.startsWith('q:')||h.startsWith('sv:')||h.startsWith('md:');
let S=null,T='q',edit=false,wipeArm=false,justId=null,ses=null,t0=0,rt=0,hold=false,lastMon=null,dispXP=0,curL=null,pend=0;
const DEFRW=()=>[{id:'r1',n:'An episode of a show',c:60},{id:'r2',n:'One hour of drawing or free time',c:90},{id:'r3',n:'One hour of gaming',c:120},{id:'r4',n:'Movie night',c:300},{id:'r5',n:'A new game or purchase',c:1000}];
const mkState=()=>({v:9,habits:DEF.map(h=>({...h})),log:[],cal:[],wt:{},goal:{cal:2000,start:null,target:null},snap:{},st:{v:0,d:today()},od:false,arm:newArm(DEF),stk:0,bst:0,mm:0,need:2,fz:{n:0},fzd:[],rest:{},spent:0,rw:DEFRW(),shopLog:[],miss:[],pb:{},settled:addDays(today(),-1),cb:false,hw:{w:'',v:0},free:'',ls:'',plan:['str','car','str','rest','str','car','rest'],sv:{},fm:{},pom:{ph:'idle',end:0,left:0,run:false,cyc:0,pre:'25/5'},wp:null,t0:today(),lt:LDEF.map(x=>({id:x[0],n:x[1],c:x[2]})),lm:{},lw:{},bk:[],cb:'',hq:false,ao:true,oda:null,odx:null,sl:{d:{},g:8,t:null},md:{}});
function fix(){if((S.v||0)<3){const SM={d6:'am',d4:'am',d3:'am',d0:'day',d1:'day',d2:'day',d5:'day',d7:'pm'};S.habits=S.habits.map(h=>mk(h.id,h.n,h.l||SM[h.id]));DEF.filter(d=>['d8','d9','d10'].includes(d.id)).forEach(d=>{if(!S.habits.some(h=>h.n===d.n))S.habits.push(d)});S.v=3}
if(S.v<4){S.habits.forEach(h=>{h.s=h.s||statOf(h.n,h.c)});Object.assign(S,{arm:newArm(S.habits),stk:0,bst:0,mm:0,need:2,fz:{n:0},fzd:[],rest:{},spent:0,rw:DEFRW(),shopLog:[],miss:[],pb:{},settled:addDays(today(),-1),cb:false,hw:{w:'',v:0},free:'',ls:''});S.v=4}
if(S.v<5){S.habits=S.habits.map(h=>mk(h.id,h.n,h.l==='am'||h.l==='pm'?h.l:'any'));DEF.forEach(d=>{if(!S.habits.some(h=>h.id===d.id||h.n===d.n))S.habits.push({...d})});Object.assign(S,{plan:['str','car','str','rest','str','car','rest'],sv:{},fm:{},pom:{ph:'idle',end:0,left:0,run:false,cyc:0,pre:'25/5'},wp:null,t0:today()});S.v=5}
if(S.v<6){Object.assign(S,{lt:LDEF.map(x=>({id:x[0],n:x[1],c:x[2]})),lm:{},lw:{},bk:[],cb:'',hq:false});S.v=6}
if(S.v<7){const t=S.lt.find(x=>x.id==='l12'&&/^more code$/i.test(x.n));if(t){t.n='Morse code';t.c='skill'}S.log.forEach(l=>{if(l.n==='Study: More code')l.n='Study: Morse code'});Object.assign(S,{ao:true,oda:null,odx:null});S.v=7}
if(S.v<8){S.sl={d:{},g:8,t:null};S.v=8}
if(S.v<9){S.md={};S.v=9}}
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S){S=mkState();try{const o=JSON.parse(localStorage.getItem('hq2027'));if(o){S.log=(o.log||[]).map(l=>({d:l.d,h:l.h,n:l.n,i:auto(l.n).icon,c:auto(l.n).c,x:l.x,s:0}));S.cal=o.cal||[];S.wt=o.wt||{};S.goal=o.goal||S.goal;(o.habits||[]).filter(h=>/^h\d/.test(h.id)).forEach(h=>S.habits.push(mk(h.id,h.n)))}}catch(e){}}
fix();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const tot=()=>S.log.reduce((a,l)=>a+l.x,0),QL=()=>S.log.filter(l=>!isSys(l.h)),todayLog=()=>S.log.filter(l=>l.d===today());
function tick(){settle();const t=today();if(S.st.d!==t){const n=Math.max(1,Math.round((dt(t)-dt(S.st.d))/864e5));S.st.v=Math.max(0,S.st.v-50*n);S.st.d=t;S.od=false;save()}}
const burnt=()=>S.st.v>=100,mult=()=>burnt()?.5:S.od?2:1;
function bar(k,p,s='width'){p=Math.max(0,Math.min(100,p||0));return `<i style="transform:scale${s==='height'?'Y':'X'}(${(p/100).toFixed(4)})"></i>`}
function vbars(v,kp,lb,mx){mx=mx||Math.max(...v,1);return `<div class="vb">${v.map((x,i)=>`<div title="${x}">${bar(kp+i,x/mx*100,'height')}</div>`).join('')}</div><div class="vl">${lb.map(l=>`<span>${l}</span>`).join('')}</div>`}
function streaks(){const set=new Set(QL().map(l=>l.d));let cur=0,t=today();if(!set.has(t))t=addDays(t,-1);while(set.has(t)){cur++;t=addDays(t,-1)}
let best=0,run=0;const ds=[...set].sort();ds.forEach((d,i)=>{run=i&&addDays(ds[i-1],1)===d?run+1:1;best=Math.max(best,run)});return{cur,best,n:set.size}}
function banner(){const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),diff=Math.round((new Date(2027,0,1)-t)/864e5);
if(diff>0)return `2027 begins in <b>${diff}</b> day${diff>1?'s':''}. Build your streak now.`;const d=-diff+1;return d<=365?`2027 · Day <b>${d}</b> of 365`:'The 2027 season is complete.'}
const mix=t=>{const a=[226,200,255],b=[91,24,190];return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')'};
function bossInfo(){const g=S.goal,ws=Object.entries(S.wt).sort();if(!g.start||!ws.length)return null;const cur=ws[ws.length-1][1],rem=Math.max(0,cur-g.target),pct=Math.max(0,Math.min(100,(g.start-cur)/(g.start-g.target)*100));return{g,ws,cur,rem,pct}}

function sHTML(){
const cnt={},ic2={},cx={body:0,mind:0,create:0,life:0};QL().forEach(l=>{cnt[l.n]=(cnt[l.n]||0)+1;ic2[l.n]=l.i;const c=l.c||auto(l.n).c;cx[c]+=l.x});
const arr=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,7),mx=arr[0]?arr[0][1]:1,st=streaks(),cm=Math.max(...Object.values(cx),1);
const xs=[],lb=[];for(let i=13;i>=0;i--){const d=addDays(today(),-i);xs.push(S.log.filter(l=>l.d===d).reduce((a,l)=>a+l.x,0));lb.push(dt(d).getDate())}
const per={};QL().forEach(l=>{(per[l.d]=per[l.d]||new Set()).add(l.h)});let grid='';const crd=new Set(QL().filter(l=>l.cr).map(l=>l.d)),fzs=new Set(S.fzd);
for(let m=0;m<12;m++){const f=new Date(2027,m,1),dim=new Date(2027,m+1,0).getDate();let c='';for(let i=0;i<f.getDay();i++)c+='<b class="e"></b>';
for(let d=1;d<=dim;d++){const k=fmt(new Date(2027,m,d)),n=per[k]?per[k].size:0,tt=Math.max(S.snap[k]||todays().length,n),t=tt>1?(n-1)/(tt-1):1;
c+=`<b class="${n>=tt&&n?'full':''}${k===today()?' tdy':''}${crd.has(k)?' cr':''}${fzs.has(k)?' fz':''}" ${n?`style="background:${mix(t)}"`:''} title="${k}: ${n}/${tt}"></b>`}
grid+=`<div class="mo"><span>${f.toLocaleString('en',{month:'short'}).toUpperCase()}</span><div class="mg">${c}</div></div>`}
return `<div class="row3"><div class="st"><b>${N(QL().length)}</b><span>quests done</span></div><div class="st"><b>${N(S.bst)}</b><span>best key streak</span></div><div class="st"><b>${N(st.n)}</b><span>active days</span></div></div>
${statsCard()}
${moodStats()}
<div class="card"><h2>Most done</h2>${arr.length?arr.map((a,i)=>`<div class="hz"><span class="l">${ic(ic2[a[0]],16)}${esc(a[0])}</span><div class="bar">${bar('m'+i,a[1]/mx*100)}</div><b>${a[1]}</b></div>`).join(''):'<p class="mu">Complete a quest and your stats will appear here.</p>'}</div>
<div class="card"><h2>XP, last 14 days</h2>${vbars(xs,'x',lb)}</div>
<div class="card"><h2>2027 grid</h2><div class="gw">${grid}</div><div class="lg">1 quest<i></i>all quests</div><p class="mu" style="margin-top:6px">Gold outline: a day with a crit. Dashed blue outline: a Streak Freeze day.</p></div>
<div class="card"><h2>Recent activity</h2>${S.log.length?S.log.slice(-8).reverse().map(l=>`<div class="feed"><span>${ic(l.i,18)}${esc(l.n)}</span><span class="mu">${l.d.slice(5)} · <b style="color:var(--glow)">+${l.x}</b></span></div>`).join(''):'<p class="mu">Nothing logged yet.</p>'}</div>`}

function tHTML(){const L=lvl(tot()),nx=need(L+1)-tot(),T8=tiers(L),owned=T8.reduce((a,t)=>a+t+1,0);
return `<div class="card" style="text-align:center"><div class="pf">${sprite(L,S.od)}</div><div class="tt">${title(L)}</div><p class="mu">Level ${L} · ${owned} of 48 gear pieces</p></div>
${perksCard()}<div class="card"><h2>Equipment</h2><div class="gg">${SLN.map((n,s)=>{const t=T8[s],nl=(t+1)*8+s+2;return `<div class="gc ${t<0?'lock':''}"><span class="gi">${ic(SI[s],20)}<span class="pp">${[0,1,2,3,4,5].map(j=>`<i class="${t>=j?'f':''}"></i>`).join('')}</span></span><b>${t<0?'Empty':GN[s][t]}</b><small>${n} · ${t>=5?'Maxed':'Next at level '+nl}</small></div>`}).join('')}</div><p class="mu" style="margin-top:10px">Every level up drops one piece of gear. Gear is cosmetic: your real weight is what damages the monster.</p></div>
<div class="card"><h2>Titles</h2><p class="mu" style="margin-bottom:10px">${nx} XP to level ${L+1}. There are 48 levels in all.</p>${RANKS.map((r,k)=>{const lo=k*4+1,has=L>=lo;return `<div class="tl ${has?'':'lock'} ${L>=lo&&L<lo+4?'cur':''}"><span>${ic(has?'crown':'x',20)}</span><span style="flex:1"><b>${has?r:'???'}</b><br><span class="mu">Levels ${lo} to ${lo+3} · from ${need(lo)} XP</span></span><span class="pp">${[0,1,2,3].map(j=>`<i class="${L>=lo+j?'f':''}"></i>`).join('')}</span></div>`}).join('')}</div>
<div class="card"><h2>Backup</h2><p class="mu">Your progress is stored only in this browser. Copy the backup code somewhere safe, or paste a code here to restore it.</p><div class="f"><textarea id="bk" rows="3" aria-label="Backup code"></textarea></div><div class="f"><button class="btn ghost" onclick="exportBk()">Show backup code</button><button class="btn" onclick="importBk()">Restore</button></div><div class="err" id="bkm"></div></div>
${HOWXP}<div class="card"><button class="btn ghost" onclick="wipe()">${wipeArm?'Tap again to erase everything':'Reset all data'}</button></div>`}

function updateGold(){const e=$('#hgn');if(e)numTo(e,goldBal())}
function bonusList(){const t=today(),wk=weekId(t),td=todayLog().filter(l=>!isSys(l.h)),wl=QL().filter(l=>weekId(l.d)===wk),n=todays().length,nd=todays().filter(h=>td.some(l=>l.h===h.id)).length;
const sd={};STK.forEach(s=>sd[s]=new Set());wl.forEach(l=>sd[entStat(l)].add(l.d));
const kd=[...new Set(wl.map(l=>l.d))].filter(d=>keyCount(d)>=S.need).length;
return [{id:'tt',n:'Triple Threat',d:'Quests from 3 different stats today',cur:new Set(td.map(entStat)).size,max:3,xp:25,g:10,dm:40},
{id:'eb',n:'Early Bird',d:'Finish a Morning quest before noon',cur:td.some(l=>l.sl==='am'&&l.hr<12)?1:0,max:1,xp:15,g:5,dm:25},
{id:'pd',n:'Perfect Day',d:'Complete every quest today',cur:nd,max:Math.max(1,n),xp:'25%',g:20,dm:50,auto:1},
{id:'bb',w:1,n:'Balanced Build',d:'Earn XP in every stat on 4 days',cur:STK.filter(s=>sd[s].size>=4).length,max:5,xp:150,g:100,dm:200},
{id:'ss',w:1,n:'Seven Strong',d:'Hit 5 key days',cur:kd,max:5,xp:200,g:150,dm:250,fz:1},
{id:'br',w:1,n:'Boss Raid',d:'Clear 3 Hard quests (30+ base XP)',cur:wl.filter(l=>(l.b||0)>=30).length,max:3,xp:120,g:0,dm:300}]}
function applyBonus(){const t=today(),wk=weekId(t),got=[];
bonusList().forEach(q=>{if(q.auto)return;const h='q:'+q.id,ex=S.log.findIndex(l=>l.h===h&&(q.w?weekId(l.d)===wk:l.d===t)),ok=q.cur>=q.max;
if(ok&&ex<0){const x=Math.round(q.xp*(q.w&&lv('int')>=20?1.5:1)),dm=hitArmor(q.dm);S.log.push({d:t,h,n:q.n,i:'trophy',c:'life',x,s:0,g:q.g,dm});if(q.w)S.ls=wk;if(q.fz)S.fz.n=Math.min(maxFz(),S.fz.n+1);got.push(q)}
else if(!ok&&ex>=0){const l=S.log.splice(ex,1)[0];unhit(l.dm);if(q.fz)S.fz.n=Math.max(0,S.fz.n-1)}});return got}
function bonusCard(){const L=bonusList(),row=q=>{const ok=q.cur>=q.max;return `<div class="qd ${ok?'ok':''}"><div class="qt"><b>${q.n}</b><span class="mu">${q.d}</span></div><div class="bar">${bar('bq'+q.id,q.cur/q.max*100)}</div><small>${Math.min(q.cur,q.max)}/${q.max} · +${q.xp} XP${q.g?' · +'+q.g+' gold':''} · ${q.dm} damage${q.fz?' · +1 Freeze':''}</small></div>`};
return `<div class="card"><h2>Bonus quests</h2><div class="sl" style="margin-top:0"><span>${ic('sun',16)}Daily</span></div>${L.filter(q=>!q.w).map(row).join('')}<div class="sl"><span>${ic('flame',16)}Weekly</span><span class="mu">resets Monday</span></div>${L.filter(q=>q.w).map(row).join('')}</div>`}
function xtra(){const kc=pillarState(),n=kc.filter(x=>x.ok).length,sm=smult(),e=effStk(),nx=[3,7,14,30].find(t=>e<t),sl=statLvs(),sd=S.stk+(keyCount(today())>=S.need?1:0);
return `<div class="card"><div class="qh"><h2>Key pillars</h2><span class="mu">${n}/3 today · need ${S.need}</span></div>
<div class="pil">${kc.map(p=>`<span class="${p.ok?'ok':''}">${ic(p.i,18)}${p.n}</span>`).join('')}</div>
<div class="row3 sm"><div class="st"><b>${N(sm,{pre:'×',d:2})}</b><span>streak bonus</span></div><div class="st"><b>${N(Math.round(critCh()*100),{suf:'%'})}</b><span>crit chance</span></div><div class="st"><b>${N(S.fz.n)}</b><span>Streak Freezes</span></div></div>
<p class="mu">${nx?`Streak day ${sd}. Next bonus tier in ${nx-e} day${nx-e>1?'s':''}.`:`Streak day ${sd}. Maximum streak bonus reached.`}${S.cb?' Comeback bonus ready: your next quest deals ×1.5 damage.':''}</p>
<div class="chips" style="margin-top:8px">${STK.map(s=>`<span>${AB[s]} <b>${sl[s]}</b></span>`).join('')}</div></div>${S.hq?'':bonusCard()}`}
function statsCard(){const xp=statXP(),sl=statLvs();return `<div class="card"><h2>Character stats</h2>${STK.map(s=>{const l=sl[s],lo=25*l*l,hi=25*(l+1)*(l+1);return `<div class="hz"><span class="l">${ic(STI[s],16)}${STN[s]} ${l}</span><div class="bar">${bar('ss'+s,(xp[s]-lo)/(hi-lo)*100)}</div><b>${xp[s]}</b></div>`}).join('')}<p class="mu">Each quest adds its XP to one stat. Key pillar quests also give Discipline half their XP. Perks unlock at stat levels 5, 10 and 20 (see Profile).</p></div>`}
function perksCard(){const xp=statXP(),sl=statLvs();
return `<div class="card"><h2>Stat perks</h2>${STK.map(s=>{const l=sl[s],lo=25*l*l,hi=25*(l+1)*(l+1);return `<div class="perk"><div class="hz" style="margin:0"><span class="l">${ic(STI[s],16)}${STN[s]} ${l}</span><div class="bar">${bar('sb'+s,(xp[s]-lo)/(hi-lo)*100)}</div><b>${xp[s]}</b></div>${[5,10,20].map(n=>`<div class="${l>=n?'on':''}"><b>L${n}</b>${PERK[s][n]}</div>`).join('')}</div>`}).join('')}</div>
<div class="card"><h2>Streak rules</h2><p class="mu">Your key pillars are Code, Exercise and Clip. A streak day needs at least this many of the three:</p><div class="f">${[1,2,3].map(n=>`<button class="btn ${S.need===n?'':'ghost'}" style="flex:1" onclick="S.need=${n};save();render()">${n} of 3</button>`).join('')}</div><p class="mu" style="margin-top:8px">A missed day with no Freeze drops your streak bonus by one tier and lets the boss heal a little: 1%, then 2%, then 3% of its armor, capped at 6% per week. You never lose XP, level or gold.</p></div>`}
function mHTML(){const g=goldBal(),mf=maxFz(),c=fzCost(),rt=S.rest[today()];
return `<div class="card" style="text-align:center"><div class="mu">Gold</div><div class="big">${ic('coin',30)} ${N(g)}</div><p class="mu">You earn about 1 gold for every 5 XP. Spending gold never lowers your XP or level.</p></div>
<div class="card"><h2>Safety nets</h2>
<div class="rw"><span><b>Streak Freeze</b><small>Covers one missed day: no boss healing and no streak loss. You hold ${S.fz.n} of ${mf}.</small></span><button class="btn" ${g<c||S.fz.n>=mf?'disabled':''} onclick="buy('fz')">${c}g</button></div>
<div class="rw"><span><b>Rest Day Pass</b><small>${rt?'Active. Today is protected.':'A planned day off. Protects today only.'}</small></span><button class="btn" ${g<150||rt?'disabled':''} onclick="buy('rest')">150g</button></div></div>
<div class="card"><div class="qh"><h2>Rewards</h2><button class="c2" onclick="edit=!edit;render()">${edit?'Done':'Edit'}</button></div>
${S.rw.map(r=>`<div class="rw"><span><b>${esc(r.n)}</b></span>${edit?`<button class="x" onclick="delRw('${r.id}')" aria-label="Delete reward">${ic('x',16)}</button>`:''}<button class="btn" ${g<r.c?'disabled':''} onclick="redeem('${r.id}')">${r.c}g</button></div>`).join('')}
<div class="f"><input id="rn" placeholder="New reward" aria-label="Reward name"><input id="rc" type="number" inputmode="numeric" placeholder="Gold" style="flex:0 0 90px" aria-label="Gold cost"></div><div class="f"><button class="btn" onclick="addRw()">Add reward</button></div>
<p class="mu" style="margin-top:8px">Suggested prices: small 50 to 100, medium 250 to 400, large 800 to 1,200 gold.</p></div>
${S.shopLog.length?`<div class="card"><h2>Recent purchases</h2>${S.shopLog.slice(-5).reverse().map(s=>`<div class="feed"><span>${esc(s.n)}</span><span class="mu">${s.d.slice(5)} · −${s.c}g</span></div>`).join('')}</div>`:''}`}
function buy(k){const c=k==='fz'?fzCost():150;if(goldBal()<c)return;if(k==='fz'){if(S.fz.n>=maxFz())return;S.fz.n++}else{if(S.rest[today()])return;S.rest[today()]=1}
S.spent+=c;S.shopLog.push({d:today(),n:k==='fz'?'Streak Freeze':'Rest Day Pass',c});save();toast(k==='fz'?'Streak Freeze added':'Rest day active');render()}
function redeem(id){const r=S.rw.find(x=>x.id===id);if(!r||goldBal()<r.c)return;S.spent+=r.c;S.shopLog.push({d:today(),n:r.n,c:r.c});save();toast('Enjoy: '+r.n);render()}
function addRw(){const n=$('#rn').value.trim(),c=parseInt($('#rc').value);if(!n||!(c>0))return;S.rw.push({id:'r'+Date.now(),n,c});save();$('#rn').value='';$('#rc').value='';render()}
function delRw(id){S.rw=S.rw.filter(r=>r.id!==id);save();render()}

const EZ='cubic-bezier(0.22, 1, 0.36, 1)',RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=(v,o={})=>{const d=o.d||0,pre=o.pre||'',suf=o.suf||'';return `<span class="num" data-v="${v}" data-d="${d}" data-pre="${pre}" data-suf="${suf}">${pre}${(+v).toFixed(d)}${suf}</span>`};
function numTo(e,v){const d=+e.dataset.d||0,pre=e.dataset.pre||'',suf=e.dataset.suf||'',from=e._c!==undefined?e._c:v;cancelAnimationFrame(e._r);e._v=v;
if(RM()||from===v){e._c=v;e.textContent=pre+v.toFixed(d)+suf;return}
const t0=performance.now(),f=n=>{const k=Math.min(1,(n-t0)/380),q=k>=1?1:1-Math.pow(2,-10*k),c=from+(v-from)*q;e._c=c;e.textContent=pre+c.toFixed(d)+suf;if(k<1)e._r=requestAnimationFrame(f)};e._r=requestAnimationFrame(f)}
function animNums(){document.querySelectorAll('.num').forEach(e=>{const v=+e.dataset.v;if(isNaN(v))return;if(e._v===undefined){e._v=v;e._c=v;return}if(e._v!==v)numTo(e,v)})}
function ani(e){if(RM()||!e.animate)return;e.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220,easing:EZ})}
const keyOf=n=>n.nodeType===1?n.getAttribute('data-id'):null,FORM=/^(INPUT|TEXTAREA|SELECT)$/;
function patchAttrs(x,y){[...x.attributes].forEach(a=>{if(!y.hasAttribute(a.name))x.removeAttribute(a.name)});[...y.attributes].forEach(a=>{if(a.name==='value'&&FORM.test(x.nodeName))return;if(x.getAttribute(a.name)!==a.value)x.setAttribute(a.name,a.value)})}
function morph(a,b){const ac=[...a.childNodes],bc=[...b.childNodes],n=Math.max(ac.length,bc.length);
for(let i=0;i<n;i++){const x=ac[i],y=bc[i];
if(!y){a.removeChild(x);continue}
if(!x){a.appendChild(document.importNode(y,true));continue}
if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||keyOf(x)!==keyOf(y)){a.replaceChild(document.importNode(y,true),x);continue}
if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue}
patchAttrs(x,y);if(FORM.test(x.nodeName))continue;
if(x.classList.contains('num')&&y.classList.contains('num'))continue;
morph(x,y)}}
function updateTop(x){const L=lvl(x),a=need(L),b=need(L+1),bar=$('#hxp'),first=curL===null;numTo($('#hxn'),x-a);$('#hxd').textContent=b-a;
if(first){bar.style.transition='none';bar.style.transform='scaleX('+(x-a)/(b-a)+')';bar.offsetWidth;bar.style.transition='';$('#hl').textContent='LV '+L}
else if(L>curL){bar.style.transform='scaleX(1)';setTimeout(()=>{const l2=lvl(dispXP),a2=need(l2);bar.style.transition='none';bar.style.transform='scaleX(0)';bar.offsetWidth;bar.style.transition='';bar.style.transform='scaleX('+(dispXP-a2)/(need(l2+1)-a2)+')';$('#hl').textContent='LV '+l2;ani($('#hl'))},380)}
else{bar.style.transform='scaleX('+(x-a)/(b-a)+')';if($('#hl').textContent!=='LV '+L){$('#hl').textContent='LV '+L;ani($('#hl'))}}
curL=L}
const setDisp=x=>{dispXP=x;updateTop(x)};
function render(full){tick();document.body.classList.toggle('focus',T==='w');document.body.classList.toggle('run',T==='w'&&!!S.pom.run);hqSync();const v=$('#v'),html=({q:todayHTML,x:trainHTML,w:workHTML,l:learnHTML,b:bossHTML,v:saveHTML,m:moreHTML})[T]();
if(full||!v.firstChild)v.innerHTML=html;else{const t=document.createElement('template');t.innerHTML=html;morph(v,t.content)}
$('#hd').textContent=new Date().toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long'});updateTop(dispXP);updateGold();animNums()}
let rtm=0;const later=()=>{if(rtm)return;rtm=setTimeout(()=>{rtm=0;render()},150)};
const TABS=[['q','sun','Today'],['x','dumb','Train'],['w','code','Work'],['l','brain','Learn'],['b','shield','Boss'],['v','coin','Save'],['m','list','More']];
function buildNav(){$('#nav').innerHTML=`<div class="ni"><span class="npill" id="np"></span>${TABS.map(x=>`<button class="nb" data-t="${x[0]}" onclick="go('${x[0]}')">${ic(x[1],22)}${x[2]}</button>`).join('')}</div>`;setNav(true)}
function setNav(init){const i=TABS.findIndex(x=>x[0]===T),p=$('#np');document.querySelectorAll('.nb').forEach(b=>b.classList.toggle('on',b.dataset.t===T));
if(init)p.style.transition='none';p.style.transform='translateX('+i*100+'%)';if(init){p.offsetWidth;p.style.transition=''}}
let tabT=0;
function go(t){if(t===T)return;T=t;edit=false;wipeArm=false;if(t==='x')xd=null;setNav();const v=$('#v');clearTimeout(tabT);v.classList.add('out');
tabT=setTimeout(()=>{render(true);scrollTo(0,0);v.classList.add('pre');v.classList.remove('out');void v.offsetWidth;v.classList.remove('pre')},70)}

function ov(i,h,s){const o=document.createElement('div');o.className='ov';o.innerHTML=`<div><div class="ic">${i}</div><h3>${h}</h3><p>${s}</p><p class="mu" style="margin-top:12px">Tap to continue</p></div>`;o.onclick=()=>o.remove();document.body.appendChild(o)}
function fx(x,y,t,c){const f=document.createElement('div');f.className='fl'+(c?' '+c:'');f.textContent=t;f.style.left=(x-24)+'px';f.style.top=(y-18)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),480)}
function flyXP(x,y,xp,cat,done){const r=$('#xb').getBoundingClientRect();if(!r.width){setDisp(tot());done&&done();return}
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate){setDisp(tot());done&&done();return}
const n=Math.min(16,Math.max(5,Math.round(xp/3))),per=xp/n;let fin=0;pend+=n;
for(let i=0;i<n;i++){const o=document.createElement('div');o.className='orb o-'+cat;document.body.appendChild(o);
const ang=-Math.PI/2+(Math.random()-.5)*Math.PI*1.3,d=36+Math.random()*54,bx=x+Math.cos(ang)*d,by=y+Math.sin(ang)*d,tx=r.left+r.width*(.1+Math.random()*.8),ty=r.top+r.height/2;
const a=o.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:0,easing:'cubic-bezier(.15,.8,.3,1)'},{transform:`translate(${bx}px,${by}px) scale(1.2)`,opacity:1,offset:.3,easing:'cubic-bezier(.55,0,.85,.45)'},{transform:`translate(${tx}px,${ty}px) scale(.5)`,opacity:.9}],{duration:750+Math.random()*250,delay:i*30+Math.random()*50,easing:'linear',fill:'both'});
a.onfinish=()=>{o.remove();pend--;fin++;dispXP=Math.min(tot(),dispXP+per);updateTop(dispXP);if(fin===n){if(pend<=0)setDisp(tot());done&&done()}}}}
const lvCheck=b=>{const a=lvl(tot());if(a>b){const ds=[];for(let l=b+1;l<=a;l++){const g=gearAt(l);if(g)ds.push(g.name+' ('+g.slot+')')}
ov(`<div style="width:110px;margin-top:6px">${sprite(a,S.od)}</div>`,'Level '+a,'New title: <b>'+title(a)+'</b>'+(ds.length?'<br>Gear unlocked: <b>'+ds.join(', ')+'</b>':''))}};
function perfect(){const t=today(),L=todayLog(),ids=new Set(L.map(l=>l.h)),all=todays().length&&todays().every(h=>ids.has(h.id)),bi=S.log.findIndex(l=>l.d===t&&l.h==='bonus');
if(all&&bi<0){const s=L.filter(l=>l.h!=='weigh'&&!l.h.startsWith('q:')).reduce((a,l)=>a+l.x,0),dm=hitArmor(50);S.log.push({d:t,h:'bonus',n:'Perfect-day bonus',i:'trophy',c:'life',x:Math.round(s*.25),s:0,g:20,dm})}else if(!all&&bi>=0){const l=S.log.splice(bi,1)[0];unhit(l.dm)}}
function complete(h,x,y){const b=lvl(tot()),sl0=statLvs(),om=mult(),m=om*smult(),xp=Math.max(1,Math.round(h.x*m));
let ds=(S.od&&!burnt()?25:0)-(h.r?15:0);const nv=Math.max(0,Math.min(100,S.st.v+ds));ds=nv-S.st.v;S.st.v=nv;if(burnt())S.od=false;
const td=todayLog(),ph=phase(),hard=h.x>=30||td.some(l=>(l.b||0)>=30),guar=(S.stk+1)%7===0&&td.filter(l=>l.cr).length<3,crit=guar||Math.random()<critCh(),
pk=1+(sl0.str>=10?.2:sl0.str>=5?.1:0)+((h.c==='create'&&sl0.cft>=5)?.15:0),cm=crit?(sl0.str>=20||ph.k===2?2.5:2):1,pm=ph.k===1&&!hard?.8:1,cb=S.cb?1.5:1,dsm=disc()>=70?1.1:disc()<20?.9:1,
gp=(sl0.int>=10?1.2:sl0.int>=5?1.1:1)*(ph.k===2?1.25:1)*(h.c==='create'&&sl0.cft>=10?1.15:1),g=Math.max(1,Math.round(xp*.2*gp)),af0=S.arm.hp/S.arm.max;
S.cb=false;const dm=hitArmor(Math.round(xp*pk*cm*pm*cb*dsm)),before=tot();
S.log.push({d:today(),h:h.id,n:h.n,i:h.i,c:h.c,x:xp,s:ds,b:h.x,g,dm,cr:crit?1:0,sl:h.l||'any',hr:new Date().getHours(),st:h.s||statOf(h.n,h.c)});
S.snap[today()]=todays().length;perfect();const got=applyBonus(),lt=loot(af0),bonus=tot()-before-xp;autoOd();save();updateGold();
const sl1=statLvs();STK.forEach(s=>{if(sl1[s]>sl0[s]){const p=PERK[s][sl1[s]];setTimeout(()=>toast(STN[s]+' level '+sl1[s]+(p?' · '+p:'')),900)}});
got.forEach((q,i)=>setTimeout(()=>toast('Bonus quest: '+q.n),1600+i*1200));
if(h.a==='ex')setTimeout(()=>{const p=muscles(h.n)[0];if(p)toast(PARTS[p].n+' · '+PARTS[p].b)},500);
const el=document.querySelector('.q[data-id="'+h.id+'"]');if(el){el.classList.add('on');el.setAttribute('aria-pressed','true')}
fx(x,y,'+'+xp+' XP'+(om===2?' ×2':om<1?' ½':''));setTimeout(()=>fx(x,y+26,'−'+dm+(crit?' CRIT':''),'dmg'),140);
const major=lvl(tot())>b||lt.length>0,fin=()=>{lvCheck(b);if(lt.length)ov(ic('trophy',54),'Boss phase broken',lt.join('<br>'))};
if(major){flyXP(x,y,xp,h.c,bonus>0?null:fin);if(bonus>0)setTimeout(()=>flyXP(x,y,bonus,'life',fin),650)}
else{setTimeout(()=>setDisp(tot()),120);if(bonus>0)setTimeout(()=>fx(x,y,'Bonus +'+bonus),320)}
later()}
function tog(id,e){const h=S.habits.find(x=>x.id===id),i=S.log.findIndex(l=>l.d===today()&&l.h===id),el=e.currentTarget;
if(i>=0){const l=S.log.splice(i,1)[0];S.st.v=Math.max(0,Math.min(100,S.st.v-(l.s||0)));unhit(l.dm);perfect();applyBonus();save();updateGold();el.classList.remove('on');el.setAttribute('aria-pressed','false');setDisp(tot());later()}
else{const r=el.getBoundingClientRect();complete(h,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)}}

function setOd(){if(burnt())return;S.od=!S.od;if(S.od)S.oda=null;else if(S.oda===today())S.odx=today();save();render()}
function toggleAo(){S.ao=!S.ao;if(S.ao)S.odx=null;save();render()}
function autoOd(){const d=today();
if(S.od&&S.oda===d&&S.st.v>=75){S.od=false;S.odx=d;setTimeout(()=>toast('Overdrive cooled down to protect you from burnout'),1200);return}
if(!S.ao||S.od||burnt()||S.odx===d||['e','t'].includes(S.md[d]))return;
const T2=todays(),ids=new Set(todayLog().map(l=>l.h)),nd=T2.filter(h=>ids.has(h.id)).length;
if(nd>=4&&T2.length&&nd/T2.length>=.5){S.od=true;S.oda=d;setTimeout(()=>toast('Overdrive on: you are on a roll. 2× XP'),1200)}}
function startSes(id,e){e.stopPropagation();const h=S.habits.find(x=>x.id===id);endSes();const body=h.c==='body';
const o=document.createElement('div');o.className='ov';o.id='ses';
o.innerHTML=`<div class="sb"><div class="rg"><span></span><span></span><span></span><b id="sn">3</b></div><h3>${esc(h.n)}</h3><p class="mu" id="ss">${body?'Workout':'Focus session'} · get ready</p>${S.od&&!burnt()?`<p class="tag">${ic('bolt',14)} Overdrive · 2× XP</p>`:''}<div class="f"><button class="btn ghost" onclick="endSes()">Cancel</button><button class="btn" id="sf" disabled onclick="finSes('${id}')" style="flex:1">Finish</button></div></div>`;
document.body.appendChild(o);let c=3;const n=$('#sn');
ses=setInterval(()=>{c--;if(c>0){n.textContent=c;ani(n)}else if(c===0){n.textContent='GO';ani(n);$('#sf').disabled=false;$('#ss').textContent=body?'Move! Tap Finish when you are done.':'Stay on this one task. Tap Finish when you are done.';o.classList.add('live');t0=Date.now()}else{const s=Math.floor((Date.now()-t0)/1000);n.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}},1000)}
function endSes(){clearInterval(ses);ses=null;const o=$('#ses');if(o)o.remove()}
function finSes(id){const r=$('.sb').getBoundingClientRect(),h=S.habits.find(x=>x.id===id);endSes();if(!S.log.some(l=>l.d===today()&&l.h===id))complete(h,r.left+r.width/2,r.top+40);try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}}
function del(id){S.habits=S.habits.filter(h=>h.id!==id);save();render()}
function cyc(id){const h=S.habits.find(x=>x.id===id);h.l=NX[h.l||'any'];save();render()}
function setGoal(){const s=parseFloat($('#ws').value),t=parseFloat($('#wg').value),er=$('#err');
if(!(s>0&&t>0)){er.textContent='Enter both weights in kg.';return}
if(t>=s){er.textContent='Your goal must be lower than your starting weight. This tracker is for losing weight.';return}
S.goal.start=s;S.goal.target=t;S.wt[today()]=s;save();render()}
function strike(kg){const pl=$('#pl'),mn=$('#mon');if(!pl||!mn||RM()||!pl.animate){render();return}
const pr=pl.getBoundingClientRect(),mr=mn.getBoundingClientRect(),dx=Math.max(40,mr.left-pr.right+mr.width*.2);
pl.animate([{transform:'translateX(0)',easing:EZ},{transform:'translateX(-10px)',offset:.2,easing:EZ},{transform:`translateX(${dx}px)`,offset:.42,easing:EZ},{transform:`translateX(${dx}px)`,offset:.52,easing:EZ},{transform:'translateX(0)'}],{duration:900});
setTimeout(()=>{render();const m2=$('#mon');if(!m2)return;const mi=m2.querySelector('.mi');mi.animate([{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260,easing:EZ});
['flash','slash'].forEach(c=>{const s=document.createElement('span');s.className=c;mi.appendChild(s);setTimeout(()=>s.remove(),420)});
const r=m2.getBoundingClientRect();fx(r.left+r.width/2,r.top+10,'−'+kg.toFixed(1)+' kg','dmg')},380)}
function logW(e){const inp=$('#wn'),v=parseFloat(inp.value);if(!(v>0))return;const b=lvl(tot()),br=e.currentTarget.getBoundingClientRect(),ws=Object.entries(S.wt).sort(),prev=ws.length?ws[ws.length-1][1]:v;let gain=0;
if(!S.log.some(l=>l.d===today()&&l.h==='weigh')){S.log.push({d:today(),h:'weigh',n:'Weigh-in',i:'scale',c:'life',x:10,s:0});gain=10}
S.wt[today()]=v;save();inp.value=v.toFixed(1);const dec=v<prev;if(dec)strike(prev-v);else render();updateGold();
if(gain){fx(br.left+br.width/2,br.top,'+10 XP');if(lvl(tot())>b)flyXP(br.left+br.width/2,br.top,gain,'life',()=>lvCheck(b));else setTimeout(()=>setDisp(tot()),120)}
if(v<=S.goal.target)setTimeout(()=>ov(ic('trophy',54),S.arm.hp<=0?BN+' is defeated':'Weight HP depleted',S.arm.hp<=0?'Armor and weight are both gone.':'You reached '+S.goal.target+' kg. Finish breaking its armor with your habits.'),dec?1400:600)}

function addCal(){const k=parseInt($('#ck').value);if(!(k>0))return;S.cal.push({id:Date.now(),d:today(),n:$('#cn').value.trim()||'Food',k});save();$('#cn').value='';$('#ck').value='';render()}
function delCal(id){S.cal=S.cal.filter(c=>c.id!==id);save();render()}
function exportBk(){const t=$('#bk');t.value=JSON.stringify(S);t.focus();t.select()}
function importBk(){const m=$('#bkm');try{const o=JSON.parse($('#bk').value);if(!o||!Array.isArray(o.habits)||!Array.isArray(o.log))throw 0;S=o;fix();S.st=S.st||{v:0,d:today()};S.snap=S.snap||{};save();T='q';setNav();dispXP=tot();curL=null;render(true)}catch(e){m.textContent='That code could not be read. Paste the full backup code and try again.'}}
function wipe(){if(!wipeArm){wipeArm=true;render();return}try{localStorage.removeItem(KEY)}catch(e){}S=mkState();wipeArm=false;T='q';setNav();dispXP=0;curL=null;render(true)}
/* ===== Activity tabs: routines, train, work, save, boss, more ===== */
const DAYN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],PLT={str:'Strength',car:'Cardio',rest:'Rest'},PLI={str:'dumb',car:'bolt',rest:'moon'},FOC=['Upper body','Lower body','Core'],SLN2={am:'Morning',pm:'Night',any:'Anytime'};
const PARTS={chest:{n:'Chest',b:'Builds pushing power and upper-body strength.'},shoulders:{n:'Shoulders',b:'Improves posture and overhead strength.'},arms:{n:'Arms',b:'Builds everyday lifting and grip strength.'},core:{n:'Core',b:'Steadies your spine, balance and posture.'},back:{n:'Back',b:'Supports posture and counters desk slouch.'},glutes:{n:'Glutes',b:'Powers walking, running and stairs.'},legs:{n:'Legs',b:'Builds mobility and burns the most energy.'},heart:{n:'Heart and lungs',b:'Builds stamina and a stronger heart.'}};
const wd=d=>(dt(d).getDay()+6)%7,planOf=d=>S.plan[wd(d)];
const strIdx=d=>{let k=0;for(let i=0;i<wd(d);i++)if(S.plan[i]==='str')k++;return k};
function appl(h,d){if(h.a!=='ex')return true;const p=planOf(d);return h.dt===p&&(p!=='str'||(h.fo||0)===strIdx(d)%3)}
const todays=(d=today())=>S.habits.filter(h=>appl(h,d));
const restAuto=d=>planOf(d)==='rest'&&S.plan.filter(x=>x==='rest').length<=2;
const dayScore=d=>d<S.t0?.5:(S.rest[d]||S.fzd.includes(d))?1:Math.min(1,keyCount(d)/S.need);
const disc=()=>{let s=0;for(let i=0;i<7;i++)s+=dayScore(addDays(today(),-i));return Math.round(s/7*100)};
const dState=D=>D>=70?'Focused':D>=40?'Steady':D>=20?'Slipping':'Consumed';
const dmeter=()=>{const D=disc();return `<div class="dm"><div class="hz"><span class="l">${ic('target',16)}Discipline</span><div class="bar dsc">${bar('dsc',D)}</div><b>${N(D,{suf:'%'})}</b></div><p class="mu">${dState(D)}. ${D>=70?'Your focus gives +10% boss damage.':D>=40?'Keep showing up to push the shadow back.':D>=20?'The shadow is feeding on your missed days.':'The shadow is consuming you. Boss damage is −10% until you recover.'}</p></div>`};
const SEG=(items,cur,fn)=>`<div class="sg" style="--n:${items.length}"><span class="sgp" style="transform:translateX(${Math.max(0,items.findIndex(x=>x[0]===cur))*100}%)"></span>${items.map(x=>`<button class="sgb ${x[0]===cur?'on':''}" onclick="${fn}('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
let rtT=null,bt='b',mt='s',xd=null,showStats=false;
const rtDef=()=>{const h=new Date().getHours();return h<12?'am':h>=18?'pm':'any'},swapIn=()=>{const e=document.querySelector('.swap');if(e)ani(e)};
function setRt(k){rtT=k;edit=false;const s=$('#rts');if(s)s.value=k;render();swapIn()}
function setBt(k){bt=k;render();swapIn()}
function setMt(k){mt=k;edit=false;render();swapIn()}
function selDay(i){xd=i;render();swapIn();const t=$('#xt'),f=$('#xf');if(t)t.value=S.plan[i];if(f)f.value=S.plan[i]==='str'?strIdx(dOf(i))%3:0}
function libCard(){const g=[['str',0],['str',1],['str',2],['car',0],['rest',0]];return `<div class="card"><h2>All exercises</h2>${g.map(([t,f])=>{const hs=S.habits.filter(h=>h.a==='ex'&&h.dt===t&&(t!=='str'||(h.fo||0)===f));return `<div class="sl"><span>${PLT[t]}${t==='str'?' · '+FOC[f]:''}</span><span class="mu">${hs.length}</span></div>${hs.map(h=>`<div class="rw"><span><b>${esc(h.n)}</b><small>${h.x} XP</small></span><button class="x" onclick="del('${h.id}')" aria-label="Delete">${ic('x',16)}</button></div>`).join('')||'<p class="mu">None yet.</p>'}`}).join('')}</div>`}
function cycPlan(i){const o=['str','car','rest'];S.plan[i]=o[(o.indexOf(S.plan[i])+1)%3];save();render()}
function toggleStats(){showStats=!showStats;render()}
const doneToday=h=>S.log.some(l=>l.d===today()&&l.h===h.id);
function rowHTML(h,on,en,o={}){const m=mult()*smult(),base=o.sub||STN[h.s]+(h.r?' · Recovery':''),sub=on?'Completed · +'+en.x+' XP':base+' · '+(m!==1?Math.max(1,Math.round(h.x*m))+' XP ('+h.x+' × '+(+m.toFixed(2))+')':h.x+' XP');
const act=o.ro?'aria-disabled="true"':`onclick="tog('${h.id}',event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();tog('${h.id}',event)}"`;
return `<div class="q c-${h.c} ${on?'on':''}${o.ro?' ro':''}" data-id="${h.id}" role="button" tabindex="${o.ro?-1:0}" aria-pressed="${on}" ${act}><span class="ico"><b class="i0">${ic(h.i)}</b><b class="i1">${ic(h.i)}</b></span><span class="qm"><b>${esc(h.n)}</b><small>${sub}</small></span>${h.a==='ex'&&!edit&&!o.ro?`<button class="go" onclick="startSes('${h.id}',event)" aria-label="Start workout"${on?' tabindex="-1" aria-hidden="true"':''}>${ic('play',16)}</button>`:''}${edit?`${o.slot?`<button class="c2" onclick="event.stopPropagation();cyc('${h.id}')">${o.slot}</button>`:''}<button class="x" onclick="event.stopPropagation();del('${h.id}')" aria-label="Delete">${ic('x',16)}</button>`:`<span class="ck">${ic('check',16)}</span>`}</div>`}

/* ---- Today (routines) ---- */
function prev(id='#hn',pid='#hp'){const n=$(id).value.trim(),p=$(pid);if(!n){p.textContent='XP is set automatically from the activity type.';return}const a=auto(n);
p.textContent=CN[a.c]+' · '+(a.met?a.label+': '+a.met+' MET × '+a.min+' min':a.rate?a.label+': '+a.rate+' XP per minute × '+a.min+' min':a.label+': flat rate')+' = '+a.xp+' XP'}
function addHab(kind){const id=kind==='ex'?'#xn':kind==='wk'?'#pn':'#hn',inp=$(id),n=inp.value.trim();if(!n)return;const o={a:kind};
if(kind==='ex'){o.dt=$('#xt').value;o.fo=+$('#xf').value}
const h=mk('h'+Date.now(),n,kind==='rt'?($('#rts')||{}).value:'any',o);S.habits.push(h);save();inp.value='';
if(kind==='rt'){rtT=h.l;toast('Added to '+SLN2[h.l])}
else if(kind==='ex'){const sel=xd==null?wd(today()):xd,fits=appl(h,dOf(sel)),i=[0,1,2,3,4,5,6].findIndex(k=>appl(h,dOf(k))),where=PLT[h.dt]+' days'+(h.dt==='str'?' · '+FOC[h.fo]:'');
if(i<0)toast('Saved to '+where+', but no day in your plan matches yet.');else{if(!fits)xd=i;toast('Added to '+where+(fits?'':'. Showing '+DAYN[i]))}}
render();swapIn()}

/* ---- Train ---- */
const wkStart=()=>weekId(today()),dOf=i=>addDays(wkStart(),i);
function dayDone(d){const L=S.habits.filter(h=>h.a==='ex'&&appl(h,d));if(!L.length)return false;const ids=new Set(S.log.filter(l=>l.d===d).map(l=>l.h));return L.every(h=>ids.has(h.id))}
const wkInt=[0,.4,.65,.9];
/* ---- Work (focus mode and pomodoro) ---- */
const PRE={'25/5':[25,5,15],'30/5':[30,5,15],'50/10':[50,10,20]};let wl=null;
const pf=()=>PRE[S.pom.pre]||PRE['25/5'],mmss=ms=>{const s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const pomLen=ph=>(ph==='focus'?pf()[0]:ph==='short'?pf()[1]:pf()[2])*60000,pomLeft=()=>S.pom.run?Math.max(0,S.pom.end-Date.now()):S.pom.left;
const curProj=()=>S.habits.find(h=>h.id===S.wp&&h.a==='wk')||S.habits.find(h=>h.a==='wk');
async function lock(on){try{if(on&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen');else if(wl){await wl.release();wl=null}}catch(e){}}
function beep(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(A.destination);o.start();setTimeout(()=>{o.stop();A.close()},220)}catch(e){}}
function alert2(t){toast(t);try{navigator.vibrate&&navigator.vibrate([120,80,120])}catch(e){}beep()}
function selProj(id){S.wp=id;save();render()}
function pomStart(){const p=S.pom;if(!curProj()){toast('Add a project first');return}if(p.run)return;if(p.ph==='idle'){p.ph='focus';p.left=pomLen('focus')}p.end=Date.now()+p.left;p.run=true;save();lock(true);render()}
function pomPause(){const p=S.pom;if(!p.run)return;p.left=Math.max(0,p.end-Date.now());p.run=false;save();lock(false);render()}
function pomReset(){const p=S.pom;p.ph='idle';p.run=false;p.left=0;save();lock(false);render()}
function pomPre(k){if(S.pom.ph!=='idle')return;S.pom.pre=k;save();render()}
function pomDone(){const p=S.pom;if(p.ph==='focus'){const h=curProj(),mins=pf()[0],d=today();if(h){S.fm[d]=S.fm[d]||{};S.fm[d][h.id]=(S.fm[d][h.id]||0)+mins}
p.cyc++;const lg=p.cyc%4===0;p.ph=lg?'long':'short';p.left=pomLen(p.ph);p.end=Date.now()+p.left;p.run=true;save();alert2('Focus complete. '+(lg?'Long':'Short')+' break.');
if(h&&!doneToday(h)&&(S.fm[d][h.id]||0)>=Math.max(1,h.m||25)){const r=($('#pomt')||document.body).getBoundingClientRect();complete(h,r.left+r.width/2,r.top)}render()}
else{p.ph='idle';p.run=false;p.left=0;save();lock(false);alert2('Break over. Ready for the next focus session.');render()}}
function pomTick(){const p=S.pom;if(!p.run)return;if(Date.now()>=p.end){pomDone();return}const e=$('#pomt');if(e){const l=p.end-Date.now();e.textContent=mmss(l);const f=$('#pomb');if(f)f.style.transform='scaleX('+(1-l/pomLen(p.ph))+')'}}
function pomRestore(){const p=S.pom;if(p.run&&Date.now()>p.end+120000){p.ph='idle';p.run=false;p.left=0;save()}}
function workHTML(){const hs=S.habits.filter(h=>h.a==='wk'),p=curProj(),q=S.pom,idle=q.ph==='idle',L=idle?pomLen('focus'):pomLeft(),len=pomLen(idle?'focus':q.ph),fm=S.fm[today()]||{},mins=p?fm[p.id]||0:0,goal=p?Math.max(1,p.m||25):1,dn=p?doneToday(p):false,all=Object.values(fm).reduce((a,b)=>a+b,0);
const L2=lvl(tot()),b=need(L2+1),st=pillarState();
return `<div class="card pomc"><div class="chips pj">${hs.map(h=>`<button class="pjb ${p&&h.id===p.id?'on':''}" ${q.run||!idle?'disabled':''} onclick="selProj('${h.id}')">${ic(h.i,16)}${esc(h.n.replace(/ for .*$/i,''))}</button>`).join('')}</div>
<div class="mu">${idle?'Ready to focus':q.ph==='focus'?'Focus':q.ph==='short'?'Short break':'Long break'} · session ${(q.cyc%4)+(q.ph==='focus'||idle?1:0)} of 4</div>
<div class="pomt" id="pomt">${mmss(L)}</div><div class="bar"><i id="pomb" style="transform:scaleX(${idle?0:Math.max(0,Math.min(1,1-L/len))})"></i></div>
<div class="f" style="justify-content:center">${q.run?`<button class="btn" onclick="pomPause()">Pause</button>`:`<button class="btn" onclick="pomStart()">${idle?'Start focus':'Resume'}</button>`}<button class="btn ghost" onclick="pomReset()">${idle?'Reset':'Stop'}</button></div>
<div class="chips" style="justify-content:center;margin-top:10px">${Object.keys(PRE).map(k=>`<button class="pjb ${S.pom.pre===k?'on':''}" ${idle?'':'disabled'} onclick="pomPre('${k}')">${k}</button>`).join('')}</div></div>
${p?`<div class="card"><div class="hz"><span class="l">${ic(p.i,16)}${esc(p.n.replace(/ for .*$/i,''))}</span><div class="bar">${bar('wp',mins/goal*100)}</div><b>${N(mins)}/${goal}m</b></div><p class="mu">${dn?'Daily goal done. Nice work.':'Reach the goal to complete this project for the day.'}</p><div class="f"><button class="btn ghost" onclick="tog('${p.id}',event)">${dn?'Undo done':'Mark done'}</button></div></div>`:'<div class="card"><p class="mu">Add a project to start.</p></div>'}
<div class="f" style="justify-content:center;margin-bottom:12px"><button class="btn ghost" onclick="toggleStats()">${showStats?'Hide stats':'Show stats'}</button><button class="btn ghost" onclick="edit=!edit;render()">${edit?'Done':'Edit projects'}</button></div>
${edit?`<div class="card"><h2>Projects</h2>${hs.map(h=>`<div class="rw"><span><b>${esc(h.n)}</b></span><button class="x" onclick="del('${h.id}')" aria-label="Delete">${ic('x',16)}</button></div>`).join('')}<div class="f"><input id="pn" placeholder="New project, e.g. Edit clips for 1 hour" oninput="prev('#pn','#pp')" aria-label="Project name"></div><div class="f"><button class="btn" onclick="addHab('wk')">Add project</button></div><p class="mu" id="pp" style="margin-top:8px">The goal comes from the minutes in the name.</p></div>`:''}
${showStats?`<div class="card"><div class="qh"><h2>Stats</h2><span class="mu">${title(L2)}</span></div><div class="mu">Level ${L2} · ${b-tot()} XP to level ${L2+1}</div>${dmeter()}<div class="pil">${st.map(x=>`<span class="${x.ok?'ok':''}">${ic(x.i,18)}${x.n}</span>`).join('')}</div><div class="row3 sm"><div class="st"><b>${N(S.stk+(keyCount(today())>=S.need?1:0))}</b><span>key streak</span></div><div class="st"><b>${N(all)}m</b><span>focused today</span></div><div class="st"><b>${N(todayLog().filter(l=>!isSys(l.h)).reduce((a,l)=>a+l.x,0),{pre:'+'})}</b><span>XP today</span></div></div></div>`:''}`}

/* ---- Save (365-peso challenge) ---- */
const SV_TOTAL=66795,svDay=d=>Math.round((dt(d)-dt('2027-01-01'))/864e5)+1,peso=n=>'₱'+Math.round(n).toLocaleString('en-PH');
/* ---- Boss ---- */
const BT=[['b','Battle'],['w','Weight'],['c','Calories']];
function monster(rem,wp,ap,dead,hu){const sc=dead?.42:+(1-.5*wp/100).toFixed(3),tx=+(.35+.65*(hu||0)).toFixed(3),tn=d=>`<path d="${d}" stroke="#4c1d95" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#05020a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
return `<div class="mon${dead?' dead':''}" id="mon" style="transform:scale(${sc})"><div class="mi"><svg class="msv" viewBox="-24 0 184 130" role="img" aria-label="A shadow of darkness with ${rem} kg of weight health"><g class="tnd" style="transform:scaleX(${tx})">${tn('M36 70C12 58 2 82-18 70')}${tn('M34 86C14 92 4 102-16 96')}${tn('M34 54C14 46 4 54-14 40')}</g><ellipse cx="80" cy="64" rx="64" ry="54" fill="#1a0b2e" opacity=".55"/><path d="M80 12C110 12 132 36 130 66C129 84 138 96 132 112L124 104L118 120L108 106L100 122L90 106L80 124L70 106L60 122L52 106L42 120L36 104L28 112C22 96 31 84 30 66C28 36 50 12 80 12Z" fill="#05020a" stroke="#4c1d95" stroke-width="1.5"/><g class="ey"><path d="M50 54Q61 44 74 54Q62 62 50 54Z" fill="#f5d0fe"/><path d="M86 54Q99 44 110 54Q98 62 86 54Z" fill="#f5d0fe"/><rect x="60" y="48" width="3" height="11" rx="1.5" fill="#05020a"/><rect x="97" y="48" width="3" height="11" rx="1.5" fill="#05020a"/></g><path d="M52 82L62 92L70 84L80 94L90 84L98 92L108 82" fill="none" stroke="#f5d0fe" stroke-width="2.5" stroke-linejoin="round"/><g fill="none" stroke="#c084fc" stroke-width="2.5" stroke-linejoin="round"><path class="crk${ap>=25?' on':''}" d="M80 12L76 30L84 42L78 58"/><path class="crk${ap>=50?' on':''}" d="M130 66L114 64L110 78"/><path class="crk${ap>=75?' on':''}" d="M30 66L46 70L48 84"/></g><text x="80" y="108" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="14" fill="#a78bfa">${rem} kg</text></svg></div></div>`}
function arenaHTML(sm){const bi=bossInfo(),L=lvl(tot()),A=S.arm,wp=bi?bi.pct:0,dead=A.hp<=0&&(!bi||bi.pct>=100),rem=bi?bi.rem.toFixed(1):'?',ap=Math.round((1-A.hp/A.max)*100);return `<div class="arena${sm?' sm':''}"><div class="pl" id="pl">${sprite(L,S.od)}</div>${monster(rem,wp,ap,dead,(100-disc())/100)}</div>`}
function bossHTML(){return SEG(BT,bt,'setBt')+`<div class="swap">${({b:battleHTML,w:weightHTML,c:calHTML})[bt]()}</div>`}
function battleHTML(){const A=S.arm,af=A.hp/A.max,ph=phase(),hits=S.log.filter(l=>l.dm>0).slice(-4).reverse(),open=S.ls===weekId(today());
return `<div class="card boss"><div class="bh">${ic('target',20)}<b class="hf">BOSS</b></div>${arenaHTML(0)}${dmeter()}
<div class="ph"><b>${ic(ph.i,16)}Phase ${ph.k+1}: ${ph.n}</b><span class="mu">${ph.t}${ph.k===3?(open?' It is open this week.':' It is sealed until you clear one.'):''}</span></div>
<div class="hz"><span class="l">${ic('shield',16)}Sloth armor</span><div class="bar arm">${bar('arm',af*100)}<s style="left:25%"></s><s style="left:50%"></s><s style="left:75%"></s></div><b>${N(Math.round(af*100),{suf:'%'})}</b></div>
<p class="mu">${Math.round(A.hp).toLocaleString()} of ${A.max.toLocaleString()} armor left. Habits deal damage. The shadow grows when your discipline drops, and missed key days let it heal a little, but never back past a phase you have already broken.</p>
${hits.length?`<div class="sl"><span>${ic('bolt',16)}Latest hits</span></div>${hits.map(l=>`<div class="feed"><span>${ic(l.i,16)}${esc(l.n)}${l.cr?' · CRIT':''}</span><span style="color:var(--bad)">−${l.dm}</span></div>`).join('')}`:''}
${S.miss.length?`<div class="sl"><span>${ic('shield',16)}Missed key days</span></div>${S.miss.slice(-3).reverse().map(m=>`<div class="feed"><span>${m.d.slice(5)}</span><span class="mu">${m.h?'boss healed '+m.h:'no healing'}</span></div>`).join('')}`:''}</div>`}
function maAt(ws,i){const d=ws[i][0],lo=addDays(d,-6),a=ws.filter(w=>w[0]>=lo&&w[0]<=d);return a.reduce((s,w)=>s+w[1],0)/a.length}
function wChart(ws){ws=ws.slice(-30);const W=300,H=130,P=28,v=ws.map(w=>w[1]),t=S.goal.target,mn=Math.min(...v,t)-.5,mx=Math.max(...v)+.5,X=i=>ws.length<2?W/2:P+i*(W-P-8)/(ws.length-1),Y=x=>H-18-(x-mn)/(mx-mn)*(H-30),ma=ws.map((w,i)=>maAt(ws,i));
return `<svg viewBox="0 0 ${W} ${H}" class="wc" role="img" aria-label="Weight chart"><line x1="${P}" x2="${W}" y1="${Y(t)}" y2="${Y(t)}" stroke="#a855f7" stroke-dasharray="4 4" opacity=".6"/><text x="${P+2}" y="${Y(t)-4}" fill="#c084fc" font-size="9">goal ${t}</text><text x="0" y="${Y(mx)+8}" fill="#9a86b8" font-size="9">${mx.toFixed(1)}</text><text x="0" y="${Y(mn)}" fill="#9a86b8" font-size="9">${mn.toFixed(1)}</text>${ws.length>1?`<polyline fill="none" stroke="#a855f7" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${ma.map((m,i)=>X(i)+','+Y(m)).join(' ')}"/>`:''}${ws.map((w,i)=>`<circle cx="${X(i)}" cy="${Y(w[1])}" r="3" fill="#c084fc" opacity=".85"><title>${w[0]}: ${w[1]} kg</title></circle>`).join('')}<text x="${P}" y="${H-3}" fill="#9a86b8" font-size="9">${ws[0][0].slice(5)}</text><text x="${W-8}" y="${H-3}" text-anchor="end" fill="#9a86b8" font-size="9">${ws[ws.length-1][0].slice(5)}</text></svg><p class="mu">Dots are weigh-ins. The line is your 7-day average.</p>`}
function stepW(d){const i=$('#wn'),bi=bossInfo(),v=(parseFloat(i.value)||(bi?bi.cur:60))+d;i.value=v.toFixed(1)}
function delW(d){delete S.wt[d];save();render()}
function weightHTML(){const bi=bossInfo(),g=S.goal;
if(!bi)return `<div class="card"><h2>Weight</h2>${arenaHTML(1)}<p class="mu">The weight is part of the boss. Set your starting weight and target, and every real weigh-in damages its HP.</p><div class="f"><input id="ws" type="number" step="0.1" inputmode="decimal" placeholder="Start (kg)" aria-label="Start weight in kg"><input id="wg" type="number" step="0.1" inputmode="decimal" placeholder="Goal (kg)" aria-label="Goal weight in kg"></div><div class="err" id="err"></div><div class="f"><button class="btn" onclick="setGoal()">Start the fight</button></div></div>`;
const{ws,cur,rem,pct}=bi,d0=Math.max(1,Math.round((dt(today())-dt(ws[0][0]))/864e5)),avg=d0>=7?(g.start-cur)/(d0/7):null,ago=ws.filter(w=>w[0]<=addDays(today(),-7)),w7=ago.length?ago[ago.length-1][1]:g.start,ch=cur-w7,wk=Math.max(1,(new Date(2027,11,31)-new Date())/6048e5),pace=rem/wk,eta=avg>0&&rem>0?new Date(Date.now()+rem/avg*6048e5).toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'}):null;
const msg=pct>=100&&S.arm.hp<=0?'The boss is defeated. You did it.':pct>=100?'The weight is gone. Finish breaking the armor with your habits.':pct>=75?'Final stretch. Don’t ease off now.':pct>=50?'Past halfway. The shadow is shrinking.':pct>=25?'A quarter down. Your streak is doing the work.':pct>0?'Warming up. Every weigh-in is damage.':'Day one. Log a weigh-in and land the first hit.';
return `<div class="card"><h2>Weight</h2>${arenaHTML(1)}<div class="big">${N(rem,{d:1})} kg HP left</div><div class="bar hp">${bar('hp',100-pct)}</div>
<div class="ms">${[25,50,75,100].map(p=>`<span class="${pct>=p?'got':''}">${ic(pct>=p?'check':'flame',14)}${p}%</span>`).join('')}</div><p class="msg">${msg}</p>
<div class="row3 sm"><div class="st"><b>${N(g.start-cur,{d:1})}</b><span>kg lost</span></div><div class="st"><b>${N(ch,{d:1,pre:ch>0?'+':''})}</b><span>last 7 days</span></div><div class="st"><b>${avg==null?'–':N(avg,{d:2})}</b><span>kg per week</span></div></div>
${wChart(ws)}
<div class="f"><button class="btn ghost" onclick="stepW(-.1)" aria-label="Minus 0.1">−0.1</button><input id="wn" type="number" step="0.1" inputmode="decimal" value="${cur}" aria-label="Today’s weight in kg"><button class="btn ghost" onclick="stepW(.1)" aria-label="Plus 0.1">+0.1</button></div>
<div class="f"><button class="btn" style="flex:1" onclick="logW(event)">Strike</button></div>
<p class="mu" style="margin-top:6px">Your first weigh-in each day earns +10 XP. Only real weigh-ins reduce weight HP.</p>
<p class="mu">${g.start} kg start · ${cur} kg now · ${g.target} kg target.${rem>0?` Pace needed to finish by Dec 31, 2027: ${pace.toFixed(2)} kg per week${pace>1?'. That is above the roughly 0.5 to 1 kg per week usually advised, so consider a softer target.':'.'}`:''}${eta?` At your average pace you would reach it around ${eta}.`:rem>0?' Log for a week to see an estimate.':''}</p></div>
<div class="card"><h2>Recent weigh-ins</h2>${ws.slice(-6).reverse().map(w=>`<div class="feed"><span>${w[0].slice(5)}</span><span>${w[1]} kg <button class="x" style="display:inline-grid" onclick="delW('${w[0]}')" aria-label="Delete weigh-in">${ic('x',14)}</button></span></div>`).join('')}<div class="f"><button class="btn ghost" onclick="S.goal.start=null;save();render()">Change goal</button></div></div>`}
function calHTML(){const g=S.goal,items=S.cal.filter(c=>c.d===today()),t=items.reduce((a,c)=>a+c.k,0),goal=g.cal||2000,over=t>goal,ds=[],lb=[];
for(let i=6;i>=0;i--){const d=addDays(today(),-i);ds.push(S.cal.filter(c=>c.d===d).reduce((a,c)=>a+c.k,0));lb.push('SMTWTFS'[dt(d).getDay()])}
return `<div class="card"><h2>Calories today</h2><div class="big" style="color:${over?'var(--bad)':'var(--glow)'}">${N(t)} <span style="font-size:1rem">/ ${goal} kcal</span></div>
<div class="bar ${over?'over':''}">${bar('cal',t/goal*100)}</div><p class="mu">${over?`${t-goal} kcal over your goal`:`${goal-t} kcal left`}</p>
${items.map(c=>`<div class="feed"><span>${esc(c.n)}</span><span>${c.k} kcal <button class="x" style="display:inline-grid" onclick="delCal(${c.id})" aria-label="Delete">${ic('x',14)}</button></span></div>`).join('')}
<div class="f"><input id="cn" placeholder="Food (optional)" aria-label="Food name"><input id="ck" style="flex:0 0 90px" type="number" inputmode="numeric" placeholder="kcal" aria-label="Calories"></div>
<div class="f"><button class="btn" onclick="addCal()">Add food</button><input type="number" inputmode="numeric" value="${goal}" onchange="S.goal.cal=+this.value||2000;save();render()" aria-label="Daily calorie goal" style="flex:0 0 100px"></div>
<h2 style="margin-top:16px">Last 7 days</h2>${vbars(ds,'c',lb,Math.max(goal*1.3,...ds))}</div>`}

/* ---- More ---- */
const MT=[['s','Stats'],['z','Sleep'],['m','Shop'],['t','Profile']];
function moreHTML(){return SEG(MT,mt,'setMt')+`<div class="swap">${({s:sHTML,z:sleepHTML,m:mHTML,t:tHTML})[mt]()}</div>`}
const HOWXP=`<div class="card how"><h2>How XP works</h2><p class="mu">Physical activities use research-based intensity values from the Compendium of Physical Activities: XP = MET × minutes. Reps count about 3 seconds each, plus 1.5 minutes for setup and rest.</p><p class="mu">The Compendium has no values for mental work, so studying, programming and creating earn 1 XP per focused minute (reading and writing earn 0.7). That rate is a game-balance choice, not a research figure. Hydration and routines earn small flat amounts.</p></div>`;

/* ===== v8: aligned body map, savings calendar, Learn, hide quests ===== */
const mirD=d=>d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,x,y)=>(100-x)+' '+y);
const B_TORSO='M31 36Q50 31 69 36L65 70Q64 86 62 100Q50 105 38 100Q36 86 35 70Z',B_ARM='M31 36Q22 37 20 46L16 72L14 102L22 104L25 74L30 52Z',B_LEG='M38 100L49.5 100Q49 130 47.5 152L46 190L40 190L38.5 152Q37 130 38 100Z';
const SILP=[B_TORSO,B_ARM,mirD(B_ARM),B_LEG,mirD(B_LEG)],bp=d=>`<path d="${d}"`;
const FR={shoulders:['<ellipse cx="26" cy="42" rx="9" ry="10"','<ellipse cx="74" cy="42" rx="9" ry="10"'],chest:[bp('M33 38Q50 35 67 38Q68 57 50 62Q32 57 33 38Z')],arms:[bp(B_ARM),bp(mirD(B_ARM))],core:[bp('M36 62Q50 66 64 62L63 100Q50 104 37 100Z')],legs:[bp(B_LEG),bp(mirD(B_LEG))]};
const BK={shoulders:FR.shoulders,back:[bp('M33 38Q50 34 67 38L64 84Q50 88 36 84Z')],arms:FR.arms,core:[bp('M36 84Q50 88 64 84L63 100Q50 104 37 100Z')],glutes:['<ellipse cx="43" cy="107" rx="9" ry="9"','<ellipse cx="57" cy="107" rx="9" ry="9"'],legs:FR.legs};
function bodySVG(R,wk,tdp,lab,id){const sil=SILP.map(d=>bp(d)+'/>').join('');
return `<div class="bm"><svg viewBox="0 0 100 194" role="img" aria-label="${lab} view, worked muscles highlighted"><defs><clipPath id="${id}">${sil}</clipPath></defs><g fill="#05020a" stroke="#4c1d95" stroke-width="1"><circle cx="50" cy="14" r="10.5"/><rect x="45" y="24" width="10" height="10" rx="3"/>${sil}</g><g clip-path="url(#${id})">${Object.keys(R).map(p=>R[p].map(sh=>`${sh} class="mw" style="opacity:${wkInt[Math.min(3,wk[p]||0)]}"/>${sh} class="mt" style="opacity:${tdp[p]?1:0}"/>`).join('')).join('')}</g></svg><small class="mu">${lab}</small></div>`}

/* ---- hide quests (HUD toggle) ---- */
const qsum=(hs,ids)=>`<div class="seg">${hs.map(h=>`<i class="${ids.has(h.id)?'f':''}"></i>`).join('')}</div><p class="mu">Quest log hidden. Tap the eye button to show it.</p>`;
function toggleHq(){S.hq=!S.hq;save();render();document.querySelectorAll('.swap,.qx').forEach(ani)}
function hqSync(){const b=$('#hqb');if(!b)return;b.classList.toggle('off',!!S.hq);b.setAttribute('aria-pressed',String(!!S.hq));b.setAttribute('aria-label',S.hq?'Show quests':'Hide quests');document.body.dataset.t=T}

/* ---- Today (routines) ---- */
function todayHTML(){const xp=tot(),L=lvl(xp),b=need(L+1),td=todayLog().filter(l=>!isSys(l.h)),done=new Set(td.map(l=>l.h)),T2=todays(),n=T2.length,nd=T2.filter(h=>done.has(h.id)).length,bi=bossInfo(),ng=gearAt(L+1),cur=rtT||(rtT=rtDef()),rt=S.habits.filter(h=>h.a==='rt'),cnt=k=>{const hs=rt.filter(h=>h.l===k);return hs.filter(h=>done.has(h.id)).length+'/'+hs.length},sv=S.st.v,state=burnt()?'Burnout':sv>=50?'Stressed':'Calm',list=rt.filter(h=>h.l===cur);
return `${yearCard()}
<div class="card hero"><div class="spw">${sprite(L,S.od)}</div><div class="hm"><div class="mu lvt">LEVEL ${L}</div><div class="tt">${title(L)}</div><div class="mu">${xp} XP total · ${b-xp} to level ${L+1}</div><div class="mu">Next drop: ${ng?ng.slot:'a new title'}</div></div>
<div class="dmw">${dmeter()}</div>
<div class="mini" onclick="go('b')"><span>${ic('shield',14)}Sloth armor</span><div class="bar hp">${bar('marm',S.arm.hp/S.arm.max*100)}</div><b>${N(Math.round(S.arm.hp/S.arm.max*100),{suf:'%'})}</b></div>${bi?`<div class="mini" onclick="go('b')"><span>${ic('target',14)}Weight</span><div class="bar hp">${bar('mhp',100-bi.pct)}</div><b>${bi.rem.toFixed(1)} kg</b></div>`:''}</div>
<div class="row3"><div class="st"><b>${ic('flame',18)}${N(S.stk+(keyCount(today())>=S.need?1:0))}</b><span>key streak</span></div><div class="st"><b>${N(nd)}/${N(n)}</b><span>done today</span></div><div class="st"><b>${N(td.reduce((a,l)=>a+l.x,0),{pre:'+'})}</b><span>XP today</span></div></div>
${moodCard()}
${sleepMini()}
<div class="card"><div class="qh"><h2>Routines</h2><span class="mu">${S.hq?nd+' of '+n+' done today':'Training and work have their own tabs'}</span></div>
${S.hq?'':SEG([['am','Morning '+cnt('am')],['pm','Night '+cnt('pm')],['any','Anytime '+cnt('any')]],cur,'setRt')}
<div class="swap">${S.hq?qsum(T2,done):list.length?list.map(h=>rowHTML(h,done.has(h.id),td.find(l=>l.h===h.id),{slot:SLN2[h.l]})).join(''):'<p class="mu">No routines here yet. Add one below.</p>'}</div>
${S.hq?'':`<div class="qx"><div class="f"><input id="hn" placeholder="New routine, e.g. Read for 10 minutes" oninput="prev('#hn','#hp')" aria-label="Routine name"></div>
<div class="f"><select id="rts" aria-label="When"><option value="am"${cur==='am'?' selected':''}>Morning</option><option value="pm"${cur==='pm'?' selected':''}>Night</option><option value="any"${cur==='any'?' selected':''}>Anytime</option></select><button class="btn" onclick="addHab('rt')">Add routine</button></div>
<p class="mu" id="hp" style="margin-top:8px">XP is set automatically from the activity type.</p>
<div class="f"><button class="btn ghost" onclick="edit=!edit;render()">${edit?'Done editing':'Edit routines'}</button></div></div>`}</div>
<div class="card od ${S.od?'on':''}"><div class="odh"><span class="odi">${ic('bolt')}</span><div style="flex:1"><b>Overdrive</b><div class="mu">${burnt()?'Locked until your stress drops. XP is halved while you are burned out.':S.od&&S.oda===today()?'On automatically because you are on a roll. Earn 2× XP; each quest adds 25 stress.':'Earn 2× XP, but each quest adds 25 stress. Recovery quests remove 15.'}</div></div><button class="sw" onclick="setOd()" ${burnt()?'disabled':''} aria-pressed="${S.od}" aria-label="Toggle Overdrive"><i></i></button></div>
<div class="hz"><span class="l">Stress · ${state}</span><div class="bar st ${burnt()?'over':''}">${bar('str',sv)}</div><b>${N(sv)}</b></div><div class="f" style="align-items:center"><span class="mu" style="flex:1">Auto Overdrive turns on when you finish half of today’s quests (at least 4).</span><button class="c2" onclick="toggleAo()" aria-pressed="${S.ao}">${S.ao?'Auto on':'Auto off'}</button></div></div>${xtra()}`}

/* ---- Train ---- */
function trainHTML(){const t=today(),sel=xd==null?wd(t):xd,sd=dOf(sel),isT=sd===t,ty=S.plan[sel],cnt={str:0,car:0,rest:0};S.plan.forEach(p=>cnt[p]++);
const list=S.habits.filter(h=>h.a==='ex'&&appl(h,sd)),ents=S.log.filter(l=>l.d===sd),ids=new Set(ents.map(l=>l.h)),nd=list.filter(h=>ids.has(h.id)).length;
const wl2=QL().filter(l=>weekId(l.d)===wkStart()&&cat(l)==='body'),wk={},tdp={};wl2.forEach(l=>muscles(l.n).forEach(p=>wk[p]=(wk[p]||0)+1));ents.filter(l=>cat(l)==='body').forEach(l=>muscles(l.n).forEach(p=>tdp[p]=1));
const trn=[0,1,2,3,4,5,6].filter(i=>S.plan[i]!=='rest'),dn=trn.filter(i=>dayDone(dOf(i))).length;
return `<div class="card"><div class="qh"><h2>Training week</h2><span class="mu">${dn} of ${trn.length} training days done</span></div>
<div class="wstrip">${DAYN.map((n,i)=>`<button class="wdc ${i===sel?'sel':''} ${dOf(i)===t?'tdy':''}" onclick="${edit?`cycPlan(${i})`:`selDay(${i})`}" aria-label="${n}: ${PLT[S.plan[i]]}"><small>${n}</small>${ic(PLI[S.plan[i]],18)}<i class="${dayDone(dOf(i))||(S.plan[i]==='rest'&&dOf(i)<t)?'ok':''}"></i></button>`).join('')}</div>
<p class="mu">${cnt.str} strength · ${cnt.car} cardio · ${cnt.rest} rest. ${cnt.str===3&&cnt.car===2&&cnt.rest===2?'That is the recommended split.':'Recommended: 3 strength, 2 cardio and 2 rest days.'}${edit?' Tap a day to change its type.':''}</p></div>
<div class="card"><div class="qh"><h2>${PLT[ty]} day${ty==='str'?' · '+FOC[strIdx(sd)%3]:''}</h2><span class="mu">${list.length?nd+'/'+list.length+' done':'none scheduled'}</span></div>
${isT||S.hq?'':`<p class="mu" style="margin-bottom:8px">This is a preview. Open the day itself to log it.</p>`}
<div class="swap">${S.hq?qsum(list,ids):list.length?list.map(h=>rowHTML(h,ids.has(h.id),ents.find(l=>l.h===h.id),{ro:!isT,sub:muscles(h.n).filter(p=>p!=='heart').map(p=>PARTS[p].n).slice(0,3).join(', ')+(muscles(h.n).includes('heart')?' · Heart':'')})).join(''):'<p class="mu">No exercises for this day. Add one below.</p>'}</div>
${ty==='rest'&&!S.hq?'<p class="mu" style="margin-top:6px">Rest days count toward your Exercise pillar, so recovery never breaks your streak.</p>':''}</div>
<div class="card"><h2>Muscles worked</h2><div class="bms">${bodySVG(FR,wk,tdp,'Front','bcf')}${bodySVG(BK,wk,tdp,'Back','bcb')}</div>
<div class="chips" style="justify-content:center;margin:8px 0"><span class="hp ${tdp.heart||wk.heart?'on':''}">${ic('flame',14)} Heart and lungs</span></div>
<p class="mu" style="text-align:center">Brighter purple means more work this week. A white outline means worked on the selected day.</p>
${Object.keys(tdp).length?Object.keys(tdp).map(p=>`<div class="bn"><b>${PARTS[p].n}</b><span class="mu">${PARTS[p].b}</span></div>`).join(''):'<p class="mu" style="text-align:center;margin-top:6px">Complete an exercise to light up the muscles it works.</p>'}</div>
${S.hq?'':`<div class="card qx"><h2>Plan and exercises</h2><div class="f" style="margin-top:0"><button class="btn ghost" onclick="edit=!edit;render()">${edit?'Done editing':'Edit plan and exercises'}</button></div>
<div class="f"><input id="xn" placeholder="New exercise, e.g. 15 sit-ups" oninput="prev('#xn','#xp')" aria-label="Exercise name"></div>
<div class="f"><select id="xt" aria-label="Day type"><option value="str"${ty==='str'?' selected':''}>Strength</option><option value="car"${ty==='car'?' selected':''}>Cardio</option><option value="rest"${ty==='rest'?' selected':''}>Rest</option></select><select id="xf" aria-label="Strength focus">${FOC.map((f,k)=>`<option value="${k}"${ty==='str'&&strIdx(sd)%3===k?' selected':''}>${f}</option>`).join('')}</select></div>
<div class="f"><button class="btn" onclick="addHab('ex')">Add exercise</button></div><p class="mu" id="xp" style="margin-top:8px">The focus only applies to strength days. New exercises start on the day you are viewing.</p></div>`}${edit&&!S.hq?libCard():''}`}

/* ---- Save: interactive calendar ---- */
let svm=null;const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const svMonth=()=>{if(svm!=null)return svm;const t=today(),y=+t.slice(0,4);return y===2027?+t.slice(5,7)-1:y<2027?0:11};
function svCal(m,dn){const f=new Date(2027,m,1),dim=new Date(2027,m+1,0).getDate(),off=(f.getDay()+6)%7;let c='';for(let i=0;i<off;i++)c+='<span class="sd e"></span>';
for(let d=1;d<=dim;d++){const n=svDay(fmt(new Date(2027,m,d))),on=!!S.sv[n];c+=`<button class="sd${on?' on':''}${!on&&n<dn?' ms':''}${n>dn?' fu':''}${n===dn?' tdy':''}" onclick="svToggle(${n},event)" aria-pressed="${on}" aria-label="Day ${n}, ${peso(n)}"><small>${d}</small><b>${n}</b></button>`}
return `<div class="sdw">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="sdg">${c}</div>`}
function svMo(d){svm=Math.max(0,Math.min(11,svMonth()+d));render();swapIn()}
function svGrid(dn){let g='';for(let m=0;m<12;m++){const f=new Date(2027,m,1),dim=new Date(2027,m+1,0).getDate();let c='';for(let i=0;i<f.getDay();i++)c+='<b class="e"></b>';for(let d=1;d<=dim;d++){const n=svDay(fmt(new Date(2027,m,d)));c+=`<b class="${S.sv[n]?'sv':n<dn?'ms':''}${n===dn?' tdy':''}" title="Day ${n}: ${peso(n)}"></b>`}g+=`<div class="mo"><span>${f.toLocaleString('en',{month:'short'}).toUpperCase()}</span><div class="mg">${c}</div></div>`}return g}
function saveHTML(){const t=today(),dn=svDay(t),saved=Object.keys(S.sv).map(Number),sum=saved.reduce((a,n)=>a+n,0),live=dn>=1&&dn<=365,up=Math.max(0,Math.min(365,dn)),exp=up*(up+1)/2,diff=sum-exp,left=Math.round((dt('2027-01-01')-dt(t))/864e5),m=svMonth(),ms=saved.filter(n=>new Date(2027,0,n).getMonth()===m).reduce((a,n)=>a+n,0);
return `<div class="card" style="text-align:center"><div class="mu">${live?'Day '+dn+' of 365':dn<1?'Starts January 1, 2027':'Challenge complete'}</div>
${live?`<div class="big">${N(dn,{pre:'₱'})}</div><p class="mu">Today’s deposit</p><div class="f" style="justify-content:center"><button class="btn ${S.sv[dn]?'ghost':''}" onclick="svToggle(${dn},event)">${S.sv[dn]?'Saved. Tap to undo':'Mark as saved'}</button></div>`:dn<1?`<div class="big">${N(left)} days</div><p class="mu">Day 1 is ₱1, and each day adds one more peso.</p>`:`<div class="big">${N(sum,{pre:'₱'})}</div>`}</div>
<div class="card"><h2>Progress</h2><div class="bar">${bar('svp',sum/SV_TOTAL*100)}</div><div class="row3 sm"><div class="st"><b>${N(sum,{pre:'₱'})}</b><span>saved</span></div><div class="st"><b>${N(Math.max(0,SV_TOTAL-sum),{pre:'₱'})}</b><span>to go</span></div><div class="st"><b>${N(Math.abs(diff),{pre:'₱'})}</b><span>${diff<0?'behind':diff>0?'ahead':'on track'}</span></div></div><p class="mu">The full year adds up to ${peso(SV_TOTAL)}. Each deposit up to today earns 15 XP and a little gold.</p></div>
<div class="card"><div class="sdh"><button class="x" onclick="svMo(-1)" aria-label="Previous month">${ic('chevl',20)}</button><b class="hf">${MON[m].toUpperCase()} 2027</b><button class="x" onclick="svMo(1)" aria-label="Next month">${ic('chevr',20)}</button></div><p class="mu" style="text-align:center;margin-bottom:8px">${peso(ms)} saved this month</p><div class="swap">${svCal(m,dn)}</div><p class="mu" style="margin-top:8px">Tap a day to toggle it in or out. Each day shows the peso amount to save. Days after today can be saved ahead but earn no XP.</p></div>
<div class="card"><h2>Year overview</h2><div class="gw">${svGrid(dn)}</div><p class="mu">Purple: saved. Dark red: missed.</p></div>`}
function svToggle(n,e){const dn=svDay(today()),h='sv:'+n,r=e.currentTarget.getBoundingClientRect();
if(S.sv[n]){delete S.sv[n];const i=S.log.findIndex(l=>l.h===h);if(i>=0){const l=S.log.splice(i,1)[0];unhit(l.dm)}save();setDisp(tot());updateGold();render();return}
if(n<1||n>365)return;if(n>dn){S.sv[n]=today();save();render();return}
const b=lvl(tot()),dm=hitArmor(15);S.sv[n]=today();S.log.push({d:today(),h,n:'Saved ₱'+n,i:'coin',c:'life',x:15,s:0,g:3,dm,st:'dis'});save();updateGold();fx(r.left+r.width/2,r.top,'+15 XP');
if(lvl(tot())>b)flyXP(r.left+r.width/2,r.top,15,'life',()=>lvCheck(b));else setTimeout(()=>setDisp(tot()),120);later()}

/* ---- Learn (brain) ---- */
const LRANK=['Untouched','Curious','Novice','Student','Practiced','Skilled','Adept','Expert','Master','Sage','Grandmaster'],lmLv=m=>Math.floor(Math.sqrt(m/30));
let lnOpen=null;
const lnPseudo=(id,n,x,m)=>({id,n,i:'brain',c:'mind',x,s:'int',a:'ln',l:'any',r:0,m});
const lnMin=id=>S.log.filter(l=>l.d===today()&&l.h==='ln:'+id).reduce((a,l)=>a+(l.lm||0),0);
function lnRemove(hid,any){let i=-1;for(let k=S.log.length-1;k>=0;k--){if(S.log[k].h===hid&&(any||S.log[k].d===today())){i=k;break}}if(i<0)return null;const l=S.log.splice(i,1)[0];S.st.v=Math.max(0,Math.min(100,S.st.v-(l.s||0)));unhit(l.dm);perfect();applyBonus();save();updateGold();setDisp(tot());later();return l}
function lnLog(id,mins,e){mins=Math.round(mins);if(!(mins>0))return;const t=S.lt.find(x=>x.id===id),r=e.currentTarget.getBoundingClientRect();S.lm[id]=(S.lm[id]||0)+mins;
complete(lnPseudo('ln:'+id,'Study: '+t.n,mins,mins),r.left+r.width/2,r.top);for(let k=S.log.length-1;k>=0;k--)if(S.log[k].h==='ln:'+id){S.log[k].lm=mins;break}save()}
function lnCustom(id,e){const i=$('#lm_'+id),v=parseInt(i.value);if(!(v>0))return;i.value='';lnLog(id,Math.min(v,300),e)}
function lnUndoT(id){const l=lnRemove('ln:'+id);if(l&&l.lm)S.lm[id]=Math.max(0,(S.lm[id]||0)-l.lm);save();render()}
function lnTog(id){lnOpen=lnOpen===id?null:id;render()}
function lnDel(id){S.lt=S.lt.filter(t=>t.id!==id);lnOpen=null;save();render()}
function lnAdd(){const i=$('#tn'),n=i.value.trim();if(!n)return;S.lt.push({id:'l'+Date.now(),n,c:$('#tc').value});i.value='';save();render()}
function wordsAdd(n,e){const d=today(),w=Math.max(0,(S.lw[d]||0)+n),has=S.log.some(l=>l.d===d&&l.h==='ln:words');S.lw[d]=w;save();
if(w>=1000&&!has){const r=e.currentTarget.getBoundingClientRect();complete(lnPseudo('ln:words','Write 1,000 words',40,60),r.left+r.width/2,r.top)}else if(w<1000&&has)lnRemove('ln:words');else render()}
function bookDone(e){const i=$('#bkn'),t=(i.value||S.cb||'').trim()||'A book',r=e.currentTarget.getBoundingClientRect(),id='b'+Date.now();S.bk.push({id,t,d:today()});S.cb='';i.value='';save();
complete(lnPseudo('ln:book:'+id,'Finished a book',80,120),r.left+r.width/2,r.top)}
function bookDel(id){lnRemove('ln:book:'+id,true);S.bk=S.bk.filter(b=>b.id!==id);save();render()}
function bookSave(v){S.cb=v;save()}
function topicRow(t){const m=S.lm[t.id]||0,L=lmLv(m),lo=30*L*L,hi=30*(L+1)*(L+1),open=lnOpen===t.id,td=lnMin(t.id);
return `<div class="tp${open?' open':''}" data-id="${t.id}"><button class="tph" onclick="lnTog('${t.id}')" aria-expanded="${open}"><span class="tn"><b>${esc(t.n)}</b><small>${LRANK[Math.min(L,10)]} · ${m} min${td?' · '+td+' today':''}</small></span><div class="bar">${bar('tp'+t.id,(m-lo)/(hi-lo)*100)}</div></button>${open?`<div class="tpa"><div class="f">${[15,25,45].map(x=>`<button class="btn" style="flex:1" onclick="lnLog('${t.id}',${x},event)">+${x} min</button>`).join('')}</div><div class="f"><input id="lm_${t.id}" type="number" inputmode="numeric" placeholder="Custom minutes" aria-label="Custom minutes"><button class="btn ghost" onclick="lnCustom('${t.id}',event)">Log</button></div>${td?`<div class="f"><button class="btn ghost" onclick="lnUndoT('${t.id}')">Undo last session today</button></div>`:''}${edit?`<div class="f"><button class="btn ghost" onclick="lnDel('${t.id}')">Delete topic</button></div>`:''}</div>`:''}</div>`}
function learnHTML(){const d=today(),tot_=Object.values(S.lm).reduce((a,b)=>a+b,0),started=S.lt.filter(t=>(S.lm[t.id]||0)>0).length,words=S.lw[d]||0,wdone=S.log.some(l=>l.d===d&&l.h==='ln:words'),
yb=S.bk.filter(b=>b.d.startsWith('2027')).length,wb=S.bk.filter(b=>weekId(b.d)===weekId(d)).length,sug=S.lt.filter(t=>!lnMin(t.id)).sort((a,b)=>(S.lm[a.id]||0)-(S.lm[b.id]||0))[0];
return `<div class="card" style="text-align:center"><div class="brain">${ic('brain',54)}</div><div class="big">${N(tot_/60,{d:1})} h</div><p class="mu">studied in total · ${started} of ${S.lt.length} topics started · Intellect level ${statLvs().int}</p>
${sug?`<div class="sug"><span class="mu">Suggested today</span><b>${esc(sug.n)}</b><button class="btn" onclick="lnLog('${sug.id}',25,event)">Study 25 min</button></div>`:'<p class="mu">You studied every topic today. Impressive.</p>'}</div>
<div class="card"><div class="qh"><h2>Challenges</h2><span class="mu">${S.hq?'hidden':'daily and weekly'}</span></div>
<div class="swap">${S.hq?`<p class="mu">Quest log hidden. Tap the eye button to show it.</p>`:`<div class="hz"><span class="l">${ic('book',16)}1,000 words a day</span><div class="bar">${bar('wd',words/10)}</div><b>${N(words)}</b></div>
<div class="f">${[100,250,500].map(n=>`<button class="btn ghost" style="flex:1" onclick="wordsAdd(${n},event)">+${n}</button>`).join('')}<button class="btn ghost" onclick="wordsAdd(-100,event)" aria-label="Minus 100 words">−100</button></div>
<p class="mu" style="margin-top:6px">${wdone?'Done for today. +40 XP earned.':'Reach 1,000 words to earn 40 XP.'}</p>
<div class="sl"><span>${ic('book',16)}One book a week</span><span class="mu">${wb?'done this week':'not yet this week'}</span></div>
<div class="hz"><span class="l">2027 books</span><div class="bar">${bar('bk',yb/52*100)}</div><b>${N(yb)}/52</b></div>
<div class="f"><input id="bkn" value="${esc(S.cb||'')}" oninput="bookSave(this.value)" placeholder="Book you are reading" aria-label="Current book"><button class="btn" onclick="bookDone(event)">Finished</button></div>
<p class="mu" style="margin-top:6px">Finishing a book earns 80 XP.</p>
${S.bk.slice(-3).reverse().map(b=>`<div class="feed"><span>${ic('book',16)}${esc(b.t)}</span><span class="mu">${b.d.slice(5)} <button class="x" style="display:inline-grid" onclick="bookDel('${b.id}')" aria-label="Delete book">${ic('x',14)}</button></span></div>`).join('')}`}</div></div>
<div class="card"><div class="qh"><h2>Topics</h2><button class="c2" onclick="edit=!edit;render()">${edit?'Done':'Edit'}</button></div><p class="mu" style="margin-bottom:6px">Tap a topic to log study time. Every 30 minutes squared raises its mastery rank.</p>
${Object.keys(LCAT).map(c=>{const ts=S.lt.filter(t=>t.c===c);return ts.length?`<div class="sl"><span>${LCAT[c]}</span><span class="mu">${ts.length}</span></div>${ts.map(topicRow).join('')}`:''}).join('')}
<div class="f"><input id="tn" placeholder="New topic to learn" aria-label="New topic"></div><div class="f"><select id="tc" aria-label="Category">${Object.keys(LCAT).map(c=>`<option value="${c}">${LCAT[c]}</option>`).join('')}</select><button class="btn" onclick="lnAdd()">Add topic</button></div></div>`}

/* ===== v9: year clock and sleep counter ===== */
const hms=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function yearInfo(){const now=Date.now(),a=new Date(2027,0,1).getTime(),b=new Date(2028,0,1).getTime();if(now<a)return{ph:0,left:a-now,lab:'2027 begins in',p:0};if(now<b)return{ph:1,left:b-now,lab:'Time left in 2027',p:(now-a)/(b-a)*100};return{ph:2,left:0,lab:'The 2027 season is complete',p:100}}
function clockTxt(ms){const d=Math.floor(ms/864e5);return d+'d '+hms(ms-d*864e5)}
function yearCard(){const y=yearInfo(),dn=svDay(today());return `<div class="card yc" data-ph="${y.ph}"><div class="mu">${y.lab}</div><div class="ycl" id="ycl">${y.ph<2?clockTxt(y.left):'Well done'}</div><div class="bar"><i id="ybar" style="transform:scaleX(${(y.p/100).toFixed(5)})"></i></div><p class="mu">${y.ph===0?'The grind starts at midnight on January 1. Build your streak now.':y.ph===1?'Day '+dn+' of 365 · '+y.p.toFixed(1)+'% of the year is behind you.':'See you next year.'}</p></div>`}
function tickClocks(){const e=$('#ycl');if(e){const y=yearInfo(),c=e.closest('.yc');if(c&&c.dataset.ph!==String(y.ph)){render();return}if(y.ph<2)e.textContent=clockTxt(y.left);const b=$('#ybar');if(b)b.style.transform='scaleX('+(y.p/100).toFixed(5)+')'}
if(S.sl&&S.sl.t)document.querySelectorAll('.slt').forEach(x=>{x.textContent=hms(Date.now()-S.sl.t)})}
/* ---- Sleep ---- */
function slXp(d,pt){const hid='sl:'+d,has=S.log.some(l=>l.h===hid),ok=(S.sl.d[d]||0)>=S.sl.g;
if(ok&&!has&&d===today()){const p=pt||{x:innerWidth/2,y:200};complete({id:hid,n:'Slept '+S.sl.g+' hours',i:'moon',c:'life',x:20,s:'vit',a:'sl',l:'any',r:1,m:0},p.x,p.y)}else if(!ok&&has)lnRemove(hid,true)}
function slSet(d,h,pt){h=Math.max(0,Math.min(24,Math.round(h*10)/10));if(h<=0)delete S.sl.d[d];else S.sl.d[d]=h;save();slXp(d,pt);render()}
function sleepStart(){S.sl.t=Date.now();save();render()}
function sleepWake(e){const t=S.sl.t;if(!t)return;const r=e.currentTarget.getBoundingClientRect(),h=(Date.now()-t)/36e5,d=today();S.sl.t=null;
if(h<.1){save();render();return}slSet(d,(S.sl.d[d]||0)+h,{x:r.left+r.width/2,y:r.top})}
function slManual(){const d=$('#sdt').value||today(),b=$('#sbd').value,w=$('#swk').value;if(!b||!w)return;const[bh,bm]=b.split(':').map(Number),[wh,wm]=w.split(':').map(Number);let m=(wh*60+wm)-(bh*60+bm);if(m<=0)m+=1440;slSet(d,m/60)}
function slDel(d){delete S.sl.d[d];lnRemove('sl:'+d,true);save();render()}
function slGoal(dx){S.sl.g=Math.max(4,Math.min(12,S.sl.g+dx));save();slXp(today());render()}
function sleepMini(){const sl=S.sl,h=sl.d[today()];return `<div class="card slr"><div><div class="mu">Sleep · goal ${sl.g} h</div>${sl.t?`<div class="slt">${hms(Date.now()-sl.t)}</div><div class="mu">Sleeping since ${new Date(sl.t).toLocaleTimeString('en',{hour:'numeric',minute:'2-digit'})}</div>`:`<div class="slh">${h?N(h,{d:1}):'–'} h</div><div class="mu">${h?'Slept last night':'Not logged yet'}</div>`}</div><button class="btn${sl.t?'':' ghost'}" onclick="${sl.t?'sleepWake(event)':'sleepStart()'}">${sl.t?'I woke up':'Going to sleep'}</button></div>`}
function sleepHTML(){const d=today(),sl=S.sl,g=sl.g,H=sl.d,ds=[],vs=[],lb=[];for(let i=13;i>=0;i--){const x=addDays(d,-i);ds.push(x);vs.push(H[x]||0);lb.push(dt(x).getDate())}
const l7=ds.slice(7).filter(x=>H[x]>0),avg=l7.length?l7.reduce((a,x)=>a+H[x],0)/l7.length:0,debt=l7.reduce((a,x)=>a+Math.max(0,g-H[x]),0);
let st=0,k=H[d]>=g?d:addDays(d,-1);while(H[k]>=g){st++;k=addDays(k,-1)}
const keys=Object.keys(H).filter(x=>H[x]>=g).sort();let best=0,run=0;keys.forEach((x,i)=>{run=i&&addDays(keys[i-1],1)===x?run+1:1;best=Math.max(best,run)});
const rec=Object.keys(H).sort().reverse().slice(0,5);
return `<div class="card" style="text-align:center"><div class="mu">${sl.t?'Sleeping since '+new Date(sl.t).toLocaleTimeString('en',{hour:'numeric',minute:'2-digit'}):'Sleep counter'}</div>
${sl.t?`<div class="big slt">${hms(Date.now()-sl.t)}</div>`:`<div class="big">${H[d]?N(H[d],{d:1}):'–'} h</div><p class="mu">${H[d]?'Slept last night':'Nothing logged for today yet'}</p>`}
<div class="f" style="justify-content:center"><button class="btn${sl.t?'':' ghost'}" onclick="${sl.t?'sleepWake(event)':'sleepStart()'}">${sl.t?'I woke up':'Going to sleep'}</button></div>
<p class="mu" style="margin-top:8px">Tap Going to sleep at bedtime and I woke up in the morning. Hitting your goal earns 20 XP and recovers 15 stress.</p></div>
<div class="card"><h2>Last 7 nights</h2><div class="row3 sm"><div class="st"><b>${N(avg,{d:1})}</b><span>hours average</span></div><div class="st"><b>${N(debt,{d:1})}</b><span>hours short</span></div><div class="st"><b>${N(st)}</b><span>nights at goal</span></div></div>
<div class="f" style="align-items:center;justify-content:center"><button class="btn ghost" onclick="slGoal(-.5)" aria-label="Lower goal">−0.5</button><b class="hf" style="font-size:1.3rem">Goal ${g} h</b><button class="btn ghost" onclick="slGoal(.5)" aria-label="Raise goal">+0.5</button></div><p class="mu" style="text-align:center;margin-top:6px">Best run: ${best} night${best===1?'':'s'} at goal.</p></div>
<div class="card"><h2>Last 14 nights</h2>${vbars(vs,'sl',lb,Math.max(g*1.25,...vs))}</div>
<div class="card"><h2>Log sleep</h2><div class="f" style="margin-top:0"><input id="sdt" type="date" value="${d}" max="${d}" aria-label="Wake-up date"></div><div class="f"><input id="sbd" type="time" value="23:00" aria-label="Bedtime"><input id="swk" type="time" value="07:00" aria-label="Wake time"></div><div class="f"><button class="btn" onclick="slManual()">Save sleep</button></div>
${rec.map(x=>`<div class="feed"><span>${x.slice(5)}</span><span>${H[x]} h <button class="x" style="display:inline-grid" onclick="slDel('${x}')" aria-label="Delete">${ic('x',14)}</button></span></div>`).join('')}</div>`}

/* ===== v10: daily mood tracker ===== */
const MOODS=[{k:'h',n:'Happy',i:'happy',tip:'Nice. Ride the momentum and finish a quest while it feels easy.'},{k:'s',n:'Sad',i:'sad',tip:'Be kind to yourself today. One small quest still counts.'},{k:'t',n:'Stressed',i:'stress',tip:'Try the slow breathing routine or a short stretch to bring stress down. Auto Overdrive stays off today.'},{k:'e',n:'Exhausted',i:'tired',tip:'Go easy today and protect your sleep tonight. Auto Overdrive stays off today.'}];
function sadNote(){const d=today();let n=0;for(let i=0;i<7;i++)if(S.md[addDays(d,-i)]==='s')n++;return n>=5?'<p class="mu" style="margin-top:8px">You have logged Sad on most of the last week. If it keeps up, talking with someone you trust, or a professional, can help.</p>':''}
function moodCard(){const d=today(),cur=S.md[d],m=MOODS.find(x=>x.k===cur);
return `<div class="card"><div class="qh"><h2>Mood</h2><span class="mu">${cur?'Logged today. Tap another to change it.':'How are you feeling today?'}</span></div><div class="moods">${MOODS.map(x=>`<button class="mb mo-${x.k}${cur===x.k?' on':''}" onclick="setMood('${x.k}',event)" aria-pressed="${cur===x.k}" aria-label="${x.n}"><span class="mbi">${ic(x.i,28)}</span><small>${x.n}</small></button>`).join('')}</div>${m?`<p class="mu" style="margin-top:8px">${m.tip}</p>`:''}${sadNote()}</div>`}
function setMood(k,e){const d=today(),hid='md:'+d,r=e.currentTarget.getBoundingClientRect();
if(S.md[d]===k){delete S.md[d];const i=S.log.findIndex(l=>l.h===hid);if(i>=0)S.log.splice(i,1);save();setDisp(tot());updateGold();render();return}
S.md[d]=k;if(!S.log.some(l=>l.h===hid)){const b=lvl(tot());S.log.push({d,h:hid,n:'Mood check-in',i:MOODS.find(x=>x.k===k).i,c:'life',x:5,s:0,g:1,st:'dis'});updateGold();fx(r.left+r.width/2,r.top,'+5 XP');setTimeout(()=>{setDisp(tot());lvCheck(b)},120)}save();render()}
function moodStats(){const d=today(),days=[...Array(30)].map((_,i)=>addDays(d,-(29-i))),cnt={h:0,s:0,t:0,e:0},qs={h:[],s:[],t:[],e:[]},ql=QL();
days.forEach(x=>{const m=S.md[x];if(m){cnt[m]++;qs[m].push(new Set(ql.filter(l=>l.d===x).map(l=>l.h)).size)}});
const strip=days.slice(16).map(x=>{const m=S.md[x],mm=MOODS.find(y=>y.k===m);return `<span class="md ${m?'mo-'+m:''}" title="${x.slice(5)}: ${mm?mm.n:'not logged'}">${m?ic(mm.i,14):''}</span>`}).join(''),sum=cnt.h+cnt.s+cnt.t+cnt.e,top=MOODS.slice().sort((a,b)=>cnt[b.k]-cnt[a.k])[0],avg=k=>qs[k].length?(qs[k].reduce((a,b)=>a+b,0)/qs[k].length).toFixed(1):null;
return `<div class="card"><h2>Mood, last 30 days</h2><div class="mstrip">${strip}</div>${sum?MOODS.map(x=>`<div class="hz"><span class="l">${ic(x.i,16)}${x.n}</span><div class="bar mo-${x.k}">${bar('md'+x.k,cnt[x.k]/sum*100)}</div><b>${N(cnt[x.k])}</b></div>`).join('')+`<p class="mu">Most common: ${top.n}. Average quests done on each: ${MOODS.filter(x=>avg(x.k)).map(x=>x.n+' '+avg(x.k)).join(' · ')}.</p>`:'<p class="mu">Log your mood on the Today tab to see patterns here.</p>'}</div>`}

$('#lg').innerHTML=ic('bolt',20);$('#hgi').innerHTML=ic('coin',14);buildNav();pomRestore();setInterval(pomTick,250);setInterval(tickClocks,1000);dispXP=tot();render(true);
