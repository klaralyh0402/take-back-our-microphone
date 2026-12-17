'use strict';
const {themes}=globalThis.sixReadings;
const wordNotes = new Map(themes.flatMap(([,entries])=>Object.entries(entries)));
const palette = ['#884016','#862366','#31143e','#373287','#982558','#642486'];
const tracks = [...new Map(rows.map(row=>[row.track,row.song]))].sort((a,b)=>a[0]-b[0]);
function frequencies(lines) {
  const counts = new Map();
  for(const row of lines) for(const {word} of row.tokens ?? tokenize(row.lemma)) {
    if(word.length>1 && !stop.has(word)) counts.set(word,(counts.get(word)??0)+1);
  }
  return [...counts].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
}
function cloud(lines,target,minimum) {
  const words = frequencies(lines).filter(([,count])=>count>=minimum);
  const peak = words[0]?.[1] ?? minimum;
  if(!words.length) {
    target.append(el('p','暂无词频达到 '+minimum+' 次的词。','note'));
    return;
  }
  const rows = Array.from({length:7},()=>el('div',null,'cloud-row'));
  target.append(...rows);
  // Allocate the most frequent words to the middle, then work towards the poles.
  const bands = [[3,4],[2,5],[4,5],[1,5],[5,5],[0,4],[6,4]];
  const totalSlots = bands.reduce((total,[,slots])=>total+slots,0);
  let start = 0;
  let share = 0;
  for(const [row,slots] of bands) {
    share += slots;
    const end = Math.round(words.length * share / totalSlots);
    for(const [word,count] of words.slice(start,end)) {
      const button = el('button',word);
      button.type='button';
      button.title=word+' · '+count+' 次';
      button.setAttribute('aria-label',word+'，出现 '+count+' 次，查看解读与歌词');
      const weight=peak===minimum ? 0 : Math.sqrt((count-minimum)/(peak-minimum));
      button.style.setProperty('--size', (3.7 + 9.3 * weight) + 'cqw');
      button.style.setProperty('--word',palette[count%palette.length]);
      button.onclick=()=>lookUp(word);
      rows[row].append(button);
    }
    start = end;
  }
}
function lookUp(word,focusInput=true) {
  byId('query').value=word;
  search(word);
  byId('search').scrollIntoView();
  const target=focusInput ? byId('query') : byId('search').querySelector('h2');
  if(!focusInput) target.tabIndex=-1;
  target.focus({preventScroll:true});
}

function wordReading(word, note, count, showLink=false) {
  const [title,comment] = note;
  const entry = el('article',null,'word-entry');
  entry.style.setProperty('--word',palette[count%palette.length]);
  const header = el('div',null,'word-heading');
  const label = el('span',word,'reading-word');
  label.lang='en';
  header.append(label);
  if(title) header.append(el('h4',title));
  if(showLink) {
    const button = el('button',count+' 次 · 查原句 ↓');
    button.type='button';
    button.setAttribute('aria-label','检索 '+word+' 的原句');
    button.onclick=()=>lookUp(word);
    header.append(button);
  }
  entry.append(header,el('p',comment));
  return entry;
}

function buildReadingGuide() {
  const counts = new Map(frequencies(indexed).filter(([,n])=>n>=10));
  let total=0;
  for(const [theme,notes] of themes) {
    const words = Object.keys(notes).filter(word=>counts.has(word));
    if(!words.length) continue;
    const group = el('details',null,'reading-theme');
    const heading = el('summary');
    heading.append(el('strong',theme),el('span',words.join('  ·  ')));
    const entries = el('div',null,'theme-entries');
    for(const word of words) entries.append(wordReading(word,notes[word],counts.get(word),true));
    total+=words.length;
    const collapse=el('button','收起 ↑','theme-collapse');
    collapse.type='button';
    collapse.setAttribute('aria-label','收起 '+theme);
    collapse.onclick=()=>{
      group.open=false;
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'nearest',behavior:'instant'});
    };
    group.append(heading,entries,collapse);
    byId('themes').append(group);
  }
  byId('reading-count').textContent=themes.length+' 个主题 · '+total+' 个词';
}

