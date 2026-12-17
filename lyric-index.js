'use strict';
const {rows}=globalThis.six;
const stop = new Set("a an the to and or but if as in on at for of it is are be been being was were am that this there here these those with from into by off out up down over about so than then what when where how who which why do does did have has had could can will would should shall may might must not no i me my mine myself you your yours yourself he him his himself she her hers herself we us our ours ourselves they them their theirs themselves all some any just like oh yeah ooh ah na la hey i'm you're it's don't didn't can't won't i've i'd i'll that's we're he's she's ain't isn't aren't wasn't weren't couldn't wouldn't let's you'll you've got get gonna wanna one two now really know cause 'cause".split(' '));
const normalize = text => text.toLowerCase().replace(/[’‘]/g,"'");
const tokenize = text => [...text.matchAll(/[a-z]+(?:['’‘][a-z]+)*/gi)].map(match=>({word:normalize(match[0]),start:match.index,end:match.index+match[0].length}));
function alignLyrics(text,tokens) {
  const surface=tokenize(text);
  const endings={m:'be',re:'be',ve:'have',ll:'will',d:'would',s:'be'};
  const expanded=surface.flatMap(token=>{
    const [base,suffix]=token.word.split("'");
    const parts=token.word.endsWith("n't")
      ? [({ca:'can',wo:'will',sha:'shall',ai:'be'})[base.slice(0,-1)]??base.slice(0,-1),'not']
      : endings[suffix] ? [base,endings[suffix]]
      : token.word==='gonna' ? ['go','to']
      : token.word==='wanna' ? ['want','to']
      : [token.word];
    return parts.map(word=>({word,token}));
  });
  const table=Array.from({length:expanded.length+1},()=>Array(tokens.length+1).fill(0));
  const cost=(a,b)=>a===b ? 0 : a.slice(0,3)===b.slice(0,3) ? 0.4 : 1;
  for(let i=0;i<=expanded.length;i++) table[i][0]=i;
  for(let j=0;j<=tokens.length;j++) table[0][j]=j;
  for(let i=1;i<=expanded.length;i++) for(let j=1;j<=tokens.length;j++) {
    table[i][j]=Math.min(table[i-1][j]+1,table[i][j-1]+1,
      table[i-1][j-1]+cost(expanded[i-1].word,tokens[j-1].word));
  }
  const aligned=Array(tokens.length).fill(null);
  let i=expanded.length,j=tokens.length;
  while(i&&j) {
    if(table[i][j]===table[i-1][j-1]+cost(expanded[i-1].word,tokens[j-1].word)) {
      aligned[--j]=expanded[--i].token;
    } else if(table[i][j]===table[i-1][j]+1) i--;
    else j--;
  }
  return aligned;
}
const indexed = rows.map(row=>{
  const tokens=tokenize(row.lemma);
  return {...row,tokens,aligned:alignLyrics(row.text,tokens)};
});
