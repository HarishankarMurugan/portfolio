(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.from((c||document).querySelectorAll(s))};
var root=document.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var motion=!reduce && window.gsap && window.ScrollTrigger;
var lenis=null;

/* ---------- contenu généré ---------- */
var sheets=$('.sheets'), cs=['#99ACFB','#B7ABEE','#D9E7FC'];
for(var i=0;i<32;i++){ var s=document.createElement('i');
  s.style.cssText='--c:'+cs[i%3]+';--h1:'+(18+(i*37)%34)+'%;--h2:'+(18+(i*23)%38)+'%;--h3:'+(22+(i*53)%36)+'%'; sheets.appendChild(s); }
$$('.col').forEach(function(c){ for(var i=0;i<+c.dataset.n;i++){ var b=document.createElement('i'); if(i>=10) b.className='new'; c.appendChild(b); } });
$$('.job').forEach(function(j,i){ j.style.setProperty('--i',i); });

/* ---------- mode clair / sombre : clair par défaut, choix mémorisé ---------- */
var modeB=$('#mode');
function isDark(){ return root.dataset.mode==='dark'; }
function setMode(m){ root.dataset.mode=m; modeB.setAttribute('aria-label',m==='dark'?'Passer en mode clair':'Passer en mode sombre'); $('meta[name=theme-color]').content=m==='dark'?'#141B32':'#D9E7FC'; dispatchEvent(new Event('modechange')); }
setMode(isDark()?'dark':'light');
modeB.addEventListener('click',function(){ var m=isDark()?'light':'dark'; try{ localStorage.setItem('mode',m); }catch(e){}
  if(!document.startViewTransition||reduce) return setMode(m);
  var b=modeB.getBoundingClientRect(), x=b.left+b.width/2, y=b.top+b.height/2, R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(function(){ setMode(m); }).ready.then(function(){ root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:650,easing:'cubic-bezier(.5,0,.2,1)',pseudoElement:'::view-transition-new(root)'}); }).catch(function(){}); });

/* ---------- menu ---------- */
var nav=$('#nav'), burger=$('#burger');
function menu(o){ nav.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu'); if(lenis) o?lenis.stop():lenis.start(); }
burger.addEventListener('click',function(){ menu(!nav.classList.contains('open')); });
addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('open')) menu(false); });
var last=0, dock=$('#dock'), hero=$('.hero'), hold=$('#heroHold'), meth=$('.method'), cont=$('.contact');
function onScroll(){ var y=scrollY, vh=innerHeight;
  var sy=y-Math.max(0,hero.offsetHeight-vh); hero.classList.toggle('said',sy>16&&sy<vh*.5);
  root.style.setProperty('--read',(y/Math.max(1,root.scrollHeight-vh)).toFixed(4));
  var m=meth.getBoundingClientRect(), pvr=$('#pv').getBoundingClientRect();
  dock.classList.toggle('on',hold.getBoundingClientRect().bottom<vh*.6 && !(m.top<vh*.6&&m.bottom>vh*.5) && cont.getBoundingClientRect().top>vh*.8 && !(pvr.top<vh*.7&&pvr.bottom>vh*.35));
  if(Math.abs(y-last)>4){ nav.classList.toggle('up',y>last&&y>300&&!nav.classList.contains('open')); last=y; } }
/* hauteur de l'accueil : la pause commence quand son bas touche le bas de l'écran */
function heroH(){ root.style.setProperty('--hh',hero.offsetHeight+'px'); }
heroH(); if(window.ResizeObserver) new ResizeObserver(heroH).observe(hero);
addEventListener('scroll',onScroll,{passive:true}); onScroll();

/* position réelle d'un bloc, même quand il est collé en haut de l'écran */
function topOf(t){ if(!t.classList.contains('job')) return t.getBoundingClientRect().top+scrollY;
  var st=t.parentNode, js=$$('.job'), g=parseFloat(getComputedStyle(st).rowGap)||0, y=st.getBoundingClientRect().top+scrollY; for(var i=0;js[i]!==t;i++) y+=js[i].offsetHeight+g; return y-90-i*16; }
var wheelAt=0; /* dernier coup de molette ; remis à zéro quand un lien déplace la page */
function go(y,d){ wheelAt=0; if(lenis) lenis.scrollTo(y,{duration:d||1.4,force:true}); else scrollTo({top:y,behavior:reduce?'auto':'smooth'}); }
document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#"]'); if(!a) return;
  if(nav.classList.contains('open')) menu(false);
  var t=document.getElementById(a.getAttribute('href').slice(1)); if(!t) return; e.preventDefault();
  var box=/^(supply|sncf|californie)$/.test(t.id)?100:0; go(t.id==='top'?0:topOf(t)-box); history.replaceState(null,'',a.getAttribute('href'));
  if(t.id!=='top'){ t.setAttribute('tabindex','-1'); t.style.outline='none'; t.focus({preventScroll:true}); } });
if(matchMedia('(hover:none) and (pointer:coarse)').matches) $('.tap').textContent='Touchez-le';
var navL=$$('#menu a:not(.btn)'), ind=$('.ind');
function mark(l){ $$('#dock a').forEach(function(a){ a.classList.toggle('cur',!!l&&a.hash===l.hash&&!a.classList.contains('go')); }); navL.forEach(function(a){ a.classList.toggle('cur',a===l); if(a===l) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); }); ind.style.opacity=l?1:0; if(l){ ind.style.width=l.offsetWidth+'px'; ind.style.transform='translateX('+l.offsetLeft+'px)'; } }
var io=new IntersectionObserver(function(es){ es.forEach(function(e){ var l=navL.find(function(a){return a.hash==='#'+e.target.id}); if(e.isIntersecting) mark(l); else if(l&&l.classList.contains('cur')) mark(null); }); },{rootMargin:'-45% 0px -54% 0px'});
navL.forEach(function(a){ var t=$(a.hash); if(t) io.observe(t); });

