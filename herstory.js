'use strict';
const stories=globalThis.sixStories;
const gallery=byId('gallery');
const seals=[];
const drafts=stories.map(story=>({roles:story.roles.slice(0,2).join(' '),line:story.line,writing:false}));
let chosen=-1;
const opened=new Set();
const perspectives=[...byId('perspectives').children];
const canvas=byId('poster');
const ctx=canvas.getContext('2d');
const identities=byId('identities');
const line=byId('line');
const statusText=byId('save-status');
const tabs=['历史记录 · 根据 Historic Royal Palaces 整理','舞台解读 · 音乐剧 SIX','个人独白'];

function tell(view) {
  const story=stories[chosen];
  const [english,translation]=[story.history,story.stage,story.voice][view];
  perspectives.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===view)));
  byId('origin').textContent=tabs[view];
  byId('english').textContent=english;
  byId('translation').textContent=translation;
  byId('evidence').hidden=view!==0;
  byId('evidence').href=story.source;
  byId('evidence').textContent='史料来源 · Historic Royal Palaces ↗';
}
perspectives.forEach((button,i)=>button.onclick=()=>tell(i));

function chooseQueen(i,scroll=true) {
  chosen=i;
  const person=queens[i], story=stories[i];
  opened.add(i);
  seals.forEach((seal,j)=>{
    seal.classList.toggle('revealed',opened.has(j));
    seal.setAttribute('aria-pressed',String(i===j));
    seal.setAttribute('aria-label',queens[j][1]+(opened.has(j)?'，阅读三种叙述':'，揭开 '+stories[j].tag+' 标签'));
  });
  byId('progress').textContent='已揭开 '+opened.size+' / 6';
  byId('reset-seals').hidden=false;
  byId('voices').hidden=byId('studio').hidden=false;
  document.querySelector('.rewrite').style.setProperty('--accent',person[2]);
  byId('stage-photo').src='photos/'+encodeURIComponent(fileFor(person));
  byId('stage-photo').alt=person[1]+'舞台照';
  byId('voice-name').textContent=person[0];
  byId('voice-zh').textContent=person[1];
  byId('voice-line').textContent=story.line;
  byId('bio-link').href=profileUrl(person)+'&from=rewrite';
  tell(0);
  byId('old-line').querySelector('span').textContent=story.ordinal;
  byId('keywords').replaceChildren(...story.roles.map(value=>{
    const button=el('button',value);
    button.type='button';
    button.onclick=()=>{
      const roles=selectedRoles();
      const next=roles.includes(value)?roles.filter(item=>item!==value):[...roles,value];
      if(next.join(' ').length>identities.maxLength) return identities.focus();
      identities.value=next.join(' ');
      updateDraft();
    };
    return button;
  }));
  showDraft();
  if(scroll) {
    byId('voice-title').tabIndex=-1;
    byId('voice-title').focus({preventScroll:true});
    byId('voices').scrollIntoView({block:'start'});
  }
}
queens.forEach((person,i)=>{
  const button=el('button',null,'seal');
  button.type='button';
  button.setAttribute('aria-label',person[1]+'，揭开 '+stories[i].tag+' 标签');
  button.setAttribute('aria-pressed','false');
  button.style.setProperty('--tone',person[2]);
  const frame=el('span',null,'arch');
  const strip=el('span',stories[i].tag,'stamp');
  const portrait=photo(person[0]+'.jpg','');
  const performance=photo(fileFor(person),'','performance');
  frame.append(portrait,performance,strip);
  button.append(frame,el('span',person[0].replace(' Of ',' of '),'seal-name'));
  gallery.append(button);
  seals.push(button);
  let start=null,dragged=false;
  button.onclick=e=>{
    if(!dragged||e.detail===0) chooseQueen(i);
    dragged=false;
  };
  button.onpointerdown=e=>{
    dragged=false;
    if(e.button!==0||!e.isPrimary||opened.has(i)) return;
    start=e.clientX;
    button.setPointerCapture(e.pointerId);
    button.classList.add('dragging');
  };
  button.onpointermove=e=>{
    if(start===null||!e.isPrimary)return;
    const delta=e.clientX-start;
    strip.style.transform='translateX('+delta+'px) rotate('+(-9+delta*.12)+'deg)';
  };
  function finish(e) {
    if(start===null||!e.isPrimary)return;
    const delta=e.clientX-start;
    start=null;
    button.classList.remove('dragging');
    strip.style.transform='';
    // A captured pointer also dispatches click on release.
    if(e.type==='pointerup' && Math.abs(delta)>18) {
      dragged=true;
      chooseQueen(i);
    }
  }
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=finish;
});
byId('reset-seals').onclick=()=>{
  chosen=-1;
  opened.clear();
  byId('progress').textContent='';
  byId('reset-seals').hidden=byId('voices').hidden=byId('studio').hidden=true;
  seals.forEach((seal,j)=>{
    seal.classList.remove('revealed');
    seal.setAttribute('aria-pressed','false');
    seal.setAttribute('aria-label',queens[j][1]+'，揭开 '+stories[j].tag+' 标签');
  });
  seals[0].focus({preventScroll:true});
};

