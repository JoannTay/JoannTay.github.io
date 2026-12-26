// 配套卡：广告客户只看广告配套，品牌客户只看品牌配套。内容照价格表。
const PACKAGES = {
  ads: [
    { n: 'ADS ONLY', who: '已经有素材，只需要人帮忙投', p: 'RM600', u: '/ 月', li: ['3 个 Campaign', '广告设置', '每周广告分析'] },
    { n: '7-DAY TRIAL', who: '第一次试 Meta 广告', p: 'RM688', u: '/ 7 天', li: ['广告图 + 懒人包', '3 个 Campaign', '1 周广告分析'] },
    { n: 'STARTER', who: '持续投广告，定期更新素材', p: 'RM1,099', u: '/ 30 天', li: ['1 支影片 + 广告图 + 懒人包', '5 个 Campaign', '每周广告分析及汇报'], top: 1 }],
  brand: [
    { n: '基础方案', who: '精准曝光，获取第一批客户', p: 'RM1,299', o: 'RM1,999', li: ['广告图、Carousel、短视频各 1', '内容策略规划', '广告管理追踪'] },
    { n: '进阶方案', who: '稳定获客，建立品牌影响力', p: 'RM2,099', o: 'RM3,399', li: ['5 个 Content', '2 个月拍摄 1 次', '管理 FB / IG / 小红书'], top: 1 },
    { n: '高阶方案', who: '连锁店，打造长期增长系统', p: 'RM4,099', o: 'RM5,399', li: ['12 个 Content', '每月拍摄 1 次', 'Landing Page'] }]
};
// current：客户目前的配套，只标「目前」，不显示价钱（个别客户价钱可能不同）
function renderPackages(el, type, client, current) {
  el.innerHTML = PACKAGES[type].map(k => {
    const now = k.n === current, url = 'https://api.whatsapp.com/send/?phone=601139990357&text=' + encodeURIComponent(`你好，我是${client}，想了解 ${k.n}。`);
    return `<div class="pkg${k.top ? ' top' : ''}${now ? ' now' : ''}">${k.top ? '<span class="rib">推荐方案</span>' : ''}<h3>${k.n}</h3><p>${k.who}</p><div class="price">${now ? '<b class="cur">你目前的配套</b>' : `<b>${k.p}</b>${k.u ? ` <span>${k.u}</span>` : ''}${k.o ? ` <s>${k.o}</s>` : ''}`}</div><ul>${k.li.map(x => `<li>${x}</li>`).join('')}</ul>${now || !client ? '' : `<a class="btn" target="_blank" rel="noopener" href="${url}">WhatsApp 了解</a>`}</div>`;
  }).join('');
}