/* ---------- projet : une même donnée, couche après couche ---------- */
var LAY={
 bronze:{c:'#E3B48C',t:'Tout arrive, erreurs comprises',p:"La couche Bronze garde les données telles quelles : formats de dates mélangés, noms écrits de trois façons, une commande en double, une date manquante.",
  h:['Commande','Fournisseur','Région','Prévue','Livrée','Km','Coût'],
  r:[['C-1041','!alpina','!paca','!03/09/25','!2025-09-03','182','236,60'],['C-1042','!ALPINA','PACA','!2025-09-04','!06-09-2025','205','287'],['*C-1042','ALPINA','PACA','2025-09-04','06-09-2025','205','287'],['C-1043','Norvia','Occitanie','!05/09/25','!vide','310','!372,0 €'],['C-1044','!norvia sa','!OCC.','!05/09/25','!05/09/25','290','!362.50'],['C-1045','Rhodan','!aura','!08/09/25','!2025-09-08','140','175']]},
 silver:{c:'#D5DBE3',t:'Une ligne par commande, un seul format',p:"La couche Silver supprime le doublon, unifie les noms et les dates, puis calcule le retard et le coût au kilomètre.",
  h:['Commande','Fournisseur','Région','Prévue','Livrée','Retard','Coût/km'],
  r:[['C-1041','+Alpina','+PACA','+03/09/2025','+03/09/2025','+0 j','+1,30 €'],['C-1042','+Alpina','PACA','+04/09/2025','+06/09/2025','+2 j','+1,40 €'],['C-1043','Norvia','Occitanie','+05/09/2025','+En cours','–','+1,20 €'],['C-1044','+Norvia','+Occitanie','+05/09/2025','+05/09/2025','+0 j','+1,25 €'],['C-1045','Rhodan','+AURA','+08/09/2025','+08/09/2025','+0 j','+1,25 €']]},
 gold:{c:'#F5D36B',t:'Les indicateurs, région par région',p:"La couche Gold regroupe les commandes et prépare les trois KPI que le tableau de bord lira directement.",
  h:['Région','Commandes','Livrées à temps','Retard moyen','Coût/km'],
  r:[['PACA','2','50 %','1 j','1,35 €'],['Occitanie','2','100 %','0 j','1,22 €'],['AURA','1','100 %','0 j','1,25 €']]},
 bi:{t:'Chacun voit sa région, et seulement la sienne',p:"Changez de profil : la sécurité au niveau des lignes (RLS) filtre le tableau de bord. Un responsable PACA ne voit que PACA."}
}, KP={Direction:['75 %','0,5 j','1,27 €'],PACA:['50 %','1 j','1,35 €'],Occitanie:['100 %','0 j','1,22 €'],AURA:['100 %','0 j','1,25 €']}, RG={PACA:50,Occitanie:100,AURA:100};
var layV=$('#layV'), layB=$$('[data-l]');
function bi(who){ var regs=who==='Direction'?Object.keys(RG):[who];
  layV.innerHTML='<div class="bi"><div class="bi-as" role="group" aria-label="Profil connecté"><span>Connecté en tant que</span>'+Object.keys(KP).map(function(k){return '<button type="button" data-who="'+k+'" aria-pressed="'+(k===who)+'">'+k+'</button>'}).join('')+'</div><div class="bi-k">'+['Livraison à temps','Retard moyen','Coût par km'].map(function(n,i){return '<div><b>'+KP[who][i]+'</b>'+n+'</div>'}).join('')+'</div><div class="bi-b">'+Object.keys(RG).map(function(k){ var on=regs.indexOf(k)>-1; return '<div style="opacity:'+(on?1:.28)+'">'+(on?k:'Masqué')+'<i style="--v:0%" data-v="'+(on?RG[k]:0)+'"></i>'+(on?RG[k]+' %':'')+'</div>'}).join('')+'</div></div>';
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ $$('.bi-b i').forEach(function(i){ i.style.setProperty('--v',i.dataset.v+'%'); }); }); }); }
function layer(k,quiet){ var L=LAY[k]; layB.forEach(function(b){ b.setAttribute('aria-pressed',b.dataset.l===k); }); $('#layT').textContent=L.t; $('#layP').textContent=L.p;
  if(k==='bi') bi('Direction'); else layV.innerHTML='<table style="--c:'+L.c+'"><thead><tr>'+L.h.map(function(h){return '<th scope="col">'+h+'</th>'}).join('')+'</tr></thead><tbody>'+L.r.map(function(r){ var d=r[0][0]==='*'; return '<tr'+(d?' class="dup"':'')+'>'+r.map(function(c){ var f=c[0], m=/[!+*]/.test(f||''); return '<td'+(f==='!'?' class="bad"':f==='+'?' class="ok"':'')+'>'+(m?c.slice(1):c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>';
  if(motion&&!quiet){ gsap.from(k==='bi'?'.bi-k div':'.layer tbody tr',{opacity:0,x:-22,duration:.4,stagger:.05,ease:'power2.out'}); } }
layB.forEach(function(b){ b.addEventListener('click',function(){ layer(b.dataset.l); if(innerWidth<1000) go(topOf($('.layer'))-80,.9); }); });
layV.addEventListener('click',function(e){ var b=e.target.closest('[data-who]'); if(b){ bi(b.dataset.who); $('[data-who="'+b.dataset.who+'"]').focus({preventScroll:true}); } });
layer('bronze',true);

/* ---------- compétences : où l'outil a servi ---------- */
var I='assets/img/', DOC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>', AW='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>';
var EV={revcoo:['#revcoo','REVCOO','Power BI & Data Analyst',I+'logo-revcoo.webp'],niq:['#niq','NielsenIQ','Data Processing Analyst',I+'logo-niq.webp'],am:['#am','AM Construction','Data Analyst - Contrôleur de gestion',I+'logo-am-construction.webp'],
 supply:['#supply','Chaîne d\'approvisionnement','Projet Microsoft Fabric',0],sncf:['#sncf','TER et Intercités SNCF','Projet Power BI',0],californie:['#californie','Prix immobiliers en Californie','Projet machine learning',0],
 pl300:['#certifications','PL-300','Certification Microsoft',I+'badge-pl300.webp'],dp700:['#certifications','DP-700','Certification Microsoft',I+'badge-pl300.webp'],dp800:['#certifications','DP-800','Certification Microsoft',I+'badge-pl300.webp'],neo4j:['#certifications','Neo4j Certified Professional','Certification',1],dsti:['#formation','DataScience Tech Institute','Master en Data Analytics',I+'logo-dsti.webp']};
var proof=$('#proof'), pHome=proof.parentNode, chips=$$('.chips button'), small=matchMedia('(max-width:999px)');
function prove(b,quiet){ chips.forEach(function(c){ c.setAttribute('aria-pressed',c===b); }); $('#prT').textContent=b.firstChild.textContent;
  $('#prL').innerHTML=b.dataset.ev.split(' ').map(function(k){ var v=EV[k]; return '<li><a href="'+v[0]+'">'+(typeof v[3]==='string'?'<img src="'+v[3]+'" alt="">':'<em>'+(v[3]?AW:DOC)+'</em>')+'<b>'+v[1]+'</b><span>'+v[2].replace('&','&amp;')+'</span></a></li>'; }).join('');
  if(small.matches) b.closest('.sk').appendChild(proof); else pHome.appendChild(proof);
  if(motion&&!quiet) gsap.from('#prL li',{opacity:0,y:14,duration:.35,stagger:.05,ease:'power2.out'}); if(window.ScrollTrigger&&small.matches) ScrollTrigger.refresh(); }
chips.forEach(function(b){ b.addEventListener('click',function(){ prove(b); }); });
small.addEventListener('change',function(){ prove($('.chips [aria-pressed=true]'),true); });
prove(chips[0],true);

/* ---------- contact : sujet prérempli ---------- */
var msg=$('textarea[name=message]'), tpc=$$('.topic button');
tpc.forEach(function(b){ b.addEventListener('click',function(){ var v=msg.value, auto=!v.trim()||tpc.some(function(o){return o.dataset.m.trim()===v.trim()});
  tpc.forEach(function(o){ o.setAttribute('aria-pressed',o===b); }); if(auto) msg.value=b.dataset.m; msg.focus({preventScroll:true}); msg.setSelectionRange(msg.value.length,msg.value.length); }); });

/* ---------- copier, formulaire ---------- */
$$('[data-copy]').forEach(function(b){ b.addEventListener('click',function(){
  if(!navigator.clipboard) return; navigator.clipboard.writeText(b.dataset.copy).then(function(){ b.textContent='Copié'; setTimeout(function(){b.textContent='Copier'},1800); },function(){});
}); });
var form=$('#form'), st=$('#status');
form.addEventListener('submit',function(e){ e.preventDefault(); var b=$('button[type=submit]',form); b.disabled=true; b.textContent='Envoi en cours…'; st.textContent='';
  fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}}).then(function(r){ if(!r.ok) throw 0; st.className=''; st.textContent='Message envoyé. Je vous réponds très vite.'; form.reset(); })
  .catch(function(){ st.className='err'; st.textContent="Le message n'est pas parti. Écrivez-moi directement à harishankarmurugan21@gmail.com."; })
  .finally(function(){ b.disabled=false; b.textContent='Envoyer le message'; }); });

/* ---------- photos : visionneuse ----------
   pv(i,f) affiche la photo i ; f (0 à 1) est l'avancée du volet vers la suivante. */
var sec=$('.photos'), stage=$('#pvStage'), Lay=$$('.pv-l'), Img=Lay.map(function(l){return $('img',l)}), th=$$('.pv-thumbs button'), NP=Lay.length, now=-1, pvAt={v:0}, goal=0;
var XL=innerWidth*Math.min(devicePixelRatio||1,2)>1700?'-xl':'';
function src(i){ return 'assets/photos/photo-'+Img[i].dataset.n+('one' in Img[i].dataset?'':XL)+'.webp'; }
function load(i){ if(Img[i]&&!Img[i].dataset.ok){ Img[i].dataset.ok=1; Img[i].decoding='async'; Img[i].src=src(i); } }
function pv(i,f){ i=Math.max(0,Math.min(NP-1,i)); if(i===NP-1) f=0;
  Lay.forEach(function(l,k){ var on=k===i||(k===i+1&&f>0); l.style.visibility=on?'visible':'hidden'; if(!on) return;
    var inc=k===i+1; l.style.clipPath=inc?'inset(0 0 0 '+((1-f)*100).toFixed(2)+'%)':'none'; Img[k].style.transform=inc?'translateX('+((1-f)*24).toFixed(2)+'%) scale('+(1+.1*(1-f)).toFixed(3)+')':'translateX('+(-f*24).toFixed(2)+'%)'; });
  var n=f>.5?i+1:i; if(n===now) return; now=n;
  sec.style.setProperty('--tone',Img[n].dataset.tone); $('#pvCap').textContent=Img[n].alt; $('#pvN').textContent=(n+1)+' / '+NP;
  th.forEach(function(b,k){ if(k===n) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); });
  follow(n); $('#pvPrev').disabled=n===0; $('#pvNext').disabled=n===NP-1; if(near){ load(n); load(n+1); load(n-1); } }
/* la bande de vignettes garde la photo en cours au centre */
function follow(n){ var b=$('.pv-thumbs'), w=b.clientWidth, g=8, a=th[0].offsetWidth, on=Math.max(a,innerWidth<641?104:Math.min(158,Math.max(112,innerWidth*.094))), off=innerWidth<641?66:Math.min(104,Math.max(74,innerWidth*.062)); b.scrollTo({left:n*(off+g)+on/2-w/2+(innerWidth<641?20:0),behavior:reduce?'auto':'smooth'}); }
var near=false; pv(0,0);
new IntersectionObserver(function(es,o){ if(es[0].isIntersecting){ o.disconnect(); near=true; load(now); load(now+1); } },{rootMargin:'900px'}).observe(sec);
/* passage direct : l'ancienne photo s'efface sur la nouvelle */
function fade(){ if(!motion) return; var g=Lay[now].cloneNode(true); g.classList.add('ghost'); g.style.clipPath='none'; stage.appendChild(g); gsap.to(g,{opacity:0,duration:.55,ease:'power1.inOut',onComplete:function(){ g.remove(); }}); }
function slide(n,d,e){ gsap.killTweensOf(pvAt); gsap.to(pvAt,{v:n,duration:d,ease:e,onUpdate:function(){ var i=Math.floor(pvAt.v+1e-6); pv(i,Math.max(0,pvAt.v-i)); }}); }
function pvTo(n){ n=Math.max(0,Math.min(NP-1,n)); if(n===goal) return; var one=Math.abs(n-goal)===1&&Math.abs(n-pvAt.v)<3; goal=n; load(n);
  if(motion&&one) return slide(n,.7,'power3.out');
  if(motion) gsap.killTweensOf(pvAt); fade(); pvAt.v=n; pv(n,0); }
th.forEach(function(b,i){ b.addEventListener('click',function(){ pvTo(i); }); });
$('#pvPrev').onclick=function(){pvTo(goal-1)}; $('#pvNext').onclick=function(){pvTo(goal+1)};
/* glisser, au doigt ou à la souris ; le défilement vertical reste celui de la page */
var sw=null, swiped=false;
stage.addEventListener('pointerdown',function(e){ swiped=false; if(e.button) return; if(motion) gsap.killTweensOf(pvAt); sw={x:e.clientX,i:now,w:stage.offsetWidth,d:0}; pvAt.v=goal=now; pv(now,0); load(now+1); load(now-1); });
stage.addEventListener('pointermove',function(e){ if(!sw) return; sw.d=(sw.x-e.clientX)/sw.w; if(!swiped){ if(Math.abs(sw.d*sw.w)<8) return; swiped=true; stage.classList.add('grab'); try{ stage.setPointerCapture(e.pointerId); }catch(_){} } pvAt.v=Math.max(0,Math.min(NP-1,sw.i+Math.max(-1,Math.min(1,sw.d)))); var i=Math.floor(pvAt.v); pv(i,pvAt.v-i); });
function swEnd(){ if(!sw) return; var s=sw, t=Math.max(0,Math.min(NP-1,s.i+(s.d>.1?1:s.d<-.1?-1:0))); sw=null; stage.classList.remove('grab'); if(!swiped) return; goal=t;
  if(motion) slide(t,.45,'power2.out'); else { pvAt.v=t; pv(t,0); } }
stage.addEventListener('pointerup',swEnd); stage.addEventListener('pointercancel',swEnd);
/* pavé tactile : un geste horizontal = une photo */
var wx=0, wt=0, wLock=false;
$('#pv').addEventListener('wheel',function(e){ if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.target.closest('.pv-thumbs')) return; e.preventDefault();
  clearTimeout(wt); wt=setTimeout(function(){ wx=0; wLock=false; },140); if(wLock) return; wx+=e.deltaX; if(Math.abs(wx)>40){ wLock=true; pvTo(goal+(wx>0?1:-1)); } },{passive:false});

