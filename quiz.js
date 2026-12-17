'use strict';

// 每题末尾三位数字分别对应 A、B、C 所计分的王后，下标从 0 开始。
const questions = [
  ["聚会上，前奏一响，你会怎么做？","即兴编个搞怪舞步","窝在沙发上听歌","拉大家一起跳","134"],
  ["合租时，你最在意什么？","家务分得公平","生病时有人照应","各有自己的空间","023"],
  ["朋友受了委屈，你会先做什么？","帮忙理清来龙去脉","站出来替朋友说话","陪朋友把话说完","502"],
  ["旅行途中，你最想拍下什么？","朋友笑得最灿烂的一刻","藏着故事的老建筑","路边的搞笑招牌","451"],
  ["离上台只剩十分钟，大家还在争。你会怎么做？","拍板定方案","开个玩笑缓和气氛","挑最省事的办法","013"],
  ["哪句夸奖最让你开心？","“有你在，我就安心。”","“你一来，大家都嗨了！”","“这点我还真没想到。”","245"],
  ["暴雨打乱了旅行计划，你会怎么办？","留在酒店享受假期","查查附近的室内去处","等雨停了走原路线","350"],
  ["好友过生日，你最想送什么？","一段搞笑视频","一封手写长信","一场惊喜派对","124"],
  ["你的独唱临时换了人，你会怎么做？","去台下好好看场演出","找朋友说说心情","问清选人的标准","340"],
  ["周末突然空出一天，你最想做什么？","陪家人做顿饭","睡到自然醒","学一项新技能","235"],
  ["谢幕时，镜头突然对准你。你会怎么回应？","朝观众比心","郑重地鞠一躬","做个夸张的鬼脸","401"],
  ["如果能写一首安可曲，你想写什么？","我如何成为今天的自己","那些让人笑出声的糗事","一路陪我走来的人","512"]
];
const queens = [
  {
    "id": "aragon",
    "name": "凯瑟琳·阿拉贡",
    "short": "阿拉贡",
    "en": "Catherine of Aragon",
    "title": "坚定的捍卫者",
    "description": "自信、骄傲、有原则、责任感强。重视尊严与公平，不会为了迎合他人而轻易妥协。面对不公时，倾向于正面反抗。",
    "weakness": "固执，难以放下过去。",
    "value": "尊严与原则。",

    "song": "No Way",
    "summary": "遇到不公平的安排，你会站出来问个明白。别人还在犹豫时，你往往已经替大家说出了那句最难开口的话。"
  },
  {
    "id": "boleyn",
    "name": "安妮·博林",
    "short": "博林",
    "en": "Anne Boleyn",
    "title": "叛逆的冒险家",
    "description": "活泼、幽默、大胆、古灵精怪。喜欢打破常规，擅长用玩笑化解尴尬，不愿被规则和他人的期待束缚。",
    "weakness": "容易冲动，有时低估事情的后果。",
    "value": "个性与自由表达。",

    "song": "Don’t Lose Ur Head",
    "summary": "你总能在紧张的时刻找到笑点。和你在一起，排练里的小失误也可能变成全场最精彩的即兴表演。"
  },
  {
    "id": "seymour",
    "name": "简·西摩",
    "short": "西摩",
    "en": "Jane Seymour",
    "title": "温柔的守护者",
    "description": "真诚、细腻、忠诚、富有同理心。重视深厚的情感联系，外表温柔，内心却十分坚韧，拥有持久的情感力量。",
    "weakness": "容易为了维系关系而忽略自己的需求。",
    "value": "爱与承诺。",

    "song": "Heart of Stone",
    "summary": "你记得朋友随口说过的小事，也愿意陪对方把话说完。你让人安心的方式，是在需要的时候一直都在。"
  },
  {
    "id": "cleves",
    "name": "克里维斯的安娜",
    "short": "克里维斯",
    "en": "Anna of Cleves",
    "title": "独立的享乐家",
    "description": "洒脱、乐观、务实、自我接纳。不需要通过他人的认可证明自己的价值，善于将不利处境转化为机会，享受当下的生活。",
    "weakness": "有时可能过于随性，回避复杂的情感问题。",
    "value": "独立与快乐。",

    "song": "Get Down",
    "summary": "计划临时改变，你很快就能找到新乐趣。你珍惜自己的时间，也懂得给身边的人留出空间。"
  },
  {
    "id": "howard",
    "name": "凯瑟琳·霍华德",
    "short": "霍华德",
    "en": "Katherine Howard",
    "title": "热情的追梦者",
    "description": "浪漫、热情、敏感、富有感染力。渴望真诚的关注与理解，对世界抱有期待，外表活泼明亮，内心拥有丰富的情感。",
    "weakness": "容易过分在意他人的评价，有时难以表达自己的界限。",
    "value": "真诚与情感连接。",

    "song": "All You Wanna Do",
    "summary": "你喜欢把开心的时刻分享出去，也很在意彼此能不能说真心话。你精心准备的小惊喜，常让朋友觉得自己被放在心上。"
  },
  {
    "id": "parr",
    "name": "凯瑟琳·帕尔",
    "short": "帕尔",
    "en": "Catherine Parr",
    "title": "清醒的思想家",
    "description": "理性、独立、成熟、善于反思。拥有明确的自我意识，追求个人成长与精神自由，擅长跳出既有框架重新思考问题。",
    "weakness": "容易过度思考，有时习惯用理性处理情感。",
    "value": "自我实现与成长。",

    "song": "I Don’t Need Your Love",
    "summary": "遇到难题，你会先理清来龙去脉。你喜欢追问一件事对自己意味着什么，也愿意用自己的方式讲述这段经历。"
  }
];

