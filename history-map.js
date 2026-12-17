'use strict';

const greenwich = {
  name: '格林尼治宫', english: 'Greenwich Palace', coords: [-0.005, 51.484],
  pinOffset: [35, -5],
  meta: '1491 年 6 月 28 日 · 亨利八世出生地',
  detail: '亨利八世出生时，泰晤士河畔的这座王宫名为普拉森提亚宫（Palace of Placentia）。他的父母亨利七世和约克的伊丽莎白后来在原址重建了格林尼治宫。亨利八世的两个女儿玛丽一世和伊丽莎白一世也出生在这里。如今，旧皇家海军学院坐落在王宫旧址上。',
  sources: [
    ['旧皇家海军学院 · 都铎王室', 'https://ornc.org/our-history/greenwich-palace/the-tudors/'],
    ['格林尼治皇家博物馆 · 宫殿沿革', 'https://www.rmg.co.uk/stories/royal-history/history-queens-house'],
    ['旧皇家海军学院 · 王宫遗址', 'https://ornc.org/news/major-archaeological-finds-at-greenwich-uncover-lost-royal-palace/']
  ]
};

const places = [
  {
    name: '希弗城堡', english: 'Hever Castle', coords: [0.114, 51.187],
    meta: '安妮·博林 · 克莱夫斯的安妮',
    detail: '安妮·博林在希弗城堡度过童年。克莱夫斯的安妮与亨利八世的婚姻被宣告无效后，获得了在此居住的权利。她在 1554 年给玛丽一世的信中提到自己当时就在希弗。',
    sources: [['希弗城堡', 'https://www.hevercastle.co.uk/news/anne-of-cleves-hever-castle/'], ['博林家族', 'https://www.hevercastle.co.uk/news/hever-castle-and-the-boleyns/']]
  },
  {
    name: '汉普顿宫', english: 'Hampton Court Palace', coords: [-0.337, 51.403], pinOffset: [-32, 16],
    meta: '1537 年 · 1543 年',
    detail: '1537 年，简·西摩在这里生下未来的爱德华六世，并于十二天后在宫中去世。1543 年，凯瑟琳·帕尔在汉普顿宫与亨利八世成婚。',
    sources: [['简·西摩', 'https://www.hrp.org.uk/hampton-court-palace/history-and-stories/jane-seymour/'], ['都铎王室婚礼', 'https://www.hrp.org.uk/blog/tudor-royal-wedding-traditions-how-henry-viii-and-his-family-said-i-do/']]
  },
  {
    name: '伦敦塔', english: 'Tower of London', coords: [-0.076, 51.508], pinOffset: [-10, -34],
    meta: '1536 年 · 1542 年',
    detail: '安妮·博林于 1536 年在伦敦塔被处决。六年后，凯瑟琳·霍华德也在这里被处决。',
    sources: [['都铎宫廷', 'https://www.hrp.org.uk/hampton-court-palace/history-and-stories/the-royal-court-in-the-tudor-period/']]
  },
  {
    name: '彼得伯勒大教堂', english: 'Peterborough Cathedral', coords: [-0.239, 52.572], pinOffset: [24, -18],
    meta: '1536 年 · 阿拉贡的凯瑟琳',
    detail: '阿拉贡的凯瑟琳于 1536 年在金博尔顿城堡去世，随后安葬于当时的彼得伯勒修道院。她的墓今天仍在大教堂内。',
    sources: [['彼得伯勒大教堂', 'https://peterborough-cathedral.org.uk/about/history/katharine-of-aragon/']]
  },
  {
    name: '苏德利城堡', english: 'Sudeley Castle', coords: [-1.963, 51.946],
    meta: '1548 年 · 凯瑟琳·帕尔',
    detail: '凯瑟琳·帕尔人生最后一段时间住在苏德利城堡，并于 1548 年在此去世。她安葬在城堡内的圣玛丽教堂。',
    sources: [['苏德利城堡', 'https://sudeleycastle.co.uk/history']]
  },
  greenwich
];