/* arrêt sur le cadre photo : la page se cale dessus, absorbe l'élan restant, et le geste suivant repart */
(function(){
  var box=$('#pv'), armed=true, held=false, there=false, dir=0, was=null, prev=0, idle=0, cap=0, at=0;
  function gap(){ var r=box.getBoundingClientRect(); return r.top-Math.max(0,(innerHeight-r.height)/2); }
  function free(){ held=there=false; clearTimeout(idle); clearTimeout(cap); }
  function arrive(){ if(!held) return; there=true; clearTimeout(idle); idle=setTimeout(free,180); cap=setTimeout(free,3000); at=performance.now(); }
  function hold(d){ held=true; there=armed=false; var y=Math.round(scrollY+d); clearTimeout(cap); cap=setTimeout(free,2200);
    if(lenis) lenis.scrollTo(y,{duration:.7,lock:true,force:true,onComplete:function(){ clearTimeout(cap); arrive(); }}); else { scrollTo({top:y,behavior:'instant'}); clearTimeout(cap); arrive(); } }
  addEventListener('wheel',function(e){ var a=Math.abs(e.deltaY); if(e.ctrlKey||a<=Math.abs(e.deltaX)||$('#lb').open) return;
    /* un élan décroît ; un nouveau geste repart plus fort, une molette crantée reste constante */
    if(held&&there&&prev&&(a>prev*1.6+8||(a>=prev&&a>40&&performance.now()-at>600))) free();
    prev=a; if(held){ e.preventDefault(); e.stopImmediatePropagation(); if(there){ clearTimeout(idle); idle=setTimeout(free,180); } return; }
    wheelAt=performance.now(); dir=e.deltaY>0?1:-1; },{passive:false,capture:true});
  addEventListener('scroll',function(){ var d=gap(), w=was, near=innerHeight*.4; was=d; if(held) return;
    if(Math.abs(d)>innerHeight*.5&&(w===null||w*d>0)) armed=true;
    if(Math.abs(d)<3) armed=false; /* déjà sur le cadre, par exemple via le menu */
    if(!armed||w===null||performance.now()-wheelAt>1200) return;
    if(dir>0?w>0&&d<=near:w<0&&d>=-near) hold(d); },{passive:true});
})();

