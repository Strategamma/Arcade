(() => {
 'use strict';
 // All future games opt in by adding a keyed record. No unverified ratings/durations.
 const previews = {
  'ember-pact': {
   genre: 'Dice strategy · Territory control',
   logo: 'assets/ember-pact-crest.webp',
   summary: 'Two rival clans vie for a vibrant island. Divide a roll of six dice and a decree into two piles, knowing your opponent chooses first. Use your share to claim territory, collect relics and improve your rewards across six regions. Every split changes the balance of the duel.',
   modes: 'Solo vs Frost · Shared device · Online rooms',
   steps: [
    ['Split the dice','Divide the dice and decree into two piles. Your rival chooses one; you keep the other.'],
    ['Claim the island','Spend dice to place tiles, strengthen your clan and collect relics or treasure.'],
    ['Win on points','Build regional strength and rewards, complete projects and finish with the most points.']
   ],
   shots: [
    {src:'assets/previews/ember-pact/desktop-split.jpg',caption:'Split the dice · The six-region island and dice piles',label:'Island & dice'},
    {src:'assets/previews/ember-pact/desktop-turn.jpg',caption:'Taking a turn · Choose how to use your dice',label:'Your turn'},
    {src:'assets/previews/ember-pact/mobile-split.jpg',caption:'Mobile gameplay · The island and controls on a phone',label:'Mobile'},
    {src:'assets/previews/ember-pact/victory.jpg',caption:'Duel complete · Victory and final scores',label:'Victory'}
   ]
  }
 };
 const dialog = document.createElement('dialog');
 dialog.className = 'game-preview';
 dialog.id = 'game-preview';
 dialog.setAttribute('aria-labelledby','preview-title');
 dialog.innerHTML = `<div class="preview-head">
  <img class="preview-brand" alt=""><div class="preview-heading"><p class="preview-eyebrow"></p><h2 class="preview-title" id="preview-title"></h2></div>
  <button type="button" class="preview-close" aria-label="Close game preview">×</button>
 </div><div class="preview-scroll">
  <section class="preview-gallery" aria-label="Gameplay screenshots">
   <div class="preview-stage"><button type="button" class="preview-shot" aria-label="Enlarge gameplay screenshot"><img alt=""></button><button type="button" class="preview-arrow preview-prev" aria-label="Previous screenshot">‹</button><button type="button" class="preview-arrow preview-next" aria-label="Next screenshot">›</button><span class="preview-enlarge">Enlarge ↗</span></div>
   <div class="preview-caption" aria-live="polite"><span class="preview-caption-text"></span><span class="preview-count"></span></div><div class="preview-thumbs" aria-label="Choose screenshot"></div>
  </section><section class="preview-details" aria-label="Game details">
   <dl class="preview-facts"></dl><div><h3>About the game</h3><p class="preview-summary"></p></div>
   <div><h3>How to play</h3><ol class="preview-steps"></ol></div>
  </section>
 </div><div class="preview-footer"><span class="preview-footer-note"></span><a class="play preview-play" href="#">Play <span aria-hidden="true">→</span></a></div>`;
 const lightbox = document.createElement('dialog');
 lightbox.className = 'preview-lightbox';
 lightbox.setAttribute('aria-labelledby','preview-lightbox-title');
 lightbox.innerHTML = '<div class="preview-lightbox-head"><span id="preview-lightbox-title"></span><button type="button" class="preview-lightbox-close" aria-label="Close enlarged screenshot">×</button></div><img alt="">';
 document.body.append(dialog,lightbox);
 const $ = (selector,root=dialog) => root.querySelector(selector);
 let active, activeIndex=0, opener, lastTouch=null, suppressClick=false;
 function select(index) {
  if(!active) return;
  activeIndex=(index+active.shots.length)%active.shots.length;
  const shot=active.shots[activeIndex], image=$('.preview-shot img');
  image.src=shot.src; image.alt=shot.caption;
  $('.preview-caption-text').textContent=shot.caption;
  $('.preview-count').textContent=(activeIndex+1)+' / '+active.shots.length;
  $('.preview-shot').setAttribute('aria-label','Enlarge '+shot.label+' screenshot');
  [...$('.preview-thumbs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===activeIndex)));
 }
 function create(tag,text,className) { const node=document.createElement(tag); if(text!==undefined)node.textContent=text; if(className)node.className=className; return node; }
 function open(card, data, trigger) {
  if(dialog.open) return;
  active=data; opener=trigger;
  const title=card.querySelector('.game-title').textContent.trim();
  const play=card.querySelector('.play');
  $('.preview-brand').src=data.logo;
  $('.preview-eyebrow').textContent=data.genre;
  $('.preview-title').textContent=title;
  $('.preview-summary').textContent=data.summary;
  $('.preview-footer-note').textContent=card.querySelector('.players').textContent.trim()+' · '+data.genre.split(' · ')[0];
  $('.preview-play').href=play.href;
  $('.preview-play').replaceChildren(document.createTextNode('Play '+title+' '),create('span','→'));
  const facts=[['Players',card.querySelector('.players').textContent.trim()],['Genre',data.genre],['Play modes',data.modes],['Duration',data.duration],['Difficulty',data.difficulty]].filter(([,v])=>v);
  $('.preview-facts').replaceChildren(...facts.map(([label,value])=>{const el=create('div',undefined,'preview-fact');el.append(create('dt',label),create('dd',value));return el;}));
  $('.preview-steps').replaceChildren(...data.steps.map(([title,description],i)=>{const step=create('li',undefined,'preview-step');const inner=create('div');inner.append(create('strong',title),create('p',description));step.append(create('span',String(i+1),'preview-step-num'),inner);return step;}));
  $('.preview-thumbs').replaceChildren(...data.shots.map((shot,i)=>{const b=create('button',undefined,'preview-thumb');b.type='button';b.setAttribute('aria-label','Show '+shot.label+' screenshot'); const img=create('img');img.src=shot.src;img.alt='';b.append(img,create('span',shot.label));b.addEventListener('click',()=>select(i));return b;}));
  select(0);
  lastTouch=null;suppressClick=false;
  dialog.showModal();
  $('.preview-scroll').scrollTop=0;
  $('.preview-close').focus({preventScroll:true});
 }
 $('.preview-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{if(lightbox.open)lightbox.close();opener?.focus({preventScroll:true});active=null;});
 $('.preview-prev').addEventListener('click',()=>select(activeIndex-1));
 $('.preview-next').addEventListener('click',()=>select(activeIndex+1));
 dialog.addEventListener('keydown',e=>{if(lightbox.open)return; if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(activeIndex+(e.key==='ArrowRight'?1:-1));}});
 $('.preview-shot').addEventListener('touchstart',e=>{lastTouch={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};},{passive:true});
 $('.preview-shot').addEventListener('touchend',e=>{if(!lastTouch)return;const dx=e.changedTouches[0].clientX-lastTouch.x,dy=e.changedTouches[0].clientY-lastTouch.y;lastTouch=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){suppressClick=true;select(activeIndex+(dx<0?1:-1));setTimeout(()=>{suppressClick=false;},350);}},{passive:true});
 $('.preview-shot').addEventListener('touchcancel',()=>{lastTouch=null;});
 $('.preview-shot').addEventListener('click',()=>{if(!active||suppressClick)return;const shot=active.shots[activeIndex];$('img',lightbox).src=shot.src;$('img',lightbox).alt=shot.caption;$('#preview-lightbox-title',lightbox).textContent=shot.caption;lightbox.showModal();$('.preview-lightbox-close',lightbox).focus();});
 $('.preview-lightbox-close',lightbox).addEventListener('click',()=>lightbox.close());
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
 lightbox.addEventListener('close',()=>{if(dialog.open)$('.preview-shot').focus({preventScroll:true});});
 for(const [id,data] of Object.entries(previews)) {
  const card=document.getElementById(id); if(!card)continue;
  const title=card.querySelector('.game-title').textContent.trim();
  const trigger=create('button','Preview ↗','preview-trigger');
  trigger.type='button';trigger.setAttribute('aria-label','Preview '+title);trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls',dialog.id);
  card.querySelector('.play').after(trigger);
  card.dataset.previewReady='';
  trigger.addEventListener('click',()=>open(card,data,trigger));
  card.addEventListener('click',e=>{if(!e.target.closest('a,button,input,select,textarea,[role="button"]')&&!window.getSelection()?.toString())open(card,data,trigger);});
 }
})();