const photos = [
  ['hever', 'Hever Castle 2014 06 20 1.jpg', 'Christoph Matthias Siebenborn', '3.0'],
  ['hampton', 'Exterior of Hampton Court Palace, Tudor section.jpg', 'APK', '4.0'],
  ['tower', 'Exterior of Tower of London.jpg', 'SkyRose18', 'CC0'],
  ['peter', 'Peterborough facade.JPG', 'TTaylor', '公有领域'],
  ['sudeley', 'Sudeley Castle.jpg', 'Jason Ballard', '2.0'],
  ['greenwich', 'Wyngaerde London - The Palace at Greenwich.jpg', 'Antony van den Wyngaerde', '公有领域', '约 1554 年 · 格林尼治宫速写']
];
const greenwichSite = ['greenwich-site', "Old Royal Naval College and Queen's House, Greenwich - 2021-10-30.jpg", 'The wub', 'BY-SA 4.0', '2021 年 · 旧皇家海军学院'];
function picturesFor(index) {
  return places[index] === greenwich ? [photos[index], greenwichSite] : [photos[index]];
}
function showVenue(index) {
  const images = picturesFor(index);
  const venue = byId('venue');
  venue.classList.toggle('comparison', images.length > 1);
  venue.replaceChildren(...images.map(photo => venueFigure(photo, places[index].name)));
}
function venueFigure([id, file, author, version, caption], name) {
  const figure = make('figure');
  const full = make('a', null, 'full-image');
  const img = make('img');
  img.src = 'maps/places/' + id + '.jpg';
  img.alt = caption || name + '实景';
  full.href = img.src;
  full.target = '_blank';
  full.rel = 'noopener';
  full.setAttribute('aria-label', '查看大图 · ' + img.alt);
  full.append(img);
  const source = make('a', author);
  source.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replaceAll(' ', '_'));
  const license = make('a', version);
  if (version === 'CC0') license.href = 'https://creativecommons.org/publicdomain/zero/1.0/';
  else if (version === '公有领域') license.href = source.href;
  else if (version === 'BY-SA 4.0') {
    license.textContent = 'CC BY-SA 4.0';
    license.href = 'https://creativecommons.org/licenses/by-sa/4.0/';
  }
  else {
    license.textContent = 'CC BY ' + version;
    license.href = 'https://creativecommons.org/licenses/by/' + version + '/';
  }
  const credit = make('figcaption');
  if (caption) credit.append(make('strong', caption));
  credit.append(source, ' · ', license);
  figure.append(full, credit);
  return figure;
}
const portraits = ['Catherine Of Aragon.jpg', 'Anne Boleyn.jpg', 'Jane Seymour.jpg',
  'Anne Of Cleves.jpg', 'Katherine Howard.jpg', 'Catherine Parr.jpg', 'Henry 8th.jpeg'];