function lyric(row,ranges=[]) {
  const li=el('li');
  const credit=el('small',row.song);
  if(row.character) {
    credit.append(' · ');
    const person=queens.find(([name])=>row.character.split(' & ')[0]===name);
    if(person) {
      const link=el('a',person[0],'singer-link');
      const dest=profileUrl(person)+'&q='+encodeURIComponent(byId('query').value);
      link.href=dest;
      link.onclick=()=>{ link.href=dest+'&at='+Math.round(byId('matches').scrollTop); };
      credit.append(link,row.character.slice(person[0].length));
    } else credit.append(row.character);
  }
  li.append(credit);
  let end=0;
  for(const range of ranges) {
    li.append(row.text.slice(end,range.start),el('mark',row.text.slice(range.start,range.end)));
    end=range.end;
  }
  li.append(row.text.slice(end));
  return li;
}
function search(value) {
  const word=normalize(value.trim());
  const results=byId('results');
  if(!/^[a-z]+(?:'[a-z]+)*$/.test(word)) {
    results.hidden=true;
    byId('status').textContent='请输入一个英文单词，可包含如 don’t 中的撇号。';
    return;
  }
  const counts=new Map(tracks.map(([id])=>[id,0]));
  const hits=[];
  for(const row of indexed) {
    const ranges=row.tokens.filter(token=>token.word===word);
    if(!ranges.length) continue;
    counts.set(row.track,counts.get(row.track)+ranges.length);
    const originalMatches=[...new Set(row.aligned.filter((token,index)=>token && row.tokens[index].word===word))];
    hits.push(lyric(row,originalMatches));
  }
  const stats=tracks.map(([id,song])=>({song,count:counts.get(id)})).sort((a,b)=>b.count-a.count);
  let rank=0;
  byId('ranking').replaceChildren(...stats.map(({song,count},i)=>{
    if(!i || count!==stats[i-1].count) rank=i+1;
    const tr=el('tr');
    tr.style.setProperty('--share',(stats[0].count ? count/stats[0].count*100 : 0)+'%');
    tr.append(el('td',String(rank)),el('td',song),el('td',String(count)));
    return tr;
  }));
  byId('matches').replaceChildren(...(hits.length?hits:[el('li','没有包含该词的歌词。')]));
  byId('matches').scrollTop=0;
  const reading=byId('word-reading');
  const total=stats.reduce((sum,item)=>sum+item.count,0);
  const note=wordNotes.get(word);
  reading.replaceChildren();
  reading.hidden=!note;
  if(note) {
    const entry=wordReading(word,note,total);
    const peak=stats.filter(item=>item.count===stats[0].count);
    entry.append(el('small','出现最多的歌曲 · '+peak.map(item=>item.song).join(' / ')+' · '+stats[0].count+' 次'));
    reading.append(entry);
  }
  byId('status').textContent='“'+word+'”共出现 '+total+' 次，分布在 '+hits.length+' 句歌词中。';
  results.hidden=false;
}
function openCard(person) {
  location.assign(profileUrl(person));
}
byId('form').addEventListener('submit',event=>{event.preventDefault();search(byId('query').value);});
byId('corpus').textContent=tracks.length+' 首歌 · '+rows.length+' 句歌词';
cloud(indexed,byId('cloud'),10);
buildReadingGuide();

const deck = byId('cards');
const picker = byId('cast-picker');
const ringPositions = [
  [34, 81],
  [16, 50],
  [34, 19],
  [66, 19],
  [84, 50],
  [66, 81]
];
const ring = el('div', null, 'cast-ring');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let drag;
let motionTimer;
let suppressClick = false;

const choices = people.map((person, index) => {
  const [name, chinese, accent] = person;
  const choice = el('button', null, 'cast-choice');
  choice.type = 'button';
  choice.title = person === group ? 'Six · 六位王后' : chinese;
  choice.setAttribute('aria-label', choice.title);
  choice.setAttribute('aria-controls', 'cards');
  choice.style.setProperty('--accent', accent);
  choice.onclick = () => selectCard(index);
  if (person === group || person === henry) {
    choice.classList.add('cast-choice-end');
    choice.textContent = person === group ? 'SIX' : 'VIII';
    if (person === henry) choice.classList.add('cast-choice-henry');
  } else {
    const [ringX, ringY] = ringPositions[index - 1];
    choice.classList.add('cast-queen');
    choice.style.setProperty('--ring-x', ringX + '%');
    choice.style.setProperty('--ring-y', ringY + '%');
    const icon = photo(name + '_Profile.webp', '');
    icon.draggable = false;
    choice.append(icon);
    ring.append(choice);
  }
  return choice;
});
picker.append(choices[0], ring, choices.at(-1));

const cards = people.map((person, index) => {
  const [name, chinese, accent] = person;
  const card = el('button', null, 'deck-card');
  card.type = 'button';
  card.style.setProperty('--accent', accent);
  card.setAttribute('aria-describedby', 'deck-instructions');
  const img = photo(fileFor(person), '');
  img.draggable = false;
  const label = el('span', person === group ? 'Six' : name, 'deck-name');
  if (person !== group) label.append(el('small', chinese));
  card.append(img, label);
  card.onclick = event => {
    if (active === index && !motionTimer && (!suppressClick || event.detail === 0)) openCard(person);
  };
  card.addEventListener('pointerdown', event => startDrag(event, card));
  card.addEventListener('pointermove', moveDrag);
  card.addEventListener('pointerup', event => finishDrag(event, false));
  card.addEventListener('pointercancel', event => finishDrag(event, true));
  card.addEventListener('lostpointercapture', event => finishDrag(event, true));
  deck.append(card);
  return card;
});

function renderDeck(offset = 0, progress = 0, flying = false) {
  cards.forEach((card, index) => {
    if (index === active) {
      const rotation = Math.max(-23, Math.min(23, offset / 16));
      card.style.transform = 'translateX(' + offset + 'px) rotate(' + rotation + 'deg)';
      card.style.opacity = flying ? '0' : '1';
      card.style.filter = 'brightness(1)';
      card.style.zIndex = '1000';
      return;
    }
    const half = cards.length / 2;
    const position = (index - active - progress + cards.length + half) % cards.length - half;
    const depth = Math.min(Math.abs(position), 3);
    const side = Math.sign(position) * depth;
    card.style.transform = 'translate(calc(' + side * 23 + '% * var(--deck-spread)), ' + depth * 9 +
      'px) rotateY(' + side * -13 + 'deg) scale(' + (1 - depth * .105) + ')';
    card.style.opacity = String(Math.max(0, 1 - depth * .24) * Math.min(1, 3 - depth));
    card.style.filter = 'brightness(' + (1 - depth * .18) + ')';
    card.style.zIndex = String(950 - Math.round(depth * 100));
  });
}

function selectCard(index, focus = false) {
  clearTimeout(motionTimer);
  motionTimer = undefined;
  if (drag) {
    const {card, pointer} = drag;
    drag = undefined;
    if (card.hasPointerCapture(pointer)) card.releasePointerCapture(pointer);
  }
  deck.classList.remove('is-dragging', 'is-settling', 'is-flying');
  active = (index + cards.length) % cards.length;
  cards.forEach((card, position) => {
    const selected = position === active;
    card.classList.toggle('is-top', selected);
    card.tabIndex = selected ? 0 : -1;
    card.setAttribute('aria-hidden', String(!selected));
    choices[position].setAttribute('aria-pressed', String(selected));
  });
  renderDeck();
  if (focus) cards[active].focus({preventScroll:true});
}

function startDrag(event, card) {
  if (card !== cards[active] || motionTimer || drag || event.button !== 0 || !event.isPrimary) return;
  suppressClick = false;
  drag = {
    card,
    pointer: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    width: card.offsetWidth,
    samples: [{x:event.clientX, time:event.timeStamp}],
    moved: false
  };
  card.setPointerCapture(event.pointerId);
}

function recordPosition(event) {
  const time = event.timeStamp;
  drag.samples = drag.samples.filter(sample => time - sample.time <= 90);
  drag.samples.push({x:event.clientX, time});
  return event.clientX - drag.startX;
}

function moveDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  const offset = recordPosition(event);
  if (!drag.moved) {
    const vertical = Math.abs(event.clientY - drag.startY);
    if (Math.abs(offset) < 6 || Math.abs(offset) < vertical) return;
    drag.moved = true;
    deck.classList.add('is-dragging');
  }
  renderDeck(offset, -Math.sign(offset) * Math.min(1, Math.abs(offset) / (drag.width * .33)));
}