/* plein écran */
var lb=$('#lb'), lbi=$('#lbImg'), cur=0;
function show(i,dir){ cur=(i+NP)%NP; lbi.src=src(cur); lbi.alt=Img[cur].alt; $('#lbCap').textContent=Img[cur].alt; $('#lbN').textContent=(cur+1)+' / '+NP; lb.style.setProperty('--tone',Img[cur].dataset.tone); (new Image()).src=src((cur+1)%NP);
  if(motion){ gsap.killTweensOf(lbi); gsap.fromTo(lbi,dir?{x:dir*70,opacity:0,scale:1}:{x:0,opacity:0,scale:.92},{x:0,opacity:1,scale:1,duration:.45,ease:'power3.out'}); } }
function openLb(){ show(now); lb.showModal(); if(lenis) lenis.stop(); }
$('#pvFull').onclick=openLb; stage.addEventListener('click',function(){ if(!swiped) openLb(); });
$('#lbPrev').onclick=function(){show(cur-1,-1)}; $('#lbNext').onclick=function(){show(cur+1,1)}; $('#lbClose').onclick=function(){lb.close()};
lb.addEventListener('close',function(){ if(lenis) lenis.start(); pvTo(cur); });
lb.addEventListener('click',function(e){ if(e.target===lb) lb.close(); });
var lx=null; lbi.addEventListener('pointerdown',function(e){ lx=e.clientX; e.preventDefault(); }); lb.addEventListener('pointerup',function(e){ if(lx===null) return; var d=e.clientX-lx; lx=null; if(Math.abs(d)>45) show(cur+(d<0?1:-1),d<0?1:-1); });
addEventListener('keydown',function(e){ var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!k||/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if(lb.open) return show(cur+k,k); var r=stage.getBoundingClientRect(); if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5){ e.preventDefault(); pvTo(goal+k); } });