const people = [
  {
    name: '阿拉贡的凯瑟琳', english: 'Catherine of Aragon',
    country: '卡斯蒂利亚王冠领地（今西班牙）', birth: '埃纳雷斯堡（Alcalá de Henares）', coords: [-3.364, 40.482],
    sources: [['彼得伯勒大教堂', 'https://peterborough-cathedral.org.uk/about/history/katharine-of-aragon/']]
  },
  {
    name: '安妮·博林', english: 'Anne Boleyn',
    country: '英格兰王国', birth: '可能为诺福克郡布利克林庄园', coords: [1.234, 52.811], approximate: true,
    detail: '出生地点没有定论。布利克林庄园是常见说法，家族也与肯特郡的希弗城堡有关。',
    sources: [['希弗城堡年表', 'https://www.hevercastle.co.uk/visit/hever-castle/timelines/anne-boleyn-timeline/'], ['剑桥大学出版社', 'https://assets.cambridge.org/97805214/06772/excerpt/9780521406772_excerpt.pdf']]
  },
  {
    name: '简·西摩', english: 'Jane Seymour',
    country: '英格兰王国', birth: '可能为威尔特郡沃尔夫庄园（Wolf Hall）', coords: [-1.627, 51.353], approximate: true,
    sources: [['《牛津国家人物传记词典》', 'https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/579325652']]
  },
  {
    name: '克莱夫斯的安妮', english: 'Anne of Cleves',
    country: '神圣罗马帝国于利希－贝格公国（今德国）', birth: '杜塞尔多夫（Düsseldorf）', coords: [6.773, 51.227],
    sources: [['威斯敏斯特教堂', 'https://www.westminster-abbey.org/abbey-commemorations/royals/anne-of-cleves-4th-wife-of-henry-viii'], ['Historic Royal Palaces', 'https://www.hrp.org.uk/hampton-court-palace/history-and-stories/anne-of-cleves/']]
  },
  {
    name: '凯瑟琳·霍华德', english: 'Katherine Howard',
    country: '英格兰王国', birth: '可能为伦敦兰贝斯（Lambeth）', coords: [-0.119, 51.495], approximate: true,
    detail: '兰贝斯既是她童年生活过的地方，也是传记研究提出的一种可能出生地。',
    sources: [['Conor Byrne 的传记研究', 'https://www.tudorsociety.com/katherine-howard/'], ['Historic Royal Palaces', 'https://www.hrp.org.uk/hampton-court-palace/history-and-stories/catherine-howard/']]
  },
  {
    name: '凯瑟琳·帕尔', english: 'Catherine Parr',
    country: '英格兰王国', birth: '未确定，可能在伦敦或白金汉郡',
    detail: '她的家族与肯德尔关系密切。现有资料对具体出生地点并无定论。',
    sources: [['坎布里亚郡历史信托', 'https://www.cumbriacountyhistory.org.uk/cumbrias-queen-background-kendal']]
  },
  {
    name: '亨利八世', english: 'Henry VIII',
    country: '英格兰王国', birth: '格林尼治宫（Greenwich Palace）', coords: greenwich.coords,
    sources: [['英国王室', 'https://www.royal.uk/henry-viii'], ['格林尼治皇家博物馆', 'https://www.rmg.co.uk/stories/royal-history/facts-about-henry-viii']]
  }
];

const views = {
  england: {west: -7.5, east: 4.8, south: 49.7, north: 54.45, label: '英格兰'},
  europe: {west: -20, east: 42, south: 34, north: 65, label: '欧洲'}
};
const byId = id => document.getElementById(id);
const switchButtons = [...document.querySelectorAll('.map-switch button')];
const pins = byId('map-pins');
const list = byId('map-list');
let layer = 'places';
let listButtons = [];
let placePins = [];

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function position(node, coords, view, offset = [0, 0]) {
  const [lon, lat] = coords;
  node.style.left = 100 * (lon - view.west) / (view.east - view.west) + '%';
  node.style.top = 100 * (view.north - lat) / (view.north - view.south) + '%';
  // Keep clustered London labels separated even when the map shrinks.
  node.style.marginLeft = offset[0] + 'px';
  node.style.marginTop = offset[1] + 'px';
}

function showMap(name) {
  const view = views[name];
  const image = byId('map-background');
  const uri = 'maps/' + name + '.svg';
  if (image.getAttribute('src') !== uri) image.src = uri;
  image.alt = view.label + '及周边海岸线示意图';
  byId('map-geography').textContent = view.label;
  return view;
}

