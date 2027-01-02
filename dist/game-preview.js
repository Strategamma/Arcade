(() => {
 'use strict';
 // All future games opt in by adding a keyed record. No unverified ratings/durations.
 const previews = {
  "stackup": {
    "genre": "Simultaneous cards · Strategy",
    "logo": "assets/stackup-3d.webp",
    "summary": "Pick a card from your hand and watch everyone's choices resolve together. Cards stack in descending order, but a card that cannot fit or lands in the sixth slot forces you to collect penalty cards. Read the table, predict your rivals and finish ten rounds with the fewest skulls.",
    "modes": "Online table · Bots",
    "steps": [
      [
        "Choose together",
        "Select one card and lock it in."
      ],
      [
        "Stack downward",
        "Cards resolve highest to lowest onto the closest larger ending."
      ],
      [
        "Avoid skulls",
        "Avoid collecting stacks; the lowest penalty total wins after ten rounds."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/stackup/desktop-play.jpg",
        "caption": "The four stacks and your hand",
        "label": "Table"
      },
      {
        "src": "assets/previews/stackup/lobby.jpg",
        "caption": "Gather players and add bots",
        "label": "Lobby"
      },
      {
        "src": "assets/previews/stackup/mobile-play.jpg",
        "caption": "The table on a phone",
        "label": "Mobile"
      }
    ]
  },
  "barrier": {
    "genre": "Board strategy · Race",
    "logo": "assets/barrier-knights-logo-wordmark.png",
    "summary": "Race your knight across the arena while trying to slow your rival with walls. Choose between moving, placing barriers and drawing special cards that can change your options. Plan alternate routes, use your limited resources wisely and reach the opposite side before your opponent does.",
    "modes": "Solo vs bot · Shared device · Online via gateway",
    "steps": [
      [
        "Move your knight",
        "Advance across the board toward the opposite edge."
      ],
      [
        "Block their route",
        "Place walls while keeping a legal path for both knights."
      ],
      [
        "Use tactical cards",
        "Draw cards for possible bonuses, extra walls or wall breaks."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/barrier/desktop-card.jpg",
        "caption": "Desktop board and card effects",
        "label": "Arena"
      },
      {
        "src": "assets/previews/barrier/wall.jpg",
        "caption": "A wall-breaking action on the board",
        "label": "Wall break"
      },
      {
        "src": "assets/previews/barrier/mobile-play.jpg",
        "caption": "Wall placement on a phone",
        "label": "Mobile"
      }
    ]
  },
  "sakura": {
    "genre": "Abstract strategy · Tactical duel",
    "logo": "assets/sakura-3d.webp",
    "summary": "Face a rival on a compact board where movement is governed by a rotating set of five cards. Each move exchanges the card you used, giving your opponent access to new possibilities. Read the shifting options, protect your master and find a decisive route to victory.",
    "modes": "Solo vs AI · Pass & play · Online",
    "steps": [
      [
        "Choose a movement card",
        "Each card defines the legal moves available for the turn."
      ],
      [
        "Move a piece",
        "Move your student or master, capturing an opposing piece if possible."
      ],
      [
        "Win the duel",
        "Capture the rival master or reach the opposing temple with your own master."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/sakura/desktop-play.jpg",
        "caption": "The board and movement cards",
        "label": "Board"
      },
      {
        "src": "assets/previews/sakura/move.jpg",
        "caption": "Selecting and moving a piece",
        "label": "Movement"
      },
      {
        "src": "assets/previews/sakura/customization.jpg",
        "caption": "Designing a custom movement card",
        "label": "Customization"
      }
    ],
    "device": "PC recommended"
  },
  "spies": {
    "genre": "Bluffing · Tactical duel",
    "logo": "assets/spies-in-disguise-3d.webp",
    "summary": "Two rival agents turn every offer into a bluff. Choose two contacts, reveal one and conceal the other. Your opponent claims either contact, leaving you the second. Recruit combinations that move your agent around the pursuit track, catch the rival or build a winning intelligence network.",
    "modes": "Solo vs bot · Pass & play · Online rooms",
    "steps": [
      [
        "Build an offer",
        "Choose two different contacts; show one and hide the other."
      ],
      [
        "Read the bluff",
        "The other agent recruits one contact; you receive the remaining one."
      ],
      [
        "Outmaneuver your rival",
        "Use contact abilities to catch your rival or recruit three Oracles."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/spies/desktop-play.jpg",
        "caption": "The pursuit track and private hand",
        "label": "Mission"
      },
      {
        "src": "assets/previews/spies/offer.jpg",
        "caption": "Building an offer of contacts",
        "label": "Offer"
      },
      {
        "src": "assets/previews/spies/mobile-play.jpg",
        "caption": "The mission on a phone",
        "label": "Mobile"
      }
    ]
  },
  "scarlet": {
    "genre": "Card strategy · Deduction",
    "logo": "assets/scarlet-seal.png",
    "summary": "A small hand hides a dangerous secret. Draw a card, decide which card to keep, and use the other to uncover rival identities, protect yourself or eliminate opponents. Outsmart the table, survive each round and collect seals as you compete for victory across multiple rounds.",
    "modes": "Solo vs bot · Online rooms with bots or friends",
    "steps": [
      [
        "Draw a card",
        "Start with one card, draw another and choose one to play."
      ],
      [
        "Use its ability",
        "Deduce opponents' hands, protect yourself or force a reveal."
      ],
      [
        "Earn seals",
        "Survive the round or finish with the strongest remaining card."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/scarlet/desktop-play.jpg",
        "caption": "The table and private hand",
        "label": "Table"
      },
      {
        "src": "assets/previews/scarlet/mobile-play.jpg",
        "caption": "Card decisions on a phone",
        "label": "Mobile"
      },
      {
        "src": "assets/previews/scarlet/results.jpg",
        "caption": "Round results and progress",
        "label": "Results"
      }
    ]
  },
  "bones": {
    "genre": "Bluffing · Push your luck",
    "logo": "assets/bones-platform-logo.png",
    "summary": "Lay down flowers or skulls without revealing what lies beneath, then tempt your rivals into a daring bid. A successful reveal earns progress, but uncovering a skull costs a disc. Bluff convincingly, judge the risks and become the first player to complete two successful challenges.",
    "modes": "Online multiplayer · Local server (LAN)",
    "steps": [
      [
        "Place a disc",
        "Secretly choose a flower or skull and add it to your stack."
      ],
      [
        "Bid or pass",
        "Declare how many flowers you can uncover without finding a skull."
      ],
      [
        "Reveal carefully",
        "Reveal your own stack first, then others. Two successful challenges win."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/bones/desktop-place.jpg",
        "caption": "Secretly laying a disc",
        "label": "Place"
      },
      {
        "src": "assets/previews/bones/desktop-bid.jpg",
        "caption": "Making a challenge bid",
        "label": "Bid"
      },
      {
        "src": "assets/previews/bones/mobile-reveal.jpg",
        "caption": "Revealing discs on a phone",
        "label": "Reveal"
      }
    ]
  },
  "space-case": {
    "genre": "Social deduction · Party",
    "logo": "assets/space-case-logo.webp",
    "summary": "A crew aboard a troubled spacecraft must discover which members secretly belong to the Hollow. During dark cycles, players use their private role abilities. In light cycles, everyone debates evidence, nominates suspects and votes. Work together—or mislead the crew—to secure victory for your hidden team.",
    "modes": "In-person group · Internet-connected devices",
    "steps": [
      [
        "Learn your role",
        "Receive secret information and a unique role."
      ],
      [
        "Take dark-cycle actions",
        "Use your role privately when the dark cycle begins."
      ],
      [
        "Debate and vote",
        "Nominate and vote in daylight until the Crew or Hollow meets its win condition."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/space-case/desktop-assembly.jpg",
        "caption": "Example emergency assembly and crew board",
        "label": "Crew board"
      },
      {
        "src": "assets/previews/space-case/desktop-orders.jpg",
        "caption": "A player's private role information",
        "label": "Private intel"
      },
      {
        "src": "assets/previews/space-case/mobile-night.jpg",
        "caption": "Private role choices on a phone",
        "label": "Dark cycle"
      }
    ]
  },
  "heir": {
    "genre": "Hidden roles · Court intrigue",
    "logo": "assets/heir-of-despair-wordmark.png",
    "summary": "Enter a court divided by rival hidden houses, where every night brings a new opportunity to bargain, deceive and manipulate the succession. Draft and play action cards to gain information, influence rival identities and collect secret prestige. Survive the intrigue and compete for the crown.",
    "modes": "In-person group · Internet-connected devices",
    "steps": [
      [
        "Keep your house secret",
        "Use your assigned identity and private hand to plan."
      ],
      [
        "Play your action",
        "Draft and resolve cards through the night, uncovering or changing the balance of power."
      ],
      [
        "Claim the crown",
        "Collect prestige; at dawn, the highest total of at least ten wins."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/heir/desktop-table.jpg",
        "caption": "The court and player seats",
        "label": "Court"
      },
      {
        "src": "assets/previews/heir/mobile-reveal.jpg",
        "caption": "The phase reveal on a phone",
        "label": "Reveal"
      },
      {
        "src": "assets/previews/heir/final.jpg",
        "caption": "Final standings and prestige",
        "label": "Standings"
      }
    ]
  },
  "skull-king": {
    "genre": "Trick-taking · Bidding",
    "logo": "assets/skull-king.png",
    "summary": "Predict exactly how many tricks you will win each round, then play your cards to make that prediction come true. Pirates, special cards and shifting hand sizes create unexpected reversals. Balance ambitious bids with careful play through ten rounds to finish with the highest score.",
    "modes": "Online private rooms · Bots",
    "steps": [
      [
        "Make your bid",
        "Predict your number of tricks before cards are played."
      ],
      [
        "Play the trick",
        "Follow suit when required and use special cards strategically."
      ],
      [
        "Match your bid",
        "Score for accurate predictions over ten rounds."
      ]
    ],
    "shots": [
      {
        "src": "assets/previews/skull-king/desktop-play.jpg",
        "caption": "The table and card play",
        "label": "Table"
      },
      {
        "src": "assets/previews/skull-king/mobile-bid.jpg",
        "caption": "Entering a bid on a phone",
        "label": "Bid"
      },
      {
        "src": "assets/previews/skull-king/mobile-play.jpg",
        "caption": "The game table on mobile",
        "label": "Mobile"
      }
    ]
  },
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
 const teasers = {
  "stackup": "Play a card at the same time as your rivals. Stack in descending order, dodge the skull penalties and finish with the lowest score.",
  "barrier": "Race your knight across the board. Build walls, draw power cards and outmaneuver your rival to reach the opposite edge.",
  "sakura": "Five movement cards. Two rival masters. Trade techniques with each move and win by capturing the master or reaching the enemy temple.",
  "spies": "Offer two contacts—one visible, one concealed. Trick your rival into the wrong choice and build a network that lets you catch them.",
  "scarlet": "Keep one card, play the other. Read your rivals, use character powers and survive rounds to collect enough seals.",
  "bones": "Hide flowers and skulls, bluff your way through the bidding and reveal just enough flowers to win two challenges.",
  "space-case": "Someone aboard is Hollow. Use secret role abilities at night, trade suspicions by day and vote before your crew is outnumbered.",
  "heir": "Hide your house, draft powerful actions and manipulate the succession. Collect secret prestige and emerge from the court with the crown.",
  "skull-king": "Bid your tricks, navigate pirates and sea monsters, and make your prediction come true over ten rounds.",
  "ember-pact": "Split six dice into two piles. Your rival chooses first. Claim territory, uncover relics and build the strongest clan on the island."
};
 const dialog = document.createElement('dialog');
 dialog.className = 'game-preview';
 dialog.id = 'game-preview';
 dialog.setAttribute('aria-labelledby','preview-title');
 dialog.innerHTML = `<div class="preview-head">
  <div class="preview-arcade"><span class="brand-mark" aria-hidden="true">D</span><span>Decadence Arcade</span></div>
  <h2 class="preview-title" id="preview-title"></h2>
  <button type="button" class="preview-close" aria-label="Close game preview">×</button>
 </div><div class="preview-scroll">
  <div class="preview-marquee" aria-hidden="true"></div>
  <section class="preview-gallery" aria-label="Gameplay screenshots">
   <div class="preview-stage"><button type="button" class="preview-shot" aria-label="Enlarge gameplay screenshot"><img alt=""></button><button type="button" class="preview-arrow preview-prev" aria-label="Previous screenshot">‹</button><button type="button" class="preview-arrow preview-next" aria-label="Next screenshot">›</button><span class="preview-enlarge">Enlarge ↗</span></div>
   <div class="preview-caption" aria-live="polite"><span class="preview-caption-text"></span><span class="preview-count"></span></div><div class="preview-thumbs" aria-label="Choose screenshot"></div>
  </section><section class="preview-details" aria-label="Game details">
   <dl class="preview-facts"></dl>
   <p class="preview-summary"></p>
   <p class="preview-modes"></p>
   <details class="preview-rules"><summary>How to play</summary><ol class="preview-steps"></ol></details>
  </section>
 </div><div class="preview-footer"><a class="play coin-button preview-play" href="#"><span class="coin" aria-hidden="true">▶</span><span class="preview-play-label">Play</span><span aria-hidden="true">→</span></a></div>`;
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
  dialog.className='game-preview '+card.id;
  const art=card.querySelector('.game-art')?.cloneNode(true);
  if(art){$('.preview-marquee').replaceChildren(art);}else{const fallback=create('img');fallback.src=data.logo;fallback.alt='';$('.preview-marquee').replaceChildren(fallback);}
  $('.preview-title').textContent=title;
  $('.preview-summary').textContent=teasers[card.id]||data.summary;
  $('.preview-modes').textContent=data.modes;
  $('.preview-rules').open=false;
  $('.preview-play').href=play.href;
  $('.preview-play-label').textContent='Play '+title;
  const facts=[['Players',card.querySelector('.players').textContent.trim()],['Genre',data.genre],['Recommended device',data.device],['Duration',data.duration],['Difficulty',data.difficulty]].filter(([,v])=>v);
  $('.preview-facts').replaceChildren(...facts.map(([label,value])=>{const el=create('div',undefined,'preview-fact');el.append(create('dt',label),create('dd',value));return el;}));
  $('.preview-steps').replaceChildren(...data.steps.map(([title,description],i)=>{const step=create('li',undefined,'preview-step');const inner=create('div');inner.append(create('strong',title),create('p',description));step.append(create('span',String(i+1),'preview-step-num'),inner);return step;}));
  $('.preview-thumbs').style.setProperty('--shot-count',data.shots.length);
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
