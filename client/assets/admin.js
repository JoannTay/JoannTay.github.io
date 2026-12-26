(() => {
  const $ = id => document.getElementById(id), w = HW.weeks[HW.weeks.length - 1], t = HW.trend;
  const rm = n => 'RM' + n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const todo = [
    ['核对转账', '示例客户 B · STARTER RM1,099，客户说已转账', '确认收到'],
    ['发 1 月 invoice', '宏伟 1/1 续期，12/29 前要发出去', '看过，寄出'],
    ['审上周周报', '示例客户 A · 12/14–12/20', '看过，放上去'],
    ['建议宏伟 1 月更新内容', `近 3 周每个询问 ${rm(t.recent)}，之前 4 周 ${rm(t.before)}，高 ${Math.round(t.change * 100)}%。建议单图、懒人包、影片一起更新`, '发建议给客户'],
    ['客户交了新素材', '示例客户 A · 照片 6 张，等你们检查', '检查过，安排投放']];
  const draw = () => { $('cnt').textContent = `${todo.length} 件事`;
    $('todo').innerHTML = todo.length ? todo.map((x, i) => `<div><span><b>${x[0]}</b><small>${x[1]}</small></span><button class="btn" data-i="${i}">${x[2]}</button></div>`).join('') : '<p class="note" style="padding:14px 0">今天都处理完了。</p>'; };
  $('todo').onclick = e => { const i = e.target.dataset.i; if (i != null) { todo.splice(+i, 1); draw(); } }; draw();
  const C = [
    { n: '宏伟电气', s: '真实数据', p: '纯广告投放', g: '广告', st: '投放中', l: w.leads, c: rm(w.cpl), d: '1/1', k: ['warn', '建议更新内容'], h: 'hongwei/' },
    { n: '示例客户 A', s: '美容院', p: '进阶方案', g: '品牌', st: '待客户确认', l: 41, c: 'RM13.20', d: '1/8', k: ['ok', '正常'] },
    { n: '示例客户 B', s: '咖啡馆', p: 'STARTER', g: '广告', st: '投放中', l: 26, c: 'RM9.80', d: '12/28', k: ['warn', '等核对转账'] },
    { n: '示例客户 C', s: '补习中心', p: '高阶方案', g: '品牌', st: '制作中', l: 58, c: 'RM11.40', d: '1/15', k: ['ok', '正常'] },
    { n: '示例客户 D', s: '装修公司', p: '7-DAY TRIAL', g: '广告', st: '试跑第 4 天', l: 7, c: 'RM31.50', d: '12/30', k: ['bad', '太贵，要处理'] },
    { n: '示例客户 E', s: '宠物店', p: '基础方案', g: '品牌', st: '策划书', l: null, c: '—', d: '1/20', k: ['', '还没投放'] }];
  let f = '全部';
  const list = () => {
    $('filters').innerHTML = [['全部', '全部'], ['广告', '广告配套'], ['品牌', '品牌配套']].map(([k, v]) => `<button data-f="${k}" aria-pressed="${k === f}">${v} ${k === '全部' ? C.length : C.filter(c => c.g === k).length}</button>`).join('');
    $('cl').innerHTML = C.filter(c => f === '全部' || c.g === f).map(c => `<tr${c.h ? ` data-href="${c.h}"` : ''}><td><b>${c.h ? `<a href="${c.h}">${c.n}</a>` : c.n}</b><small>${c.s}</small></td><td data-l="配套" class="w">${c.p}</td><td data-l="做到" class="w">${c.st}</td><td class="n w" data-l="近 7 天询问">${c.l ?? '—'}</td><td class="n w" data-l="每个询问">${c.c}</td><td class="n w" data-l="续期">${c.d}</td><td class="s"><span class="tag ${c.k[0]}">${c.k[1]}</span></td></tr>`).join(''); };
  $('filters').onclick = e => { if (e.target.dataset.f) { f = e.target.dataset.f; list(); } };
  $('cl').onclick = e => { const r = e.target.closest('tr[data-href]'); if (r) location.href = r.dataset.href; }; list();
  const T = (t, rows) => `<div><h3>${t}</h3><table><tbody>${rows.map(r => `<tr><td><b>${r[0]}</b><br><small style="color:var(--mut);font-size:14px">${r[2]}</small></td><td class="n"><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div>`;
  $('pk').innerHTML = T('广告配套', [['ADS ONLY（LITE）', 'RM600 / 月', '最多 3 个 campaign，客户自己有素材'], ['7-DAY TRIAL', 'RM688 / 7 天', '最多 3 个 campaign，含广告图和懒人包'], ['STARTER', 'RM1,099 / 30 天', '5 个 campaign，含 1 支影片、广告图、懒人包']])
    + T('品牌配套', [['基础方案', 'RM1,299', '广告图、Carousel、短视频各 1'], ['进阶方案', 'RM2,099', '5 个 content，两个月拍摄 1 次'], ['高阶方案', 'RM4,099', '12 个 content，每月拍摄 1 次，含 Landing Page']]);
})();
