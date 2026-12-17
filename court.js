'use strict';
(() => {
  const records = new Map(courtRoster.map(([id,zh,en,note,img,bio,file]) =>
    [id, {id,zh,en,note,img,bio,file,links:[]}]));
  for (const {a,b,type,fromA,fromB} of courtLinks) {
    records.get(a).links.push({id:b, label:fromA, type});
    records.get(b).links.push({id:a, label:fromB, type});
  }
  const graph = byId('constellation');
  const directory = byId('person-options');
  const search = byId('person-search');
  const back = byId('court-back');
  const palette = {'亲属':'#b9d9ff', '婚姻':'#ffcf80', '宫廷':'#e3adff', '继位':'#9ce0c7'};
  const trail = [];
  let current, type, page;
  function avatar(person) {
    const box = el('span',null,'cameo');
    box.append(portraitImage(person.id,person.img));
    if (person.img.endsWith('.svg')) box.title = '示意剪影';
    return box;
  }
  function action(text,fn,cls) {
    const control=el('button',text,cls);
    control.type='button';
    control.onclick=fn;
    return control;
  }
  function listPeople() {
    const keyword = search.value.trim().toLowerCase().replace(/\s|·/g,'').replace(/^katherine/,'catherine');
    const matches = [...records.values()].filter(p=>
      (p.zh+p.en).toLowerCase().replace(/\s|·/g,'').replace('katherine','catherine').includes(keyword));
    byId('directory-count').textContent = '人物名录 · '+matches.length+' 人';
    directory.replaceChildren(...matches.map(p=>{
      const button=action(null,()=>choose(p.id));
      button.dataset.id=p.id;
      button.setAttribute('aria-pressed',String(current===p.id));
      const name=el('span',p.zh);
      name.append(el('small',p.en));
      button.append(avatar(p),name);
      return button;
    }));
    if (!matches.length) directory.append(el('p','没有找到相关人物'));
    directory.scrollTop=0;
    directory.scrollLeft=0;
  }
  search.oninput=listPeople;
  search.onkeydown=event=>{
    if (event.key==='Enter') directory.querySelector('button')?.click();
  };
  function source(name,url) {
    const link=el('a',name);
    link.href=url;
    link.target='_blank';
    link.rel='noopener';
    return link;
  }
  // Keep close relatives near one another, with the Tudor line in the middle.
  const rows = [
    'arbella douglas margaret james4 e4 woodville valois owen jasper beaufort richmond',
    'darnley scots james5 guise york h7 arthur aragon isabella ferdinand joanna',
    'james walsingham cecil essex tudor brandon baby mary philip charles drake',
    'raleigh robert liz ed grey frances hgrey guildford dudley kgrey mgrey',
    'mb george anne jane fitzroy h8 wolsey more cranmer wyatt holbein',
    'boleyn elhow rochford edsey tomsey parr howard cleves cromwell john maria',
    'norfolk eh joyce johnsey margery marysey culpeper dereham agnes william',
    'louis anneparr maud tparr willparr latimer burgh'
  ];
  const overview=document.querySelector('.overview-switch');
  const individual=byId('individual');
  function mode(all){
    if(allVisible===all)return;
    allVisible=all;
    if(!all && type!=='全部' && !records.get(current).links.some(edge=>edge.type===type))type='全部';
    page=0;
    render();
  }
  overview.onclick=()=>mode(true);
  individual.onclick=()=>mode(false);
  let allVisible=false;
  function showAll() {
    const area=el('div',null,'network-canvas');
    const coords=new Map();
    rows.forEach((row,y)=>{
      const members=row.split(' ');
      members.forEach((id,x)=>{
        coords.set(id,[(x+(11-members.length)/2)*146+78+(y%2?20:0),y*114+46]);
      });
    });
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('aria-hidden','true');
    area.append(svg);
    const nodes=new Map();
    const edges=[];
    for (const {a,b,type:key} of courtLinks) {
      if (type!=='全部' && type!==key) continue;
      const [x1,y1]=coords.get(a),[x2,y2]=coords.get(b);
      const curve=document.createElementNS(svg.namespaceURI,'path');
      const bend=Math.min(86,Math.hypot(x1-x2,y1-y2)*.18);
      const dx=Math.abs(x2-x1)>Math.abs(y2-y1)?0:bend;
      curve.setAttribute('d','M'+x1+' '+y1+' Q'+((x1+x2)/2+dx)+' '+((y1+y2)/2+bend-dx)+' '+x2+' '+y2);
      curve.setAttribute('stroke',palette[key]);
      svg.append(curve);
      edges.push({a,b,curve});
    }
    function highlight(id) {
      const connected=new Set([id]);
      edges.forEach(({a,b,curve})=>{
        const on=a===id||b===id;
        curve.style.opacity=on?1:.13;
        curve.style.strokeWidth=on?2:1;
        if (on) { connected.add(a); connected.add(b); }
      });
      nodes.forEach((node,key)=>node.classList.toggle('dim',!connected.has(key)));
    }
    for(const [id,[x,y]] of coords) {
      const person=records.get(id);
      const node=action(null,()=>choose(id),'overview-person');
      node.title=person.en;
      node.style.left=x+'px';
      node.style.top=y+'px';
      node.setAttribute('aria-current',String(id===current));
      node.append(avatar(person),el('span',person.zh));
      node.onpointerenter=node.onfocus=()=>highlight(id);
      node.onpointerleave=node.onblur=()=>highlight(current);
      area.append(node);
      nodes.set(id,node);
    }
    graph.replaceChildren(area);
    highlight(current);
    const [cx,cy]=coords.get(current);
    let scale=1;
    function zoom(value) {
      scale=value;
      area.style.zoom=value;
      graph.scrollLeft=cx*scale-graph.clientWidth/2;
      graph.scrollTop=cy*scale-graph.clientHeight/2;
    }
    const fit=()=>zoom(Math.min(graph.clientWidth/area.offsetWidth,graph.clientHeight/area.offsetHeight));
    byId('pages').replaceChildren(action('缩小',()=>zoom(Math.max(.18,scale*.78))),action('适应窗口',fit),
      action('放大',()=>zoom(Math.min(1.7,scale*1.35))),action('定位人物',()=>zoom(1)));
    byId('notes').replaceChildren(el('p','滚动查看全网，点击头像展开个人关系。彩色连线对应上方的关系类型。'));
    fit();
  }
  function choose(id,remember=true) {
    allVisible=false;
    if (remember && current!==id) trail.push({current,type,page});
    current=id;
    type='全部';
    page=0;
    render();
  }
  back.onclick=()=>{
    if (!trail.length) return;
    allVisible=false;
    ({current,type,page}=trail.pop());
    render();
  };

  function render() {
    const person=records.get(current);
    const grouped=new Map();
    for (const edge of person.links) {
      if (type!=='全部' && edge.type!==type) continue;
      if (grouped.has(edge.id)) {
        const other=grouped.get(edge.id);
        other.more=edge.type+' · '+edge.label;
      } else grouped.set(edge.id,{...edge});
    }
    const entries=[...grouped.values()];
    const pageCount=Math.ceil(entries.length/6);
    const visible=entries.slice(page*6,page*6+6);
    back.disabled=!trail.length;
    byId('families').replaceChildren(...['全部',...Object.keys(palette)].map(key=>{
      const filter=action(key,()=>{type=key;page=0;render();});
      filter.disabled=!allVisible && key!=='全部' && !person.links.some(edge=>edge.type===key);
      filter.setAttribute('aria-pressed',String(key===type));
      filter.style.setProperty('--line',palette[key]||'#fff1d6');
      return filter;
    }));
    graph.classList.toggle('all-nodes',allVisible);
    overview.setAttribute('aria-pressed',String(allVisible));
    individual.setAttribute('aria-pressed',String(!allVisible));
    if (allVisible) return showAll();
    const center=el('div',null,'focus-person');
    center.append(avatar(person),el('strong',person.zh),el('small',person.en));
    const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
    lines.setAttribute('aria-hidden','true');
    graph.replaceChildren(lines,center);
    const positions = [
      [],[[50,15]],[[16,50],[84,50]],[[50,15],[83,74],[17,74]],
      [[22,18],[78,18],[78,82],[22,82]],
      [[50,14],[84,38],[73,82],[27,82],[16,38]],
      [[29,15],[71,15],[84,50],[71,85],[29,85],[16,50]]
    ][visible.length];
    visible.forEach(({id,label,type,more},i)=>{
      const next=records.get(id);
      const node=action(null,()=>choose(id),'relation');
      node.title=next.en+' · '+type+(more?' / '+more:'');
      node.style.setProperty('--line',palette[type]);
      node.style.left=positions[i][0]+'%';
      node.style.top=positions[i][1]+'%';
      node.append(avatar(next),el('span',next.zh),el('small',label));
      const line=document.createElementNS(lines.namespaceURI,'line');
      for (const [k,v] of Object.entries({x1:'50%',y1:'50%',x2:node.style.left,y2:node.style.top,stroke:palette[type]}))
        line.setAttribute(k,v);
      lines.append(line);
      graph.append(node);
    });
    const pages=byId('pages');
    pages.replaceChildren();
    if (pageCount>1) {
      const cycle=n=>{page=(page+n+pageCount)%pageCount;render();};
      pages.append(action('上一组',()=>cycle(-1)),el('span',(page+1)+' / '+pageCount),action('下一组',()=>cycle(1)));
    } else pages.append(el('span','点击头像，继续查看人物关系'));
    const note=byId('notes');
    const label=el('h2',person.zh);
    label.append(el('small',person.en));
    note.replaceChildren(label,el('p',person.note),source('人物资料','https://en.wikipedia.org/wiki/'+person.bio));
    if (person.file) note.append(source('肖像来源','https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(person.file.replaceAll(' ','_'))));
    else if (person.img.endsWith('.svg')) note.append(el('span','示意剪影'));
    const index=current==='h8'?7:wives.indexOf(current)+1;
    if(index){
      const profile=el('a','人物详情 ↗','open-profile');
      profile.href=profileUrl(people[index])+'&from=court';
      note.append(profile);
    }
    for (const option of directory.querySelectorAll('button')) {
      const chosen=option.dataset.id===current;
      option.setAttribute('aria-pressed',String(chosen));
      if (chosen) {
        const a=directory.getBoundingClientRect(), b=option.getBoundingClientRect();
        if (b.top<a.top||b.bottom>a.bottom) directory.scrollTop+=b.top-a.top+(b.height-a.height)/2;
        if (b.left<a.left||b.right>a.right) directory.scrollLeft+=b.left-a.left+(b.width-a.width)/2;
      }
    }
    if (document.activeElement===document.body) {
      center.tabIndex=-1;
      center.focus({preventScroll:true});
    }
  }
  byId('return-link').href=castUrl(personIndex);
  listPeople();
  choose(wives[personIndex-1]||'h8',false);
})();