/* ---------- barre de défilement : curseur à glisser, un repère par section ---------- */
(function(){
  var R=$('#rail'), T=$('.rail-thumb',R), B=$('.rail-ticks',R), lab=$('span',T);
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  root.classList.add('rail-on');
  var S=[['top','Accueil'],['methode','Méthode'],['experience','Expérience'],['projets','Projets'],['competences','Compétences'],['certifications','Certifications'],['formation','Formation'],['photos','Photos'],['carte','Carte'],['contact','Contact']].map(function(s){ var i=document.createElement('i'); B.appendChild(i); return {el:document.getElementById(s[0]),n:s[1],i:i,y:0,p:0}; });
  var max=1,H=1,h=60,cur=-1,tm=0,sc=1,last=scrollY,raf=0,grab=null;
  function measure(){ max=Math.max(1,root.scrollHeight-innerHeight); H=R.clientHeight; if(!H) return; h=Math.max(54,H*innerHeight/root.scrollHeight); R.style.setProperty('--h',h+'px');
    S.forEach(function(s,k){ s.y=k?s.el.getBoundingClientRect().top+scrollY:0; s.p=h/2+Math.min(1,s.y/max)*(H-h); s.i.style.top=s.p+'px'; }); paint(); }
  function paint(){ var y=scrollY, p=Math.min(1,Math.max(0,y/max)), n=0; R.style.setProperty('--y',p*(H-h)+'px');
    S.forEach(function(s,k){ var on=y>=s.y-innerHeight*.45; if(on) n=k; s.i.classList.toggle('past',on); });
    if(n!==cur){ var first=cur<0; cur=n; lab.textContent=S[n].n; if(!first){ R.classList.add('show'); clearTimeout(tm); tm=setTimeout(function(){ R.classList.remove('show'); },1300); } } }
  function loop(){ var v=scrollY-last; last=scrollY; paint(); var t=reduce?1:1+Math.min(.55,Math.abs(v)/160); sc+=(t-sc)*.22;
    if(v) T.style.setProperty('--o',v>0?'100%':'0%'); T.style.setProperty('--s',sc.toFixed(3));
    raf=(Math.abs(v)>.1||Math.abs(sc-1)>.004||grab)?requestAnimationFrame(loop):0; if(!raf) T.style.setProperty('--s',1); }
  addEventListener('scroll',function(){ if(!raf) raf=requestAnimationFrame(loop); },{passive:true});
  function jump(y){ if(lenis) lenis.scrollTo(y,{immediate:true,force:true}); else scrollTo({top:y,behavior:'instant'}); }
  function at(y){ return S.find(function(s){ return Math.abs(s.p-y)<9; }); }
  R.addEventListener('pointerdown',function(e){ if(e.button) return; wheelAt=0; e.preventDefault(); var y=e.clientY-R.getBoundingClientRect().top, ty=Math.min(1,scrollY/max)*(H-h);
    if(y>=ty-4&&y<=ty+h+4){ grab={d:y-ty}; R.setPointerCapture(e.pointerId); R.classList.add('drag'); root.classList.add('rail-grab'); if(!raf) raf=requestAnimationFrame(loop); return; }
    var s=at(y); go(s?s.y:Math.max(0,Math.min(1,(y-h/2)/(H-h)))*max,1.2); });
  R.addEventListener('pointermove',function(e){ var y=e.clientY-R.getBoundingClientRect().top;
    if(grab) return jump(Math.max(0,Math.min(1,(y-grab.d)/(H-h)))*max);
    var s=at(y); lab.textContent=s?s.n:S[cur].n; });
  function end(){ if(!grab) return; grab=null; R.classList.remove('drag'); root.classList.remove('rail-grab'); }
  R.addEventListener('pointerup',end); R.addEventListener('pointercancel',end); R.addEventListener('pointerleave',function(){ if(cur>-1) lab.textContent=S[cur].n; });
  measure(); addEventListener('resize',measure); addEventListener('load',measure); new ResizeObserver(measure).observe(document.body);
  if(window.ScrollTrigger) ScrollTrigger.addEventListener('refresh',measure);
})();

if(!motion) return;

/* ============================================================
   ANIMATIONS AU SCROLL
   ============================================================ */
root.classList.add('motion','anim');
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){ lenis=new Lenis({lerp:.11}); lenis.on('scroll',ScrollTrigger.update); gsap.ticker.add(function(t){ lenis.raf(t*1000); }); gsap.ticker.lagSmoothing(0); }

/* accueil */
var tl=gsap.timeline({defaults:{ease:'power4.out'},delay:.1});
tl.fromTo('.frame',{scaleY:0},{scaleY:1,duration:1.1},0)
  .fromTo('.bars i',{scaleY:0},{scaleY:1,duration:1,stagger:.06,ease:'power3.out'},.55)
  .fromTo('.hero h1 .ln>span',{yPercent:115,y:0},{yPercent:0,y:0,duration:1.1,stagger:.1},.1)
  .fromTo('.cut img',{yPercent:102,y:0},{yPercent:0,y:0,duration:1.3},.35)
  .fromTo(['.role','.lead','.btns','.avail'],{opacity:0},{opacity:1,duration:.7,stagger:.09,ease:'none'},.65)
  .fromTo('.cert3',{opacity:0,scale:.85,transformOrigin:'0 50%'},{opacity:1,scale:1,duration:.6,ease:'back.out(1.7)'},.8);
gsap.timeline({scrollTrigger:{trigger:'#heroHold',start:'bottom bottom',end:'bottom top',scrub:true}})
  .to('.hero-text',{yPercent:-16,ease:'none'},0).to('.cut img',{scale:1.07,transformOrigin:'50% 100%',ease:'none'},0);

