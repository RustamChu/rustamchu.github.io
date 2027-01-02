/* поиск по вики, фильтр вещей, подсказки. Правится в portfolio_plays/wiki/src */
(() => {
  const $ = s => document.querySelector(s), low = s => s.toLowerCase().replace(/ё/g, 'е');
  const menu = $('.menu'), narrow = matchMedia('(max-width:900px)'), fold = () => menu.open = !narrow.matches; fold(); narrow.addEventListener('change', fold);
  /* слово без окончания: «вещи», «вещей» и «вещь» находят одно и то же */
  const stem = w => /^ог(онь|онё|оне|ня|ню|не)/.test(w) ? 'огн' : w.length > 4 ? w.replace(/(ями|ами|иях|ого|его|ому|ему|ыми|ими|ией|ов|ев|ей|ой|ий|ый|ая|яя|ое|ее|ые|ие|ую|юю|ом|ем|ам|ям|ах|ях|ых|их|ью|[аеиоуыьэюя])$/, '') : w.length === 4 ? w.replace(/[аеиоуыьюя]$/, '') : w;
  const q = $('#q'), hits = $('#hits'); let list = [], on = -1, wait;
  const load = () => window.WIKI ? Promise.resolve() : wait ||= new Promise(ok => { const s = document.createElement('script'); s.src = q.dataset.src; s.onload = ok; s.onerror = () => { wait = null; hits.textContent = ''; const p = document.createElement('p'); p.className = 'no'; p.textContent = 'Поиск не загрузился. Проверьте связь и попробуйте ещё раз.'; hits.append(p); }; document.head.append(s); });
  const show = () => {
    const words = low(q.value).split(/[^a-zа-я0-9]+/).filter(w => w.length > 1).map(stem); on = -1; hits.textContent = ''; if (!words.length) return;
    list = window.WIKI.map(e => { const t = ' ' + low(e[0]), x = ' ' + low(e[3]); let n = 0; for (const w of words) { const s = t.startsWith(' ' + w) ? 9 : t.includes(' ' + w) ? 7 : t.includes(w) && w.length > 3 ? 4 : x.includes(' ' + w) ? 2 : x.includes(w) && w.length > 4 ? 1 : 0; if (!s) return null; n += s; } return [n - t.length / 100, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 12).map(x => x[1]);
    if (!list.length) { const p = document.createElement('p'); p.className = 'no'; p.textContent = 'Такого в вики нет. Попробуйте другое слово.'; hits.append(p); }
    for (const e of list) { const a = document.createElement('a'), d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('small'), p = document.createElement('p'); a.href = e[1]; b.textContent = e[0]; s.textContent = e[2]; b.append(s); p.textContent = e[3]; d.append(b, p); if (e[4] >= 0) { const i = document.createElement('i'); i.className = 'pic'; i.style.cssText = `--x:${e[4] % 24};--y:${e[4] / 24 | 0}`; a.append(i); } a.append(d); hits.append(a); }
  };
  q.addEventListener('focus', load); q.addEventListener('input', () => load().then(show));
  q.addEventListener('keydown', e => { const a = [...hits.querySelectorAll('a')]; if (e.key === 'Escape') { hits.textContent = ''; return; } if (!a.length || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); a[on]?.classList.remove('on'); on = (on + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a[on].classList.add('on'); a[on].scrollIntoView({ block: 'nearest' }); });
  q.form.addEventListener('submit', e => { e.preventDefault(); load().then(() => { show(); const a = hits.querySelectorAll('a'); (a[Math.max(0, on)])?.click(); }); });
  addEventListener('click', e => { if (!e.target.closest('.find') || e.target.closest('#hits a')) hits.textContent = ''; });
  const ask = new URLSearchParams(location.search).get('q'); if (ask) { q.value = ask; load().then(show); }
  /* фильтр на странице вещей и врагов */
  const f = $('#sift'); if (f) f.addEventListener('input', () => { const w = low(f.value).split(/\s+/).filter(Boolean).map(stem); document.querySelectorAll('.cards').forEach(g => { let n = 0; g.querySelectorAll('.card').forEach(c => { const t = low(c.textContent); c.hidden = !w.every(x => t.includes(x)); n += !c.hidden; }); const h = g.previousElementSibling; g.hidden = !n; for (let p = h; p && !p.matches('.cards,.sift,.jump'); p = p.previousElementSibling) p.hidden = !n; }); $('#none').hidden = !!document.querySelector('.card:not([hidden])'); });
  /* подсказки под плюсом */
  const sp = $('#spoil'), set = () => document.querySelectorAll('.hint').forEach(d => d.open = sp.checked);
  if (sp) { try { sp.checked = localStorage.getItem('oz_spoil') === '1'; } catch (e) {} if (sp.checked) set(); sp.addEventListener('change', () => { set(); try { localStorage.setItem('oz_spoil', sp.checked ? '1' : '0'); } catch (e) {} }); }
})();