function select(index) {
  const isPlaces = layer === 'places';
  const entry = (isPlaces ? places : people)[index];
  listButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  placePins.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));

  const option = listButtons[index].parentElement;
  const bounds = list.getBoundingClientRect();
  const item = option.getBoundingClientRect();
  if (item.top < bounds.top || item.bottom > bounds.bottom || item.left < bounds.left || item.right > bounds.right) {
    list.scrollBy({top: item.top - bounds.top + (item.height - bounds.height) / 2,
      left: item.left - bounds.left + (item.width - bounds.width) / 2});
  }
  if (!isPlaces) {
    const view = showMap(entry.country === '英格兰王国' ? 'england' : 'europe');
    pins.replaceChildren();
    if (entry.coords) {
      const pin = make('span', null, entry.approximate ? 'map-dot is-approximate' : 'map-dot');
      pin.title = entry.birth;
      position(pin, entry.coords, view);
      pins.append(pin);
    }
  }

  const panel = byId('map-detail');
  panel.replaceChildren(make('p', entry.english, 'eyebrow'), make('h2', entry.name));
  if (isPlaces) {
    showVenue(index);
    panel.append(make('p', entry.meta, 'map-entry-meta'));
  } else {
    panel.append(make('p', '所属国家或地区 · ' + entry.country, 'map-entry-meta'),
      make('p', '出生地 · ' + entry.birth));
  }
  if (entry.detail) panel.append(make('p', entry.detail));
  const sources = make('p', '资料来源 · ');
  for (const [name, url] of entry.sources) {
    const link = make('a', name);
    link.href = url;
    sources.append(link);
  }
  panel.append(sources);
}

function setLayer(next) {
  layer = next;
  const isPlaces = next === 'places';
  byId('venue').hidden = !isPlaces;
  document.querySelector('.map-layout').classList.toggle('with-photo', isPlaces);
  list.classList.toggle('people-list', !isPlaces);
  const entries = isPlaces ? places : people;
  switchButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layer === next)));
  byId('map-list-title').textContent = isPlaces ? '六处地点' : '七位人物';
  byId('map-list-note').textContent = isPlaces ? '点击地图标记或地点列表查看事件。' : '滑动选择人物，虚线圆点表示可能地点。';
  list.replaceChildren();
  pins.replaceChildren();
  placePins = [];
  listButtons = entries.map((entry, index) => {
    const item = make('li');
    const button = make('button');
    button.type = 'button';
    if (!isPlaces) {
      const portrait = make('span',null,'map-face');
      const id = ['aragon','anne','jane','cleves','howard','parr','h8'][index];
      portrait.append(portraitImage(id,'photos/' + portraits[index]));
      button.append(portrait);
    }
    const label = make('span', isPlaces ? (index + 1) + ' · ' + entry.name : entry.name);
    label.append(make('small', entry.english));
    button.append(label);
    button.onclick = () => select(index);
    button.onkeydown = event => {
      const delta = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      const target = (index + delta + entries.length) % entries.length;
      listButtons[target].focus({preventScroll:true});
      select(target);
    };
    item.append(button);
    list.append(item);
    return button;
  });
  if (isPlaces) {
    const view = showMap('england');
    placePins = places.map((entry, index) => {
      const pin = make('button', null, 'map-pin');
      pin.type = 'button';
      pin.title = entry.name;
      pin.setAttribute('aria-label', '查看' + entry.name);
      pin.append(make('span', String(index + 1)));
      position(pin, entry.coords, view, entry.pinOffset);
      if (entry.pinOffset) {
        const anchor = make('span', null, 'map-dot is-anchor');
        anchor.setAttribute('aria-hidden', 'true');
        position(anchor, entry.coords, view);
        const [dx, dy] = entry.pinOffset;
        anchor.style.setProperty('--length', Math.hypot(dx,dy) + 'px');
        anchor.style.setProperty('--angle', Math.atan2(dy,dx) + 'rad');
        pins.append(anchor);
      }
      pin.onclick = () => select(index);
      pins.append(pin);
      return pin;
    });
  }
  select(0);
}

switchButtons.forEach(button => button.addEventListener('click', () => setLayer(button.dataset.layer)));
setLayer('places');
