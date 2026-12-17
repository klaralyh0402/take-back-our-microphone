'use strict';
const {story, storyEnglish, detailed, detailedEnglish}=globalThis.six;
const {annotations, sources}=globalThis.sixReadings;
const stylesEnglish = [
  'A driving pop dance track. Her repeated refusals put her position on the marriage centre stage.',
  'Playful pop rock. Casual language, jokes and a bouncy beat give her story a dangerous edge.',
  'A ballad that builds through its vocals. The recurring image of stone expresses her commitment.',
  'A bass-heavy hip-hop dance track. She celebrates the wealth and independence she gains after the annulment.',
  'The bright pop chorus keeps returning as her story gradually exposes manipulation and harm.',
  'An R&B-tinged ballad. She moves from singing about private feelings to claiming her work and her choices.'
];
function bilingual(parent,english,chinese) {
  const section=el('div',null,'bilingual');
  const translations=chinese.split('\n').map(line=>line.trim()).filter(Boolean);
  english.split('\n').map(line=>line.trim()).filter(Boolean).forEach((line,index)=>{
    const original=el('p',line);
    original.lang='en';
    const translation=el('p',translations[index]);
    translation.lang='zh-CN';
    section.append(original,translation);
  });
  parent.append(section);
}
const skipKeywords=new Set('a an the of and my your on up not'.split(' '));
function noteSearch(phrase,row) {
  // Use the same original-word alignment as the results, preferring the cited line.
  const forms=new Map();
  for(const line of indexed) {
    if(line.character!==row.character) continue;
    line.tokens.forEach(({word},i)=>{
      forms.set(word,word);
      const original=line.aligned[i]?.word;
      if(original && (!forms.has(original) || line===row)) forms.set(original,word);
    });
  }
  const keywords=new Map();
  for(const {word,start,end} of tokenize(phrase)) {
    const lemma=forms.get(word);
    if(lemma && !skipKeywords.has(word)) keywords.set(lemma,phrase.slice(start,end));
  }
  if(!keywords.size) {
    const fallback=row.tokens.find(token=>!stop.has(token.word)) || row.tokens[0];
    if(fallback) keywords.set(fallback.word,fallback.word);
  }
  const controls=el('div',null,'note-search');
  controls.append(el('span','歌词检索'));
  for(const [lemma,label] of keywords) {
    const button=el('button',label+' ↗');
    button.type='button';
    button.setAttribute('aria-label','检索 '+label+' 的原句');
    button.onclick=()=>location.assign(searchUrl(lemma));
    controls.append(button);
  }
  return controls;
}
function lyricNotes(key) {
  const section=el('section',null,'lyric-notes');
  const header=el('div',null,'reading-heading');
  const toggle=el('button','全部展开');
  toggle.type='button';
  section.id='lyrics';
  const heading=el('div');
  heading.append(el('p','BEHIND THE LYRICS','kicker'),el('h2','歌词里的典故与双关'));
  header.append(heading,toggle);
  const list=el('div',null,'annotations');
  section.append(header,list);
  const items=[];
  const sync=()=>{ toggle.textContent=items.every(item=>item.open)?'全部收起':'全部展开'; };
  for(const [rowId,kind,phrase,english,chinese,...refs] of annotations[key]) {
    const item=el('details',null,'lyric-note');
    const summary=el('summary');
    const name=el('strong',phrase);
    name.lang='en';
    const row=indexed.find(r=>r.id===rowId);
    if(kind) name.prepend(el('span',kind,'note-kind'));
    summary.append(name,el('small',row.song));
    const quote=el('blockquote',english,'note-quote');
    quote.lang='en';
    item.append(summary,quote,el('p',chinese,'note-meaning'),noteSearch(phrase,row));
    if(refs.length) {
      const links=el('div',null,'note-sources');
      for(const ref of refs) {
        const [label,url]=sources[ref];
        const link=el('a',label+' ↗');
        link.href=url;
        link.target='_blank';
        link.rel='noopener noreferrer';
        links.append(link);
      }
      item.append(links);
    }
    item.ontoggle=sync;
    items.push(item);
    list.append(item);
  }
  toggle.onclick=()=>{
    const expand=items.some(item=>!item.open);
    items.forEach(item=>item.open=expand);
    sync();
  };
  return section;
}

