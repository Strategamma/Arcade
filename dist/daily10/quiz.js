let panel = document.querySelector('#quiz');
const dots = document.querySelector('#dots');
const day = document.querySelector('time');
const card = document.querySelector('article');
const date = () => new Date().toLocaleDateString('sv-SE');
const today = date();
const storageKey = 'daily10:'+today;
let answers = [];
let bank;
let index;
let feedback = false;
try { answers = JSON.parse(localStorage.getItem(storageKey)) || []; } catch {}
day.textContent = new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

function render(){
  const q = bank[index];
  const score = answers.filter((a,i)=>a===bank[i].key).length;
  dots.replaceChildren();
  bank.forEach((item,i)=>{
    const dot = document.createElement('i');
    const status = i>=answers.length ? 'Unanswered' : answers[i]===item.key ? 'Correct':'Incorrect';
    dot.className = status==='Correct'?'good':status==='Incorrect'?'bad':'';
    if(i===answers.length) dot.className='active';
    if(feedback && i===index) dot.classList.add('pulse');
    dot.setAttribute('role','img');
    dot.setAttribute('aria-label', 'Question '+(i+1)+': '+status);
    dots.append(dot);
  });
  card.style.setProperty('--art','url(art/'+(q?.topic || 'results_background_v2')+'.webp)');
  const view = document.createElement('div');
  view.id = 'quiz';
  panel.replaceWith(view);
  panel = view;
  const label = document.createElement('small');
  const title = document.createElement('h2');
  title.tabIndex = -1;
  view.append(label,title);
  const action = (text,fn)=>{
    const button = document.createElement('button');
    button.textContent = text;
    button.onclick = fn;
    return button;
  };
  const next = (text,fn)=>{
    const b=action(text,fn);
    b.className='next';
    view.append(b);
    return b;
  };
  if(!q){
    view.className='complete';
    label.textContent='Day complete';
    title.className='score';
    title.style.setProperty('--score',score);
    title.textContent=score;
    const total=document.createElement('span');
    total.textContent='/10';
    title.append(total);
    title.setAttribute('aria-label',score+' out of 10');
    if(score===10) label.textContent='Perfect ten!';
    view.append('Come back at midnight for your next ten.');
  }else if(feedback){
    view.className=answers[index]===q.key?'correct':'incorrect';
    label.textContent=q.label+' · '+(answers[index]===q.key?'Correct':'Incorrect');
    title.textContent=q.options.filter((_,i)=>q.key & (1<<i)).join(' · ');
    view.append(q.fact);
    next(index===9?'See my score':'Next question →',()=>{
      index++;
      feedback=false;
      render();
    });
  }else{
    const multi=q.type==='multi';
    view.className='question';
    label.textContent=(index+1)+' / 10 · '+q.label+(multi?' · Select all that apply':'');
    title.textContent=q.question;
    const grid=document.createElement('div');
    grid.className='answers';
    view.append(grid);
    let mask=0;
    function submit(){
      if(date()!==today) return location.reload();
      answers.push(mask);
      try{localStorage.setItem(storageKey,JSON.stringify(answers));}
      catch{document.querySelector('footer span').textContent='Progress lasts until you close or reload this page.';}
      feedback=true;
      render();
    }
    q.options.forEach((option,i)=>{
      const btn=action(option,()=>{
        mask ^= 1<<i;
        if(!multi) return submit();
        btn.setAttribute('aria-pressed',Boolean(mask & (1<<i)));
        confirm.disabled=!mask;
      });
      if(multi) btn.setAttribute('aria-pressed','false');
      grid.append(btn);
    });
    const confirm=multi && next('Submit answers',submit);
    if(confirm) confirm.disabled=true;
  }
  if(answers.length) title.focus({preventScroll:true});
}
fetch('questions.json').then(response=>response.json()).then(data=>{
  const ids=data.schedule[today];
  if(!ids){
    panel.textContent='No quiz is scheduled for this date.';
    return;
  }
  const questions=new Map(data.questions.map(q=>[q.id,q]));
  bank=ids.map(id=>questions.get(id));
  if(!Array.isArray(answers)||answers.length>10) answers=[];
  index=answers.length;
  render();
  setInterval(()=>{if(date()!==today) location.reload();},15000);
}).catch(()=>{panel.textContent='Couldn’t load the quiz. Check your connection and refresh.';});