function finishDrag(event, cancelled) {
  if (drag?.pointer !== event.pointerId) return;
  const offset = cancelled ? 0 : recordPosition(event);
  const {card, pointer, samples, moved, width} = drag;
  drag = undefined;
  deck.classList.remove('is-dragging');
  if (card.hasPointerCapture(pointer)) card.releasePointerCapture(pointer);
  if (!moved) return;
  suppressClick = true;

  const first = samples[0];
  const elapsed = event.timeStamp - first.time;
  const velocity = elapsed > 0 ? (event.clientX - first.x) / elapsed : 0;
  const projected = offset + velocity * 125;
  const hasDistance = Math.abs(offset) >= width * .22;
  const hasSpeed = Math.abs(offset) >= 14 && Math.abs(velocity) >= .4 &&
    Math.sign(velocity) === Math.sign(offset) && Math.abs(projected) >= width * .29;
  const dismiss = !cancelled && (hasDistance || hasSpeed);
  const step = dismiss ? -Math.sign(offset) : 0;

  if (reducedMotion.matches) {
    selectCard(active + step, dismiss && document.activeElement === card);
    return;
  }
  deck.classList.add(dismiss ? 'is-flying' : 'is-settling');
  const exitDistance = Math.sign(offset) * (window.innerWidth + width);
  renderDeck(dismiss ? exitDistance : 0, step, dismiss);
  motionTimer = setTimeout(() => {
    selectCard(active + step, dismiss && document.activeElement === card);
  }, 310);
}