/* portrait : léger relief qui suit la souris */
if(matchMedia('(hover:hover) and (min-width:1000px)').matches){
  var qx=function(t,p){ return gsap.quickTo(t,p,{duration:.9,ease:'power3'}); }, hx=qx('.cut img','x');
  hero.addEventListener('pointermove',function(e){ var x=e.clientX/innerWidth-.5, y=e.clientY/innerHeight-.5; hx(x*22); });
}

/* grands titres : les mots montent derrière un masque */
$$('.big').forEach(function(h){
  var ws=h.textContent.split(' '); h.setAttribute('aria-label',h.textContent); h.textContent='';
  ws.forEach(function(w,i){ var o=document.createElement('span'); o.className='w'; o.setAttribute('aria-hidden','true'); var n=document.createElement('span'); n.textContent=w; o.appendChild(n); h.appendChild(o); if(i<ws.length-1) h.appendChild(document.createTextNode(' ')); });
  gsap.from($$('.w>span',h),{yPercent:120,duration:1,ease:'power4.out',stagger:.07,scrollTrigger:{trigger:h,start:'top 88%'}});
});

/* citation : les mots s'allument au fil du scroll */
var q=$('#quote'), qt=q.textContent; q.innerHTML='<span class="sr"></span><span aria-hidden="true"></span>'; q.firstChild.textContent=qt;
qt.split(' ').forEach(function(w){ var s=document.createElement('span'); s.className='qw'; s.textContent=w+' '; q.lastChild.appendChild(s); });
gsap.fromTo('.qw',{opacity:.2},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:q,start:'top 78%',end:'bottom 48%',scrub:true}});

/* expérience : cartes empilées + mini-graphiques */
var mm=gsap.matchMedia();
mm.add('(min-width:1000px) and (min-height:720px)',function(){
  var js=$$('.job'); js.slice(0,-1).forEach(function(j,i){ gsap.to(j,{scale:.93+.02*i,ease:'none',scrollTrigger:{trigger:js[i+1],start:'top bottom',end:'top 100px',scrub:true}}); });
});
$$('.arcs path').forEach(function(p){ var L=p.getTotalLength(); gsap.set(p,{strokeDasharray:L+' '+L,strokeDashoffset:L}); });
gsap.timeline({scrollTrigger:{trigger:'.viz-map',start:'top 65%'}})
  .from('.src circle',{scale:0,transformOrigin:'50% 50%',duration:.5,stagger:.06,ease:'back.out(2)'})
  .to('.arcs path',{strokeDashoffset:0,duration:1.1,stagger:.12,ease:'power2.inOut'},.3)
  .from('.dst rect',{scale:0,transformOrigin:'50% 50%',duration:.4,stagger:.1,ease:'back.out(2)'},1);
gsap.from('.sheets i',{opacity:0,rotationX:-80,y:-24,duration:.6,ease:'power3.out',stagger:{each:.03,from:'start'},scrollTrigger:{trigger:'.viz-rep',start:'top 60%'}});
$$('.col').forEach(function(c,n){ gsap.from($$('i',c),{y:-160,opacity:0,duration:.55,ease:'bounce.out',stagger:.07,delay:n*.35,scrollTrigger:{trigger:'.viz-blk',start:'top 60%'}}); });

/* projets */
$$('.shot img').forEach(function(i){ gsap.fromTo(i,{yPercent:-15},{yPercent:0,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}}); });
gsap.from('.pipe .node',{scale:.6,opacity:0,duration:.6,ease:'back.out(1.6)',stagger:.16,scrollTrigger:{trigger:'.pipe',start:'top 72%'}});

/* compétences : les étiquettes se posent ligne par ligne */
$$('.sk').forEach(function(d){ gsap.from($$('.chips>*',d),{scale:0,duration:.45,ease:'back.out(1.8)',stagger:.035,scrollTrigger:{trigger:d,start:'top 90%'}}); });

/* certifications : le paquet reste empilé à l'écran, puis s'ouvre en trois cartes */
mm.add('(min-width:700px)',function(){
  var pin=$('.deck-pin'), dk=$('.deck');
  function top(){ return Math.max(innerWidth<1000?76:84,(innerHeight-dk.offsetHeight)/2+20); }
  function fits(){ return dk.offsetHeight<innerHeight-70; }
  function size(){ var ok=fits(); dk.style.position=ok?'sticky':''; dk.style.top=ok?top()+'px':''; pin.style.height=ok?dk.offsetHeight+innerHeight*1.25+'px':''; } size();
  ScrollTrigger.addEventListener('refreshInit',size);
  var gap=function(){ return parseFloat(getComputedStyle(dk).columnGap)||0; }, w=function(){ return $('.c1').offsetWidth+gap(); };
  gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:pin,start:function(){ return fits()?'top '+top()+'px':'top 85%'; },end:function(){ return fits()?'+='+(innerHeight*1.25):'top 25%'; },scrub:.5,invalidateOnRefresh:true}})
    .fromTo('.c1',{x:function(){return w()*.69},y:4,rotation:-7},{x:0,y:0,rotation:0,duration:.5,immediateRender:true},.32)
    .fromTo('.c3',{x:function(){return -w()*.69},y:-4,rotation:7},{x:0,y:0,rotation:0,duration:.5,immediateRender:true},.32)
    .fromTo('.c2',{y:34},{y:0,duration:.5,immediateRender:true},.32)
    .to({},{duration:.18},.82);
  return function(){ ScrollTrigger.removeEventListener('refreshInit',size); dk.style.position=dk.style.top=pin.style.height=''; };
});
/* téléphone : le même paquet, qui se déplie vers le bas */
mm.add('(max-width:699px)',function(){
  var cs=$$('.cert'), off=function(i){ return function(){ return -(cs[i].offsetTop-cs[0].offsetTop); }; };
  gsap.timeline({defaults:{ease:'power1.inOut',duration:1},scrollTrigger:{trigger:'.deck',start:'top 45%',end:'top 5%',scrub:.5,invalidateOnRefresh:true}})
    .fromTo('.c1',{rotation:-5},{rotation:0,immediateRender:true},0)
    .fromTo('.c2',{y:off(1),rotation:0},{y:0,immediateRender:true},0)
    .fromTo('.c3',{y:off(2),rotation:5},{y:0,rotation:0,immediateRender:true},0);
});
gsap.from('.edu .bleed',{xPercent:-100,ease:'power2.out',scrollTrigger:{trigger:'.edu',start:'top 80%',end:'top 25%',scrub:.6}});