function selectedRoles() {
  const tokens=identities.value.trim().split(/[\s·,，、]+/).filter(Boolean);
  const presets=stories[chosen].roles.slice().sort((a,b)=>b.length-a.length);
  const result=[];
  for(let i=0;i<tokens.length;){
    const preset=presets.find(role=>{
      const parts=role.split(/\s+/);
      return parts.every((part,j)=>tokens[i+j]===part);
    });
    result.push(preset||tokens[i]);
    i+=preset?preset.split(/\s+/).length:1;
  }
  return result;
}
function updateDraft() {
  drafts[chosen].roles=selectedRoles().join(' ');
  drafts[chosen].line=line.value;
  const roles=selectedRoles();
  for(const btn of byId('keywords').children) btn.setAttribute('aria-pressed',String(roles.includes(btn.textContent)));
  byId('save').disabled=!roles.length||!line.value.trim();
  statusText.textContent=byId('save').disabled?'请填写身份和第一句话。':'海报仅在你的设备上生成。';
  drawPoster();
}
function showDraft() {
  const draft=drafts[chosen];
  identities.value=draft.roles;
  line.value=draft.line;
  byId('erase').hidden=draft.writing;
  byId('old-line').classList.toggle('erased',draft.writing);
  byId('write').hidden=!draft.writing;
  updateDraft();
}
byId('erase').onclick=()=>{
  drafts[chosen].writing=true;
  showDraft();
  identities.focus({preventScroll:true});
};
byId('restore').onclick=()=>{
  const story=stories[chosen];
  identities.value=story.roles.slice(0,2).join(' ');
  line.value=story.line;
  updateDraft();
};
identities.oninput=line.oninput=updateDraft;

// The poster uses only canvas paths and local type, so it can be saved even from file://.
function drawPoster() {
  if(chosen<0) return;
  const [name,,accent]=queens[chosen];
  const draft=drafts[chosen];
  const font='"Instrument Serif","Zhuque Fangsong","Songti SC",serif';
  const base='#1b0c28', cream='#fff8ec';
  const grad=ctx.createRadialGradient(600,400,40,600,450,1080);
  grad.addColorStop(0,accent);
  grad.addColorStop(1,base);
  ctx.fillStyle=grad; ctx.fillRect(0,0,1200,1500);
  ctx.fillStyle='#190822b8'; ctx.fillRect(0,0,1200,1500);
  ctx.strokeStyle=accent;
  ctx.lineWidth=3;
  ctx.strokeRect(38,38,1124,1424);
  ctx.lineWidth=1;
  ctx.strokeRect(52,52,1096,1396);
  function star(x,y,r){
    ctx.fillStyle=accent;ctx.beginPath();
    for(let n=0;n<8;n++){
      const a=Math.PI*n/4, d=n%2?r*.22:r;
      ctx.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d*1.35);
    }
    ctx.closePath();ctx.fill();
  }
  function type(text,y,size,color=cream,max=980) {
    ctx.textAlign='center';ctx.fillStyle=color;
    ctx.font=size+'px '+font;
    ctx.fillText(text,600,y,max);
  }
  function lines(text,y,size,maxLines,color){
    const words=text.trim().split(/(\s+|[\u3000-\u9fff])/u).filter(Boolean);
    let parts;
    do {
      parts=[''];
      ctx.font=size+'px '+font;
      for(const word of words) {
        const prev=parts.at(-1);
        if(prev && ctx.measureText(prev+word).width>970) parts.push(word.trimStart());
        else parts[parts.length-1]+=word;
      }
      if(parts.length<=maxLines)break;
      size-=2;
    } while(size>=20);
    parts.forEach((part,i)=>type(part.trim(),y+(i-(parts.length-1)/2)*size*1.22,size,color));
  }
  type('R E W R I T E    H E R S T O R Y',144,38,accent);
  ctx.save();ctx.translate(600,455);
  for(let i=0;i<72;i++){
    ctx.rotate(Math.PI/36);
    ctx.fillStyle=accent;
    ctx.fillRect(-1,-249,2,i%3?18:42);
  }
  ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(0,0,188,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-146,-70);
  for(const [x,y] of [[-72,-22],[0,-112],[72,-22],[146,-70],[102,59],[-102,59]])ctx.lineTo(x,y);
  ctx.closePath();ctx.fill();
  ctx.fillRect(-102,78,204,11);
  ctx.fillStyle=base;
  for(let x=-80;x<=80;x+=40){ctx.beginPath();ctx.arc(x,33,7,0,Math.PI*2);ctx.fill()}
  ctx.restore();
  for(const x of [204,996]){star(x,450,28);star(x,355,9);star(x,545,9)}
  type(name.replace(' Of ',' of '),831,122);
  lines(draft.writing?draft.roles.toUpperCase():stories[chosen].tag,953,56,2,accent);
  star(600,1068,14);
  lines(draft.writing?draft.line.replace(/\s+/g,' '):byId('old-line').textContent,1202,55,3,cream);
  type('SIX     ✦     TAKE BACK OUR MICROPHONE',1390,36,accent);
  canvas.setAttribute('aria-label',name+' 海报 · '+(draft.writing?draft.roles+' · '+draft.line:stories[chosen].tag));
}
document.fonts.ready.then(drawPoster);
byId('save').onclick=async()=>{
  await document.fonts.ready;
  drawPoster();
  canvas.toBlob(blob=>{
    if(!blob){statusText.textContent='可长按海报或点击右键保存。';return;}
    const link=el('a');
    link.download='SIX-'+personIds[chosen+1]+'-Herstory.png';
    link.href=URL.createObjectURL(blob);
    document.body.append(link);
    link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    statusText.textContent='已生成 PNG 海报 · 1200 × 1500';
  },'image/png');
};
if(personIndex>0 && personIndex<=queens.length) {
  chooseQueen(personIndex-1,false);
  if(location.hash==='#voices') byId('voices').scrollIntoView({behavior:'instant'});
}