// Line art for the stage portraits, in the same order as the cast.
const insignia = {
  six: '<rect x="38" y="12" width="24" height="48" rx="12"/><path d="M26 40v8a24 24 0 0 0 48 0v-8M50 72v14m-14 1h28M38 28h7m-7 10h7m10-10h7m-7 10h7"/>',
  aragon: '<path d="M38 32 28 14l15 7 7-13 7 13 15-7-10 18ZM37 27h26M39 32C8 34 8 83 50 89c42-6 42-55 11-57M50 42C26 29 17 71 50 82c33-11 24-53 0-40Z"/><path d="M50 42v40m-16-32 16 10 16-10M33 65l17 8 17-8"/><g fill="currentColor"><circle cx="42" cy="49" r="2"/><circle cx="58" cy="49" r="2"/><circle cx="41" cy="62" r="2"/><circle cx="59" cy="62" r="2"/></g>',
  boleyn: '<path d="M15 15q35 32 70 0M28 65h22c27 0 25-20 3-20 19 0 17-16-3-16H28m9 0v36m8-35v34m0-19h8"/><g fill="#fffaf1"><circle cx="13" cy="14" r="4"/><circle cx="25" cy="22" r="4"/><circle cx="37" cy="28" r="4"/><circle cx="50" cy="30" r="4"/><circle cx="63" cy="28" r="4"/><circle cx="75" cy="22" r="4"/><circle cx="87" cy="14" r="4"/><path d="M34 65q-11 17 0 17t0-17M50 65q-12 24 0 24t0-24M66 65q-11 17 0 17t0-17"/></g>',
  seymour: '<path d="M50 85 12 46 24 25h14l12 11 12-11h14l12 21ZM12 46h76M24 25l11 21 15-10 15 10 11-21M35 46l15 39 15-39M50 8v12M29 9l5 7m37-7-5 7"/>',
  cleves: '<path d="M14 87h72M20 87V43h17v44m26 0V43h17v44M16 43V30h7v6h10v-6h8v13zm43 0V30h8v6h10v-6h7v13ZM37 52V30l13-14 13 14v22M37 53h26M50 16V5l16 4-16 4M44 87V70q6-11 12 0v17M28 55v8m44-8v8M50 33v8"/>',
  howard: '<path d="M28 51V26L76 12v48M28 37l48-14M28 58c-13-19-38 2 0 28 38-26 13-47 0-28ZM76 60c-10-15-33 3 0 26 33-23 10-41 0-26Z"/><path d="m50 5 3 8 7 2-7 2-3 8-3-8-7-2 7-2Z" fill="currentColor"/>',
  parr: '<path d="M16 82C48 32 72 17 84 10 39 12 27 32 27 56l10-11-3 11m50-46-8 22-12 4 9 1Q61 65 35 62M16 84q53-22 38-8T86 82"/>',
};
function emblem(id,cls) {
  const mark=el('span',null,cls);
  mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+insignia[id]+'</svg>';
  return mark;
}

