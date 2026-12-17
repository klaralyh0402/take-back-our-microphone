'use strict';
const queens = [
  ['Catherine Of Aragon','阿拉贡的凯瑟琳','#ffd273','No Way · 金色','强劲的流行舞曲。反复的拒绝把她在婚姻中的立场推到台前。','C'],
  ['Anne Boleyn','安妮·博林','#a5eb78','Don’t Lose Ur Head · 绿色','俏皮的流行摇滚。口语、玩笑和轻快节拍让她的叙述带着危险的反差。','D'],
  ['Jane Seymour','简·西摩','#e3dbf2','Heart of Stone · 银白','以渐强的人声展开的抒情歌。石头的意象反复出现，表达她对承诺的坚持。','E'],
  ['Anne Of Cleves','克莱夫斯的安妮','#ff8a86','Get Down · 红色','低音鲜明的嘻哈舞曲。她把婚姻解除后的财富和自主唱成一场庆祝。','F'],
  ['Katherine Howard','凯瑟琳·霍华德','#ff9dcc','All You Wanna Do · 粉色','轻快的流行副歌反复回归，叙述也逐步揭开关系中的操控和伤害。','G'],
  ['Catherine Parr','凯瑟琳·帕尔','#8ed6ff','I Don’t Need Your Love · 蓝色','带有 R&B 色彩的抒情歌。她从私人感情唱到自己的作品和选择。','H']
];
const group = ['SIX the Musical','六位王后','#f0aef7','概念与剧情'];
const henry = ['Henry VIII','亨利八世','#e4c197','都铎历史'];

const people = [group, ...queens, henry];
const personIds = ['six','aragon','boleyn','seymour','cleves','howard','parr','henry'];
const params = new URLSearchParams(location.search);
const personIndex = Math.max(0,personIds.indexOf(params.get('person')));
const byId = id => document.getElementById(id);
const el = (tag,value,cls) => {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (cls) element.className = cls;
  return element;
};

function photo(file,label,cls) {
  const img=el('img',null,cls);
  img.src='photos/'+encodeURIComponent(file);
  img.alt=label;
  return img;
}
function fileFor(person) {
  if(person===group) return 'Six.jpeg';
  if(person===henry) return 'Henry 8th.jpeg';
  if(person===queens[0]) return 'Catherine Of Aragon_Musical.webp';
  return person[0]+'_Musical.jpeg';
}

function searchUrl(word,offset=0) {
  return 'index.html?q='+encodeURIComponent(word)+(offset?'&at='+offset:'')+'#search';
}
function profileUrl(person) {
  return 'person.html?person='+personIds[people.indexOf(person)];
}
function castUrl(index) {
  return 'index.html?person='+personIds[index]+'#cast';
}