deck.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  selectCard(active + (event.key === 'ArrowRight' ? 1 : -1), true);
});
selectCard(personIndex);

if(params.has('q')) {
  byId('query').value=params.get('q');
  search(params.get('q'));
}
if (location.hash) byId(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
if(params.has('at')) document.fonts.ready.then(()=>byId('matches').scrollTop=Number(params.get('at'))||0);

// Match the navigation highlight to the section currently being read.
const sectionLinks=[...document.querySelectorAll('#site-content .top nav a')];
let currentLink;
function highlightSection() {
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  const searchVisible=location.hash==='#search' && byId('form').getBoundingClientRect().top>0;
  const visible=atEnd && !searchVisible ? sectionLinks.at(-1) : sectionLinks.filter(link=>
    byId(link.hash.slice(1)).getBoundingClientRect().top<=Math.max(132,innerHeight*.33)
  ).at(-1);
  if(visible!==currentLink) {
    currentLink?.removeAttribute('aria-current');
    visible?.setAttribute('aria-current','location');
    currentLink=visible;
  }
}
window.addEventListener('scroll',highlightSection,{passive:true});
window.addEventListener('resize',highlightSection);
window.addEventListener('hashchange',highlightSection);
highlightSection();

// The random draw stays on the home page until a card is chosen.
(() => {
  const drawModal = byId('draw-modal');
  const opener = el('button',null,'cast-choice web-opener');
  opener.type = 'button';
  opener.title = '人物关系网';
  opener.setAttribute('aria-label',opener.title);
  opener.onclick=()=>location.assign('court.html?person='+personIds[active]);
  opener.innerHTML = '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 6 37 17 31 36H13L7 17ZM22 6V22L7 17M22 22l15-5M13 36l9-14 9 14"/><g fill="#35203d"><circle cx="22" cy="6" r="3.5"/><circle cx="7" cy="17" r="3.5"/><circle cx="37" cy="17" r="3.5"/><circle cx="13" cy="36" r="3.5"/><circle cx="31" cy="36" r="3.5"/></g><circle cx="22" cy="22" r="4" fill="currentColor"/></svg>';
  ring.append(opener);
  {
    const box=drawModal;
    box.querySelector('.court-close').onclick = () => box.close();
    box.addEventListener('click',event => {
      const r = box.getBoundingClientRect();
      if (event.target === box && (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom)) box.close();
    });
  }

  function readDraw() {
    drawModal.close();
    openCard(people[active]);
  }
  function draw() {
    const choices = queens.filter(person => !drawModal.open || person !== people[active]);
    const person = choices[Math.floor(Math.random()*choices.length)];
    selectCard(people.indexOf(person));
    const card = cards[active].cloneNode(true);
    card.removeAttribute('style');
    card.style.setProperty('--accent',person[2]);
    card.removeAttribute('aria-describedby');
    card.onclick = readDraw;
    byId('drawn').replaceChildren(card);
    if (!drawModal.open) drawModal.showModal();
  }
  byId('again').onclick = byId('draw').onclick = draw;
  byId('read-draw').onclick = readDraw;

})();
