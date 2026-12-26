(() => {
  const $ = id => document.getElementById(id), W = HW.weeks, w = W[W.length - 1], p = W[W.length - 2];
  const rm = n => n == null ? '—' : 'RM' + n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const d = s => { const [, m, x] = s.split('-'); return `${+m}/${+x}`; };
  const range = x => `${d(x.start)}–${d(x.end)}`;
  $('h1').innerHTML = `上周有 <em>${w.leads} 个人</em>看了广告来问你`;
  $('lead').textContent = `${range(w)}。年底很多商家一起投广告，价格通常会比平时高，这是常见的情况。1 月我们建议换一批新内容。`;
  $('nums').innerHTML = [['询问', w.leads, `前一周 ${p.leads}`], ['花费', rm(w.spend), `前一周 ${rm(p.spend)}`], ['每个询问', rm(w.cpl), `前一周 ${rm(p.cpl)}`]]
    .map(([a, b, c]) => `<div><span>${a}</span><strong>${b}</strong><small>${c}</small></div>`).join('');
  // 广告
  const best = HW.ads.filter(a => a.leads > 2).sort((a, b) => a.cpl - b.cpl)[0];
  $('adlist').innerHTML = HW.ads.map(a => {
    const t = a === best ? ['ok', '上周最好'] : a.leads <= 2 ? ['', '上周较少，继续观察'] : a.rising ? ['warn', '1 月建议更新'] : null;
    return `<div class="ad">${a.img ? `<img src="../assets/hw/${a.img}" alt="" width="64" height="64">` : `<div class="ph">${a.title.split(" · ")[1]}</div>`}<div><b>${a.title}</b><small>花费 ${rm(a.spend)}</small>${t ? `<br><span class="tag ${t[0]}">${t[1]}</span>` : ''}</div><div class="r"><strong>${a.leads} 个询问</strong><small>每个 ${rm(a.cpl)}</small></div></div>`;
  }).join('');
  $('reach').textContent = `另外有 ${w.reachAds} 条曝光广告，上周花了 ${rm(w.reachSpend)}，作用是让更多人看到你，不算询问。`;
  $('keep').onclick = e => { e.target.textContent = '已选：先继续投（demo 不会送出）'; e.target.disabled = true; };
  // 图表：两张各一个指标，不用双轴
  function chart(id, key, type) {
    const box = $(id), w0 = 460, h0 = 214, top = 24, bot = 184, n = W.length, step = w0 / n, max = Math.max(...W.map(x => x[key])) * 1.08;
    const X = i => step * (i + .5), Y = v => bot - (bot - top) * v / max, lab = v => key === 'cpl' ? v.toFixed(2) : v;
    let s = `<line x1="0" x2="${w0}" y1="${bot}" y2="${bot}" stroke="#D5DDEE"/>`;
    if (type === 'bar') W.forEach((x, i) => { const y = Y(x[key]), b = 24; s += `<path d="M${X(i) - b / 2} ${bot}V${y + 4}q0-4 4-4h${b - 8}q4 0 4 4V${bot}z" fill="${i === n - 1 ? '#2563EB' : '#93B4F6'}"/><text class="v" x="${X(i)}" y="${y - 7}" text-anchor="middle">${x[key]}</text>`; });
    else {
      s += `<polyline points="${W.map((x, i) => X(i) + ',' + Y(x[key])).join(' ')}" fill="none" stroke="#2563EB" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const lo = W.reduce((a, x, i) => x[key] < W[a][key] ? i : a, 0);
      W.forEach((x, i) => { s += `<circle cx="${X(i)}" cy="${Y(x[key])}" r="4.5" fill="#2563EB" stroke="#fff" stroke-width="2"/>`; if (i === lo || i === n - 1 || i === 0) s += `<text class="v" x="${X(i)}" y="${Y(x[key]) + (i === lo ? 22 : -12)}" text-anchor="middle">${lab(x[key])}</text>`; });
    }
    W.forEach((x, i) => { s += `<text x="${X(i)}" y="${bot + 19}" text-anchor="middle">${d(x.start)}</text>`; });
    W.forEach((x, i) => { s += `<rect class="hit" tabindex="0" role="img" aria-label="${range(x)}，${x.leads} 个询问，每个 ${rm(x.cpl)}" data-i="${i}" x="${step * i}" y="0" width="${step}" height="${h0}" rx="6"/>`; });
    box.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 ${w0} ${h0}">${s}</svg><div class="tip"></div>`);
    const tip = box.querySelector('.tip'), svg = box.querySelector('svg');
    const show = e => { const i = e.target.dataset && e.target.dataset.i; if (i == null) return; const x = W[i], k = svg.clientWidth / w0;
      tip.innerHTML = `${range(x)}<br>${x.leads} 个询问 · 每个 ${rm(x.cpl)}<br>花费 ${rm(x.spend)}`; tip.style.opacity = 1;
      const half = tip.offsetWidth / 2; tip.style.left = Math.min(Math.max(svg.offsetLeft + X(+i) * k, half + 6), box.clientWidth - half - 6) + 'px'; tip.style.top = svg.offsetTop + Math.max(Y(x[key]) * k - 16, 30) + 'px'; };
    svg.addEventListener('pointerover', show); svg.addEventListener('focusin', show); svg.addEventListener('click', show);
    svg.addEventListener('pointerleave', () => tip.style.opacity = 0); svg.addEventListener('focusout', () => tip.style.opacity = 0);
  }
  chart('c1', 'leads', 'bar'); chart('c2', 'cpl', 'line');
  // 周报
  const name = n => (HW.ads.find(a => a.name === n) || {}).title || ({ 'VID WB CN': '拉电 · 华文影片（旧）', 'IMG CN 2.0': '新店拉电 · 华文图', 'VID CN NOV': '找电工 · 华文影片' })[n] || n;
  $('weeks').innerHTML = [...W].reverse().map((x, i) => `<details${i ? '' : ' open'}${i > 1 ? ' hidden' : ''}><summary><b>${range(x)}</b><span>${x.leads} 个询问 · 每个 ${rm(x.cpl)}</span></summary><div class="scroll"><table><thead><tr><th>广告</th><th class="n">询问</th><th class="n">花费</th><th class="n">每个询问</th></tr></thead><tbody>${x.ads.map(a => `<tr><td>${name(a.name)}</td><td class="n">${a.leads}</td><td class="n">${rm(a.spend)}</td><td class="n">${rm(a.cpl)}</td></tr>`).join('')}</tbody></table></div></details>`).join('');
  const old = [...document.querySelectorAll('#weeks details[hidden]')];
  $('more').textContent = `查看更多（还有 ${old.length} 周）`;
  $('more').onclick = () => { old.forEach(x => x.hidden = false); $('more').hidden = true; old[0].querySelector('summary').focus(); };
  // 交素材：demo 只在这个浏览器里预览，不上传
  let files = [];
  $('file').onchange = e => { files = [...e.target.files]; $('uperr').textContent = '';
    $('picked').replaceChildren(...files.map(f => { const v = f.type.startsWith('video'), m = document.createElement(v ? 'video' : 'img'); m.src = URL.createObjectURL(f); if (v) { m.muted = true; m.preload = 'metadata'; } else m.alt = f.name; return m; })); };
  $('upform').onsubmit = e => { e.preventDefault();
    if (!files.length) { $('uperr').textContent = '还没选照片或影片。'; return; }
    const n = files.filter(f => f.type.startsWith('video')).length, m = files.length - n, row = document.createElement('div');
    row.innerHTML = '<span>刚刚</span><span><span></span><br><span class="tag">已收到，等我们检查</span> <span class="eg">示例</span></span>';
    row.children[1].firstChild.textContent = ($('memo').value.trim() || '没有写说明') + '，' + [m && `照片 ${m} 张`, n && `影片 ${n} 支`].filter(Boolean).join('、');
    $('uplog').prepend(row); files = []; e.target.reset(); $('picked').replaceChildren(); };
  // 目录高亮
  const links = [...document.querySelectorAll('nav.tabs a')], secs = links.map(a => document.querySelector(a.hash));
  const mark = () => { let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 120) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k)); };
  addEventListener('scroll', mark, { passive: true }); mark();
})();