function renderPerson(person) {
  const [name,chinese,accent,style,description,key]=person;
  const body=byId('detail-body');
  const id=personIds[personIndex];
  document.body.dataset.profile=id;
  document.body.style.setProperty('--wash',accent);
  const isGroup=person===group, isHenry=person===henry;
  const hero=el('header',null,'bill');
  const art=el('figure',null,'bill-photo');
  art.append(photo(fileFor(person),isGroup?'六位王后合照':chinese+(isHenry?'历史画像':'舞台照')));
  if(key) {
    const costume=photo('costume-'+id+'.webp','','stage-costume');
    costume.draggable=false;
    costume.setAttribute('aria-hidden','true');
    art.append(costume);
  }
  if(!isHenry) art.append(emblem(id,'jewel'));
  const info=el('div',null,'bill-text');
  const title=el('h1',name);
  title.id='detail-title';
  title.lang='en';
  const type=isGroup?'THE MUSICAL':isHenry?'THE TUDOR KING':'QUEEN 0'+personIndex+'  /  06';
  info.append(el('p',type,'kicker'),title,el('p',chinese,'zh-name'));
  if(key) {
    const [song,color]=style.split(' · ');
    const track=el('h2',song,'title-track');
    track.append(el('span',color));
    info.append(track);
    bilingual(info,stylesEnglish[personIndex-1],description);
  }
  const nav=el('nav',null,'in-page');
  nav.setAttribute('aria-label','本页导览');
  function link(text,url){
    const a=el('a',text);a.href=url;return a;
  }
  if(isGroup) nav.append(link('概念 ↓','#concept'),link('剧情 ↓','#plot'));
  else {
    if(key) nav.append(link('歌词赏析 ↓','#lyrics'));
    nav.append(link('人物生平 ↓','#biography'));
  }
  nav.append(link('人物关系网 ↗','court.html?person='+personIds[personIndex]));
  info.append(nav);
  hero.classList.toggle('ensemble',isGroup);
  hero.append(art,info);
  if(!isHenry) hero.append(emblem(id,'watermark'));
  body.replaceChildren(hero);
  function chapter(id,en,zh,field,image){
    const section=el('section',null,'folio');
    section.id=id;
    const aside=el('div',null,'folio-heading');
    aside.append(el('p',en,'kicker'),el('h2',zh));
    if(image){
      aside.append(photo(image,chinese+'历史画像','portrait'));
      if(personIndex===5)aside.append(el('small','此画像的人物身份仍有争议。'));
    }
    const copy=el('div',null,'folio-copy');
    bilingual(copy,storyEnglish[field],story[field]);
    section.append(aside,copy);
    body.append(section);
    return copy;
  }
  if(isGroup){
    chapter('concept','CONCEPT','概念','B');
    chapter('plot','PLOT','剧情','A');
  } else {
    if(key)body.append(lyricNotes(key));
    const bio=chapter('biography','BIOGRAPHY','人物生平',key||'I',key?name+'.jpg':null);
    if(key){
      const more=el('details',null,'biography-more');
      more.append(el('summary','查看更多'));
      bilingual(more,detailedEnglish[key],detailed[key]);
      more.ontoggle=()=>{
        more.querySelector('summary').textContent=more.open?'收起详细生平':'查看更多';
      };
      bio.append(more);
      const rewrite=link('如果历史由她书写 ↗','herstory.html?person='+personIds[personIndex]+'#voices');
      rewrite.className='rewrite-link';
      bio.append(rewrite);
    }
  }
  const pager=el('nav',null,'profile-pager');
  pager.setAttribute('aria-label','浏览其他人物');
  for(const dir of [-1,1]){
    const next=people[(personIndex+dir+people.length)%people.length];
    const a=link('',profileUrl(next));
    a.append(el('span',dir<0?'← 上一张':'下一张 →'),el('strong',next[0]));
    pager.append(a);
  }
  body.append(pager);
  document.title=name+' | Take Back Our Microphone';
  const back=byId('return-link');
  back.href=castUrl(personIndex);
  if(params.get('from')==='court'){
    back.textContent='← 返回人物关系网';
    back.href='court.html?person='+personIds[personIndex];
  } else if(params.has('q')) {
    back.textContent='← 返回歌词检索';
    back.href=searchUrl(params.get('q'),Number(params.get('at')));
  } else if(params.get('from')==='rewrite' && key) {
    back.textContent='← 返回改写';
    back.href='herstory.html?person='+personIds[personIndex]+'#voices';
  }
}

renderPerson(people[personIndex]);
