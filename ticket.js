'use strict';
(() => {
  const get = id => document.getElementById('ticket-' + id);
  const art = get('art'), ink = get('ink'), ctx = ink.getContext('2d');
  const fields = get('fields'), dialog = get('dialog');
  const save = get('save'), status = get('status');
  const font = getComputedStyle(fields).fontFamily;
  // Bounds in the original 2014 × 781 ticket. Use the same boxes for editing and printing.
  const boxes = [
    ['name',    1304,  80, 525, 68],
    ['venue',   1304, 205, 525, 67],
    ['date',    1304, 325, 238, 66],
    ['time',    1631, 325, 198, 66],
    ['section', 1304, 442, 238, 68],
    ['seat',    1631, 442, 198, 68],
    ['message', 1304, 571, 525, 172]
  ];
  for (const [id,x,y,w,h] of boxes) {
    const style = get(id).parentElement.style;
    style.setProperty('--x', x/ink.width*100+'%');
    style.setProperty('--y', y/ink.height*100+'%');
    style.setProperty('--w', w/ink.width*100+'%');
    style.setProperty('--h', h/ink.height*100+'%');
  }

  // One set of fields serves both the printed stub and the larger touch editor.
  function openEditor() {
    get('editor').append(fields);
    dialog.showModal();
  }
  get('edit').onclick = get('enlarge').onclick = openEditor;
  get('close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => get('stub').append(fields));

  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', {granularity:'word'}) : null;
  function wrap(text,width) {
    const lines = [];
    for (const paragraph of text.split('\n')) {
      let line = '';
      const words = segmenter ? Array.from(segmenter.segment(paragraph), token => token.segment)
                              : Array.from(paragraph);
      for (const word of words) {
        if (ctx.measureText(line + word).width > width && line) {
          lines.push(line.trimEnd());
          line = '';
        }
        if (!line && !word.trim()) continue;
        if (ctx.measureText(word).width <= width) {
          line += word;
        } else {
          for (const char of word) {
            if (ctx.measureText(line + char).width > width) {
              lines.push(line);
              line = '';
            }
            line += char;
          }
        }
      }
      lines.push(line.trimEnd());
    }
    return lines;
  }

  let savedURL, saving = false, revision = 0;
  function render() {
    ctx.clearRect(0,0,ink.width,ink.height);
    ctx.fillStyle = '#311343';
    ctx.textBaseline = 'middle';
    let fits = true;
    for (const [id,x,y,w,h] of boxes) {
      const text = get(id).value.trim();
      if (!text) continue;
      const width = w - 24;
      const message = id === 'message';
      let size = message ? 36 : 42;
      let lines = [text];
      if (message) {
        for (; size >= 16; size -= 2) {
          ctx.font = size+'px '+font;
          lines = wrap(text,width);
          if (lines.length * size * 1.22 <= h-8) break;
        }
        if (size < 16) fits = false;
      } else {
        ctx.font = size+'px '+font;
        size = Math.min(size, Math.floor(size * width / ctx.measureText(text).width));
      }
      ctx.font = Math.max(16,size)+'px '+font;
      const step = Math.max(16,size)*1.22;
      const first = message ? y+7+step/2 : y+h/2+2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x,y,w,h);
      ctx.clip();
      lines.forEach((line,i) => ctx.fillText(line,x+12,first+i*step,width));
      ctx.restore();
    }
    const warning = fits ? '' : '留言行数较多，请减少换行或缩短留言后再保存。';
    get('message').setCustomValidity(warning);
    status.textContent = warning || (saving ? '正在生成票根…' : '');
    save.disabled = saving || !fits;
    return fits;
  }

  fields.addEventListener('input', () => {
    revision++;
    if (savedURL) URL.revokeObjectURL(savedURL);
    savedURL = null;
    render();
  });
  document.fonts.ready.then(render);
  get('done').onclick = () => {
    if (get('message').reportValidity()) dialog.close();
  };

  // Browsers isolate file:// images from canvas export. Only load the bundled
  // data URL on local saves; a hosted site uses the original same-origin PNG.
  async function printableArt() {
    if (location.protocol === 'file:' && !art.src.startsWith('data:')) {
      await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = 'photos/ticket-local.js';
        script.onload = () => { script.remove(); resolve(); };
        script.onerror = () => { script.remove(); reject(new Error('Ticket asset unavailable')); };
        document.head.append(script);
      });
    }
    await art.decode();
  }

  save.addEventListener('click', async () => {
    if (saving) return;
    const version = revision;
    saving = save.disabled = true;
    status.textContent = '正在生成票根…';
    try {
      await Promise.all([printableArt(),document.fonts.ready]);
      if (version !== revision || !render()) return;
      const card = document.createElement('canvas');
      card.width = ink.width;
      card.height = ink.height;
      const print = card.getContext('2d');
      print.drawImage(art,0,0);
      print.drawImage(ink,0,0);
      const png = await new Promise(resolve => card.toBlob(resolve,'image/png'));
      if (version !== revision) return;
      if (!png) throw new Error('PNG encoding failed');
      if (savedURL) URL.revokeObjectURL(savedURL);
      savedURL = URL.createObjectURL(png);
      const download = document.createElement('a');
      download.href = savedURL;
      download.download = 'SIX-Ticket.png';
      download.textContent = '重新下载';
      const preview = document.createElement('a');
      preview.href = savedURL;
      preview.target = '_blank';
      preview.rel = 'noopener';
      preview.textContent = '查看图片';
      status.replaceChildren('票根已生成 · ',preview,' · ',download);
      download.click();
    } catch (error) {
      status.textContent = '票根图片生成失败，请检查图片文件后重试。';
      console.error(error);
    } finally {
      saving = false;
      save.disabled = !get('message').validity.valid;
      if (version !== revision) render();
    }
  });
})();
