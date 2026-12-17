'use strict';
// Position each face in a square relative to the top of its source painting.
const portraitPositions = {
  h8:[2.2,52,18], aragon:[1.55,47,28], anne:[1.3,41,36], jane:[1.45,43,38],
  cleves:[1.6,50,27], howard:[1.55,54,32], parr:[1.85,46,28], h7:[1.3,50,54],
  york:[1.7,49,34], ed:[2.8,69,35], grey:[2.35,49,23], mary:[2.1,49,27],
  liz:[1.9,46,24], arthur:[1.4,57,42], tudor:[1.5,43,40], fitzroy:[1.45,50,37],
  beaufort:[1.7,48,41], valois:[1.9,55,33], woodville:[1.5,52,33],
  isabella:[1.3,41,45], ferdinand:[3.5,50,32], joanna:[1.55,51,39],
  charles:[1.2,53,44], philip:[3.5,49,20], boleyn:[1.25,53,33], mb:[1.45,47,40],
  george:[1.55,55,43], norfolk:[1.85,49,31], edsey:[1.2,45,42], tomsey:[1.35,47,35],
  william:[1.65,48,38], willparr:[1.55,50,39], wolsey:[1.7,47,32], cromwell:[1.75,57,34],
  cranmer:[2.3,61,42], more:[1.8,56,36], wyatt:[1.25,55,45], dudley:[1.6,49,42],
  robert:[1.8,53,28], cecil:[1.6,48,49], walsingham:[1.8,46,30], essex:[1.9,47,26],
  raleigh:[1.55,52,41], drake:[1.8,54,33], brandon:[1.85,50,27], frances:[2.55,49,46],
  hgrey:[1.75,54,30], kgrey:[1.3,48,39], james4:[1.23,44,42], james5:[1.25,52,48],
  guise:[1.25,46,45], douglas:[2.3,46,24], darnley:[2.2,50,26], arbella:[1.45,49,45],
  james:[3.1,46,32]
};
function portraitImage(id,src) {
  const img=document.createElement('img');
  img.src=src;
  img.alt='';
  const [scale,x,y]=portraitPositions[id]||[1,50,50];
  img.style.objectPosition='50% 0';
  img.style.transformOrigin=x+'% '+y+'%';
  img.style.transform='translate('+(50-x)+'%,'+(50-y)+'%) scale('+scale+')';
  return img;
}