/* photos : la visionneuse s'ouvre jusqu'à remplir l'écran */
mm.add('(min-width:1000px)',function(){
  var box=$('#pv');
  gsap.timeline({scrollTrigger:{trigger:box,start:'top 85%',end:'top top',scrub:true}})
    .fromTo(stage,{clipPath:'inset(0% 14% 26% 14% round 40px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'power1.in'},0)
    .fromTo('.pv-ui',{opacity:0,y:40},{opacity:1,y:0,duration:.2},.3);
});

/* ============================================================
   CANVAS : brut > table > modèle en étoile > tableau de bord
   ============================================================ */
(function(){
  var cv=$('#flow'), cx=cv.getContext('2d'), N=360, P=[], W=0,H=0,D=1, prog={v:0}, vis=false, steps=$$('#steps li'), ticks=$$('.ticks i'), curS=-1;
  var C, BK, PL, BG, links=[], labels=[], frames=[];
  var seed=7; function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
  function hex(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; }
  function layout(){ var dk=isDark(); BK=dk?'#EDF2FF':'#000000'; PL=dk?'#3D4D8C':'#C2D6FA'; BG=dk?'#090C15':'#ffffff'; C=['#99ACFB','#B7ABEE',BK,PL,'#99ACFB'];
    var r=cv.getBoundingClientRect(); D=Math.min(devicePixelRatio||1,2); W=r.width;H=r.height; if(!W) return; cv.width=W*D;cv.height=H*D;
    var mob=W<1000; seed=7; P=[]; links=[];labels=[];frames=[];
    var bx=$('.method .bleed').getBoundingClientRect();
    // zone libre pour le dessin
    var z=mob?{x:20,y:76,w:W-40,h:H-bx.height-22-76-26}:{x:bx.width+W*.05,y:H*.13,w:W-bx.width-W*.1,h:H*.74};
    var i,k;
    for(i=0;i<N;i++) P.push({s:[],d:rnd(),ph:rnd()*6.28,sh:i%3});
    // 0 : brut, sur tout l'écran
    P.forEach(function(p,i){ var a=(5+rnd()*13)*(mob?.7:1); p.s[0]={x:mob?rnd()*W:(rnd()<.8?z.x-40+rnd()*(W-z.x+40):rnd()*W),y:rnd()*(mob?z.y+z.h+10:H),w:a,h:a,r:rnd()*3-1.5,c:hex(C[i%5]),k:p.sh===0?1:.22}; });
    // 1 : table
    var cols=12,rows=30,cw=z.w/cols,ch=z.h/rows,al=[.86,.5,.7,.6,.8,.45,.74,.55,.66,.8,.5,.62];
    P.forEach(function(p,i){ var c=i%cols,l=Math.floor(i/cols),ww=cw*(l===0?.86:al[c]*(.72+.28*rnd())),hh=Math.max(3,Math.min(ch*.52,12)); p.s[1]={x:z.x+c*cw+ww/2,y:z.y+(l+.5)*ch,w:ww,h:hh,r:0,c:hex(l===0?BK:c===0?'#B7ABEE':(c%4===3?'#99ACFB':PL)),k:.3}; });
    // 2 : étoile (faits au centre)
    var u=Math.min(z.w/30,z.h/31), q=u*.8, cxm=z.x+z.w/2, cym=z.y+z.h/2;
    var tb=[{n:'Faits',x:0,y:0,c:12,r:12,col:'#99ACFB'},{n:'Marchés',x:-10.6,y:-10.4,c:8,r:9,col:'#B7ABEE'},{n:'Produits',x:10.6,y:-10.4,c:8,r:9,col:'#B7ABEE'},{n:'Périodes',x:0,y:0,c:12,r:6,col:'#B7ABEE'}];
    tb[0].y=0.2; tb[3].y=12.2; k=0;
    tb.forEach(function(t,ti){ var x0=cxm+t.x*u-t.c*u/2, y0=cym+t.y*u-t.r*u/2;
      frames.push({x:x0-7,y:y0-7,w:t.c*u+14-(u-q),h:t.r*u+14-(u-q),st:2});
      labels.push({t:t.n,x:x0-6,y:y0-15,st:2});
      if(ti) links.push([cxm+t.x*u,cym+t.y*u,cxm,cym]);
      for(var a=0;a<t.r;a++) for(var b=0;b<t.c;b++) P[k++].s[2]={x:x0+b*u+q/2,y:y0+a*u+q/2,w:q,h:q,r:0,c:hex(a===0?BK:t.col),k:.25}; });
    // 3 : tableau de bord : 10 barres x 27 + anneau de 90
    var hs=[8,10,9,12,13,12,15,17,18,21], v=Math.min(z.w/33,z.h/(mob?34:36)), vq=v*.82, bw=29*v, x0=cxm-bw/2, yb=cym+z.h/2-v*1.2; k=0;
    frames.push({x:cxm-bw/2-v,y:yb-22.5*v,w:bw+2*v-(v-vq),h:23.6*v,st:3});
    hs.forEach(function(h,bi){ for(var a=0;a<h;a++) for(var b=0;b<2;b++) P[k++].s[3]={x:x0+bi*3*v+b*v+vq/2,y:yb-a*v-vq/2,w:vq,h:vq,r:0,c:hex(bi===9?BK:a>h-4?'#B7ABEE':'#99ACFB'),k:.22}; });
    var ry=yb-22.5*v-6.6*v, rx=cxm-bw/2+5*v;
    frames.push({x:cxm-bw/2-v,y:ry-5.6*v,w:12*v,h:11.2*v,st:3});
    for(i=0;i<90;i++){ var ring=Math.floor(i/30), t=(i%30)/30*6.283-1.571, R=(2.5+ring*.95)*v; P[k++].s[3]={x:rx+Math.cos(t)*R,y:ry+Math.sin(t)*R,w:v*(.42+ring*.12),h:v*.8,r:t,c:hex((i%30)<17?'#99ACFB':(i%30)<25?'#B7ABEE':BK),k:.25}; }
    // courbe
    var cxs=cxm-bw/2+12*v, cwid=bw+2*v-13*v-(v-vq); frames.push({x:cxs,y:ry-5.6*v,w:cwid,h:11.2*v,st:3,line:[.8,.68,.74,.5,.56,.34,.4,.18]});
    // ordre mélangé pour des trajectoires croisées
    var idx=P.map(function(_,i){return i}); for(i=N-1;i>0;i--){ var j=Math.floor(rnd()*(i+1)),tm=idx[i];idx[i]=idx[j];idx[j]=tm; }
    var s0=P.map(function(p){return p.s[0]}); P.forEach(function(p,i){ p.s[0]=s0[idx[i]]; });
    var fc=P.map(function(p){return p.s[3]}); P.forEach(function(p,i){ p.s[3]=fc[(i*7)%N]; });
  }
  function ease(t){ return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }
  function rr(x,y,w,h,r){ if(w<=0||h<=0) return cx.beginPath(); cx.beginPath(); if(cx.roundRect) cx.roundRect(x,y,w,h,Math.min(r,w/2,h/2)); else cx.rect(x,y,w,h); }
  function draw(time){
    // paliers : chaque état reste affiché un moment
    var x=prog.v*3.6, a=Math.min(2,Math.floor(Math.max(0,x-.2)/1.13)), f=Math.min(1,Math.max(0,(x-.2-a*1.13)/.72));
    var g=a+f;
    cx.setTransform(D,0,0,D,0,0); cx.clearRect(0,0,W,H);
    function al(st){ return Math.max(0,1-Math.abs(g-st)*4); }
    frames.forEach(function(o){ var A=al(o.st); if(!A) return; cx.globalAlpha=A; cx.lineWidth=2.5; cx.strokeStyle=BK; });
    if(al(2)){ cx.globalAlpha=al(2); cx.lineWidth=2.5; cx.strokeStyle=BK; links.forEach(function(l){ cx.beginPath(); cx.moveTo(l[0],l[1]); cx.lineTo(l[2],l[3]); cx.stroke(); }); }
    frames.forEach(function(o){ var A=al(o.st); if(!A) return; cx.globalAlpha=A; rr(o.x,o.y,o.w,o.h,14); cx.fillStyle=BG; cx.fill(); cx.stroke();
      if(o.line){ var n=o.line.length, m=o.w*.09, ww=(o.w-2*m)/(n-1), k=Math.min(1,Math.max(0,(A-.2)/.8)); cx.save(); cx.beginPath(); cx.rect(o.x,o.y,o.w*k,o.h); cx.clip();
        cx.beginPath(); o.line.forEach(function(v,i){ cx[i?'lineTo':'moveTo'](o.x+m+i*ww,o.y+o.h*(.1+v*.85)); }); cx.lineWidth=4; cx.lineJoin='round'; cx.lineCap='round'; cx.stroke();
        cx.beginPath(); cx.arc(o.x+m+(n-1)*ww,o.y+o.h*(.1+o.line[n-1]*.85),7,0,7); cx.fillStyle='#B7ABEE'; cx.fill(); cx.lineWidth=2.5; cx.stroke(); cx.restore(); } });
    cx.globalAlpha=al(2); if(al(2)){ cx.fillStyle=BK; cx.font='600 '+(W<1000?14:18)+'px "Instrument Sans",sans-serif'; labels.forEach(function(l){ var w=cx.measureText(l.t).width; cx.fillStyle=BG; cx.fillRect(l.x-3,l.y-16,w+6,20); cx.fillStyle=BK; cx.fillText(l.t,l.x,l.y); }); }
    cx.globalAlpha=1;
    var dr=Math.max(0,1-g*1.6);
    for(var i=0;i<N;i++){ var p=P[i], A=p.s[a], B=p.s[a+1], t=ease(Math.min(1,Math.max(0,(f-p.d*.35)/.65))), u=1-t;
      var X=A.x*u+B.x*t, Y=A.y*u+B.y*t, w=A.w*u+B.w*t, h=A.h*u+B.h*t, r=A.r*u+B.r*t, k=A.k*u+B.k*t;
      if(dr){ X+=Math.sin(time*.0006+p.ph)*16*dr; Y+=Math.cos(time*.0005+p.ph*2)*16*dr; r+=Math.sin(time*.0004+p.ph)*.4*dr; }
      cx.fillStyle='rgb('+Math.round(A.c[0]*u+B.c[0]*t)+','+Math.round(A.c[1]*u+B.c[1]*t)+','+Math.round(A.c[2]*u+B.c[2]*t)+')';
      cx.save(); cx.translate(X,Y); if(r) cx.rotate(r); rr(-w/2,-h/2,w,h,Math.min(w,h)*k); cx.fill(); cx.restore(); }
    var S=Math.min(3,Math.floor(g+.5)); if(S!==curS){ curS=S; steps.forEach(function(l,i){ l.classList.toggle('on',i===S); l.classList.toggle('past',i<S); }); }
    ticks.forEach(function(k,i){ k.style.setProperty('--p',Math.min(1,Math.max(0,prog.v*4-i)).toFixed(3)); });
  }
  $$('.ticks button').forEach(function(b,i){ b.addEventListener('click',function(){ go(topOf(meth)+(meth.offsetHeight-innerHeight)*[.02,.31,.61,.94][i],1.6); }); });
  layout(); document.fonts&&document.fonts.ready.then(layout);
  addEventListener('modechange',layout);
  var rt; addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(layout,120); });
  gsap.to(prog,{v:1,ease:'none',scrollTrigger:{trigger:'.method',start:'top top',end:'bottom bottom',scrub:.5}});
  new IntersectionObserver(function(es){ vis=es[0].isIntersecting; },{rootMargin:'100px'}).observe(cv);
  gsap.ticker.add(function(){ if(vis&&W) draw(performance.now()); });
})();

addEventListener('load',function(){ ScrollTrigger.refresh(); });
})();