const panel = document.getElementById('panel');
const profiles = document.getElementById('profiles');
const analysis = document.getElementById('analysis');
const instruction = document.getElementById('prompt');
const answers = [];
let pos = 0;

function focusStep() {
  panel.querySelector('#step-title').focus({preventScroll:true});
  window.scrollTo({top:0, behavior:'instant'});
}

function ask(focus = true) {
  instruction.hidden = false;
  profiles.hidden = true;
  analysis.replaceChildren();
  const [question, ...choices] = questions[pos];
  panel.innerHTML = `
    <div class="progress-line">
      <span>第 ${pos+1} / ${questions.length} 题</span>
      <progress aria-label="当前题号" max="${questions.length}" value="${pos+1}"></progress>
    </div>
    <h2 id="step-title" tabindex="-1">${question}</h2>
    <div role="group" aria-labelledby="step-title">
      ${choices.slice(0,3).map((text,i) => `
        <button class="answer" aria-pressed="${answers[pos]===i}">
          <b>${'ABC'[i]}</b>${text}
        </button>`).join('')}
    </div>
    <div class="quiz-actions">
      <button id="back" ${pos===0?'disabled':''}>上一题</button>
      <button class="cta" id="next" ${answers[pos]===undefined?'disabled':''}>
        ${pos===questions.length-1?'查看结果':'下一题'}<span aria-hidden="true"> →</span>
      </button>
    </div>`;
  const next = document.getElementById('next');
  const buttons = panel.querySelectorAll('.answer');
  buttons.forEach((button,i) => {
    button.onclick = () => {
      answers[pos] = i;
      buttons.forEach((item,j) => item.setAttribute('aria-pressed', i===j));
      next.disabled = false;
    };
  });
  document.getElementById('back').onclick = goBack;
  next.onclick = () => {
    if (answers[pos]===undefined) return;
    pos++;
    if (pos===questions.length) results();
    else ask();
  };
  if (focus) focusStep();
}

function goBack() {
  if (pos>0) {
    pos--;
    ask();
  }
}

function restart() {
  pos = 0;
  answers.length = 0;
  ask();
}

function score() {
  const points = queens.map(() => 0);
  answers.forEach((choice,i) => points[questions[i][4][choice]]++);
  return points;
}

function results() {
  const points = score();
  const order = queens.map((_,i) => i).sort((a,b) => points[b]-points[a]);
  const best = order.filter(i => points[i]===points[order[0]]);
  instruction.hidden = true;
  panel.innerHTML = `
    <h2 id="step-title" class="result-title" tabindex="-1">${best.length===1?'你最像这位王后':'你的并列匹配 · '+best.length+' 位王后'}</h2>
    ${best.map(i => {
      const q = queens[i];
      return `<section class="match ${q.id}">
        <h3 lang="en">${q.en}</h3>
        <strong>${q.name} · ${q.title}</strong>
        <p>${q.summary}</p>
        <a href="#profile-${q.id}">查看性格底色 ↓</a><span lang="en">♪ ${q.song}</span>
      </section>`;
    }).join('')}
    <h3>你的 ${questions.length} 次选择</h3>
    ${order.map(i => `<div class="meter ${queens[i].id}">
      <span>${queens[i].short}</span>
      <i><b style="width:${points[i]/6*100}%"></b></i>
      <span>${points[i]} 分</span></div>`).join('')}
    <small>每题计 1 分，每位王后最多可得 6 分。</small>
    <div class="quiz-actions">
      <button id="edit">返回修改</button>
      <button id="restart" class="cta">重新测试</button>
    </div>`;
  document.getElementById('edit').onclick = goBack;
  document.getElementById('restart').onclick = restart;
  analysis.innerHTML = queens.map((q,i) => `
    <article class="profile ${q.id}" id="profile-${q.id}">

      <div class="profile-copy">
        <h3 lang="en">0${i+1} · ${q.en}</h3>
        <h4>${q.name}——${q.title}</h4>
        <p>${q.description}</p>
        <p><strong>性格弱点</strong>　${q.weakness}</p>
        <p><strong>核心价值观</strong>　${q.value}</p>
      </div>
    </article>`).join('');
  profiles.hidden = false;
  focusStep();
}

document.getElementById('retry').onclick = restart;
window.addEventListener('beforeprint', () => {
  const table = questions.map(([text,a,b,c],i) =>
    `<tr><th>${i+1}. ${text}</th><td>□ ${a}</td><td>□ ${b}</td><td>□ ${c}</td></tr>`).join('');
  const key = questions.map((q,i) =>
    (i+1)+'题 '+[...q[4]].map(n=>Number(n)+1).join('/')).join('　');
  document.getElementById('printout').innerHTML = `
    <table><thead><tr><th>题目</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>${table}</tbody></table>
    <p>${queens.map((q,i) => (i+1)+'＝'+q.short).join('　')}</p>
    <p>${key}</p>
    <p>每题按 A、B、C 顺序查找对应角色，每选中一次计 1 分。得分最高的角色就是你的结果，同分并列。</p>`;
});
ask(false);
