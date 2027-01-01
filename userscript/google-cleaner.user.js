// ==UserScript==
// @name         Google 净化（整合版）
// @namespace    idp-stuff/loon-plugins
// @version      1.1.0
// @description  Google 搜索去广告整合：顶部/底部广告、Sponsored 赞助结果、购物广告、动态广告，移动端+网页端
// @author       idp-stuff（整合）
// @match        *://*.google.ad/*
// @match        *://google.ad/*
// @match        *://*.google.ae/*
// @match        *://google.ae/*
// @match        *://*.google.af/*
// @match        *://google.af/*
// @match        *://*.google.ag/*
// @match        *://google.ag/*
// @match        *://*.google.ai/*
// @match        *://google.ai/*
// @match        *://*.google.al/*
// @match        *://google.al/*
// @match        *://*.google.am/*
// @match        *://google.am/*
// @match        *://*.google.ao/*
// @match        *://google.ao/*
// @match        *://*.google.ar/*
// @match        *://google.ar/*
// @match        *://*.google.as/*
// @match        *://google.as/*
// @match        *://*.google.at/*
// @match        *://google.at/*
// @match        *://*.google.az/*
// @match        *://google.az/*
// @match        *://*.google.ba/*
// @match        *://google.ba/*
// @match        *://*.google.be/*
// @match        *://google.be/*
// @match        *://*.google.bf/*
// @match        *://google.bf/*
// @match        *://*.google.bg/*
// @match        *://google.bg/*
// @match        *://*.google.bh/*
// @match        *://google.bh/*
// @match        *://*.google.bi/*
// @match        *://google.bi/*
// @match        *://*.google.bj/*
// @match        *://google.bj/*
// @match        *://*.google.bn/*
// @match        *://google.bn/*
// @match        *://*.google.bo/*
// @match        *://google.bo/*
// @match        *://*.google.br/*
// @match        *://google.br/*
// @match        *://*.google.bs/*
// @match        *://google.bs/*
// @match        *://*.google.bt/*
// @match        *://google.bt/*
// @match        *://*.google.by/*
// @match        *://google.by/*
// @match        *://*.google.bz/*
// @match        *://google.bz/*
// @match        *://*.google.ca/*
// @match        *://google.ca/*
// @match        *://*.google.cat/*
// @match        *://google.cat/*
// @match        *://*.google.cd/*
// @match        *://google.cd/*
// @match        *://*.google.cf/*
// @match        *://google.cf/*
// @match        *://*.google.cg/*
// @match        *://google.cg/*
// @match        *://*.google.ch/*
// @match        *://google.ch/*
// @match        *://*.google.ci/*
// @match        *://google.ci/*
// @match        *://*.google.cl/*
// @match        *://google.cl/*
// @match        *://*.google.cm/*
// @match        *://google.cm/*
// @match        *://*.google.cn/*
// @match        *://google.cn/*
// @match        *://*.google.co/*
// @match        *://google.co/*
// @match        *://*.google.co.bw/*
// @match        *://google.co.bw/*
// @match        *://*.google.co.ck/*
// @match        *://google.co.ck/*
// @match        *://*.google.co.cr/*
// @match        *://google.co.cr/*
// @match        *://*.google.co.id/*
// @match        *://google.co.id/*
// @match        *://*.google.co.il/*
// @match        *://google.co.il/*
// @match        *://*.google.co.in/*
// @match        *://google.co.in/*
// @match        *://*.google.co.jp/*
// @match        *://google.co.jp/*
// @match        *://*.google.co.ke/*
// @match        *://google.co.ke/*
// @match        *://*.google.co.kr/*
// @match        *://google.co.kr/*
// @match        *://*.google.co.ls/*
// @match        *://google.co.ls/*
// @match        *://*.google.co.ma/*
// @match        *://google.co.ma/*
// @match        *://*.google.co.mz/*
// @match        *://google.co.mz/*
// @match        *://*.google.co.nz/*
// @match        *://google.co.nz/*
// @match        *://*.google.co.th/*
// @match        *://google.co.th/*
// @match        *://*.google.co.tz/*
// @match        *://google.co.tz/*
// @match        *://*.google.co.ug/*
// @match        *://google.co.ug/*
// @match        *://*.google.co.uk/*
// @match        *://google.co.uk/*
// @match        *://*.google.co.uz/*
// @match        *://google.co.uz/*
// @match        *://*.google.co.ve/*
// @match        *://google.co.ve/*
// @match        *://*.google.co.vi/*
// @match        *://google.co.vi/*
// @match        *://*.google.co.za/*
// @match        *://google.co.za/*
// @match        *://*.google.co.zm/*
// @match        *://google.co.zm/*
// @match        *://*.google.co.zw/*
// @match        *://google.co.zw/*
// @match        *://*.google.com/*
// @match        *://google.com/*
// @match        *://*.google.com.af/*
// @match        *://google.com.af/*
// @match        *://*.google.com.ag/*
// @match        *://google.com.ag/*
// @match        *://*.google.com.ai/*
// @match        *://google.com.ai/*
// @match        *://*.google.com.ar/*
// @match        *://google.com.ar/*
// @match        *://*.google.com.au/*
// @match        *://google.com.au/*
// @match        *://*.google.com.bd/*
// @match        *://google.com.bd/*
// @match        *://*.google.com.bh/*
// @match        *://google.com.bh/*
// @match        *://*.google.com.bn/*
// @match        *://google.com.bn/*
// @match        *://*.google.com.bo/*
// @match        *://google.com.bo/*
// @match        *://*.google.com.br/*
// @match        *://google.com.br/*
// @match        *://*.google.com.by/*
// @match        *://google.com.by/*
// @match        *://*.google.com.co/*
// @match        *://google.com.co/*
// @match        *://*.google.com.cu/*
// @match        *://google.com.cu/*
// @match        *://*.google.com.cy/*
// @match        *://google.com.cy/*
// @match        *://*.google.com.do/*
// @match        *://google.com.do/*
// @match        *://*.google.com.ec/*
// @match        *://google.com.ec/*
// @match        *://*.google.com.eg/*
// @match        *://google.com.eg/*
// @match        *://*.google.com.fj/*
// @match        *://google.com.fj/*
// @match        *://*.google.com.gh/*
// @match        *://google.com.gh/*
// @match        *://*.google.com.gi/*
// @match        *://google.com.gi/*
// @match        *://*.google.com.gt/*
// @match        *://google.com.gt/*
// @match        *://*.google.com.hk/*
// @match        *://google.com.hk/*
// @match        *://*.google.com.jm/*
// @match        *://google.com.jm/*
// @match        *://*.google.com.kh/*
// @match        *://google.com.kh/*
// @match        *://*.google.com.kw/*
// @match        *://google.com.kw/*
// @match        *://*.google.com.lb/*
// @match        *://google.com.lb/*
// @match        *://*.google.com.ly/*
// @match        *://google.com.ly/*
// @match        *://*.google.com.mm/*
// @match        *://google.com.mm/*
// @match        *://*.google.com.mt/*
// @match        *://google.com.mt/*
// @match        *://*.google.com.mx/*
// @match        *://google.com.mx/*
// @match        *://*.google.com.my/*
// @match        *://google.com.my/*
// @match        *://*.google.com.ng/*
// @match        *://google.com.ng/*
// @match        *://*.google.com.ni/*
// @match        *://google.com.ni/*
// @match        *://*.google.com.np/*
// @match        *://google.com.np/*
// @match        *://*.google.com.om/*
// @match        *://google.com.om/*
// @match        *://*.google.com.pa/*
// @match        *://google.com.pa/*
// @match        *://*.google.com.pe/*
// @match        *://google.com.pe/*
// @match        *://*.google.com.pg/*
// @match        *://google.com.pg/*
// @match        *://*.google.com.ph/*
// @match        *://google.com.ph/*
// @match        *://*.google.com.pk/*
// @match        *://google.com.pk/*
// @match        *://*.google.com.pr/*
// @match        *://google.com.pr/*
// @match        *://*.google.com.py/*
// @match        *://google.com.py/*
// @match        *://*.google.com.qa/*
// @match        *://google.com.qa/*
// @match        *://*.google.com.sa/*
// @match        *://google.com.sa/*
// @match        *://*.google.com.sb/*
// @match        *://google.com.sb/*
// @match        *://*.google.com.sg/*
// @match        *://google.com.sg/*
// @match        *://*.google.com.sv/*
// @match        *://google.com.sv/*
// @match        *://*.google.com.tj/*
// @match        *://google.com.tj/*
// @match        *://*.google.com.tr/*
// @match        *://google.com.tr/*
// @match        *://*.google.com.tw/*
// @match        *://google.com.tw/*
// @match        *://*.google.com.ua/*
// @match        *://google.com.ua/*
// @match        *://*.google.com.uy/*
// @match        *://google.com.uy/*
// @match        *://*.google.com.vn/*
// @match        *://google.com.vn/*
// @match        *://*.google.cr/*
// @match        *://google.cr/*
// @match        *://*.google.cu/*
// @match        *://google.cu/*
// @match        *://*.google.cv/*
// @match        *://google.cv/*
// @match        *://*.google.cy/*
// @match        *://google.cy/*
// @match        *://*.google.cz/*
// @match        *://google.cz/*
// @match        *://*.google.de/*
// @match        *://google.de/*
// @match        *://*.google.dj/*
// @match        *://google.dj/*
// @match        *://*.google.dk/*
// @match        *://google.dk/*
// @match        *://*.google.dm/*
// @match        *://google.dm/*
// @match        *://*.google.do/*
// @match        *://google.do/*
// @match        *://*.google.dz/*
// @match        *://google.dz/*
// @match        *://*.google.ec/*
// @match        *://google.ec/*
// @match        *://*.google.ee/*
// @match        *://google.ee/*
// @match        *://*.google.eg/*
// @match        *://google.eg/*
// @match        *://*.google.es/*
// @match        *://google.es/*
// @match        *://*.google.et/*
// @match        *://google.et/*
// @match        *://*.google.eu/*
// @match        *://google.eu/*
// @match        *://*.google.fi/*
// @match        *://google.fi/*
// @match        *://*.google.fj/*
// @match        *://google.fj/*
// @match        *://*.google.fm/*
// @match        *://google.fm/*
// @match        *://*.google.fr/*
// @match        *://google.fr/*
// @match        *://*.google.ga/*
// @match        *://google.ga/*
// @match        *://*.google.ge/*
// @match        *://google.ge/*
// @match        *://*.google.gg/*
// @match        *://google.gg/*
// @match        *://*.google.gh/*
// @match        *://google.gh/*
// @match        *://*.google.gl/*
// @match        *://google.gl/*
// @match        *://*.google.gm/*
// @match        *://google.gm/*
// @match        *://*.google.gr/*
// @match        *://google.gr/*
// @match        *://*.google.gt/*
// @match        *://google.gt/*
// @match        *://*.google.gy/*
// @match        *://google.gy/*
// @match        *://*.google.hk/*
// @match        *://google.hk/*
// @match        *://*.google.hn/*
// @match        *://google.hn/*
// @match        *://*.google.hr/*
// @match        *://google.hr/*
// @match        *://*.google.ht/*
// @match        *://google.ht/*
// @match        *://*.google.hu/*
// @match        *://google.hu/*
// @match        *://*.google.id/*
// @match        *://google.id/*
// @match        *://*.google.ie/*
// @match        *://google.ie/*
// @match        *://*.google.il/*
// @match        *://google.il/*
// @match        *://*.google.im/*
// @match        *://google.im/*
// @match        *://*.google.in/*
// @match        *://google.in/*
// @match        *://*.google.iq/*
// @match        *://google.iq/*
// @match        *://*.google.is/*
// @match        *://google.is/*
// @match        *://*.google.it/*
// @match        *://google.it/*
// @match        *://*.google.je/*
// @match        *://google.je/*
// @match        *://*.google.jm/*
// @match        *://google.jm/*
// @match        *://*.google.jo/*
// @match        *://google.jo/*
// @match        *://*.google.jp/*
// @match        *://google.jp/*
// @match        *://*.google.kg/*
// @match        *://google.kg/*
// @match        *://*.google.ki/*
// @match        *://google.ki/*
// @match        *://*.google.kn/*
// @match        *://google.kn/*
// @match        *://*.google.kp/*
// @match        *://google.kp/*
// @match        *://*.google.kr/*
// @match        *://google.kr/*
// @match        *://*.google.kw/*
// @match        *://google.kw/*
// @match        *://*.google.ky/*
// @match        *://google.ky/*
// @match        *://*.google.kz/*
// @match        *://google.kz/*
// @match        *://*.google.la/*
// @match        *://google.la/*
// @match        *://*.google.li/*
// @match        *://google.li/*
// @match        *://*.google.lk/*
// @match        *://google.lk/*
// @match        *://*.google.lt/*
// @match        *://google.lt/*
// @match        *://*.google.lu/*
// @match        *://google.lu/*
// @match        *://*.google.lv/*
// @match        *://google.lv/*
// @match        *://*.google.ly/*
// @match        *://google.ly/*
// @match        *://*.google.ma/*
// @match        *://google.ma/*
// @match        *://*.google.md/*
// @match        *://google.md/*
// @match        *://*.google.me/*
// @match        *://google.me/*
// @match        *://*.google.mg/*
// @match        *://google.mg/*
// @match        *://*.google.mk/*
// @match        *://google.mk/*
// @match        *://*.google.ml/*
// @match        *://google.ml/*
// @match        *://*.google.mm/*
// @match        *://google.mm/*
// @match        *://*.google.mn/*
// @match        *://google.mn/*
// @match        *://*.google.ms/*
// @match        *://google.ms/*
// @match        *://*.google.mt/*
// @match        *://google.mt/*
// @match        *://*.google.mu/*
// @match        *://google.mu/*
// @match        *://*.google.mv/*
// @match        *://google.mv/*
// @match        *://*.google.mw/*
// @match        *://google.mw/*
// @match        *://*.google.mx/*
// @match        *://google.mx/*
// @match        *://*.google.my/*
// @match        *://google.my/*
// @match        *://*.google.mz/*
// @match        *://google.mz/*
// @match        *://*.google.na/*
// @match        *://google.na/*
// @match        *://*.google.ne/*
// @match        *://google.ne/*
// @match        *://*.google.ng/*
// @match        *://google.ng/*
// @match        *://*.google.ni/*
// @match        *://google.ni/*
// @match        *://*.google.nl/*
// @match        *://google.nl/*
// @match        *://*.google.no/*
// @match        *://google.no/*
// @match        *://*.google.np/*
// @match        *://google.np/*
// @match        *://*.google.nr/*
// @match        *://google.nr/*
// @match        *://*.google.nu/*
// @match        *://google.nu/*
// @match        *://*.google.nz/*
// @match        *://google.nz/*
// @match        *://*.google.om/*
// @match        *://google.om/*
// @match        *://*.google.pa/*
// @match        *://google.pa/*
// @match        *://*.google.pe/*
// @match        *://google.pe/*
// @match        *://*.google.ph/*
// @match        *://google.ph/*
// @match        *://*.google.pk/*
// @match        *://google.pk/*
// @match        *://*.google.pl/*
// @match        *://google.pl/*
// @match        *://*.google.pn/*
// @match        *://google.pn/*
// @match        *://*.google.pr/*
// @match        *://google.pr/*
// @match        *://*.google.ps/*
// @match        *://google.ps/*
// @match        *://*.google.pt/*
// @match        *://google.pt/*
// @match        *://*.google.py/*
// @match        *://google.py/*
// @match        *://*.google.qa/*
// @match        *://google.qa/*
// @match        *://*.google.ro/*
// @match        *://google.ro/*
// @match        *://*.google.rs/*
// @match        *://google.rs/*
// @match        *://*.google.ru/*
// @match        *://google.ru/*
// @match        *://*.google.rw/*
// @match        *://google.rw/*
// @match        *://*.google.sa/*
// @match        *://google.sa/*
// @match        *://*.google.sb/*
// @match        *://google.sb/*
// @match        *://*.google.sc/*
// @match        *://google.sc/*
// @match        *://*.google.se/*
// @match        *://google.se/*
// @match        *://*.google.sg/*
// @match        *://google.sg/*
// @match        *://*.google.sh/*
// @match        *://google.sh/*
// @match        *://*.google.si/*
// @match        *://google.si/*
// @match        *://*.google.sk/*
// @match        *://google.sk/*
// @match        *://*.google.sl/*
// @match        *://google.sl/*
// @match        *://*.google.sm/*
// @match        *://google.sm/*
// @match        *://*.google.sn/*
// @match        *://google.sn/*
// @match        *://*.google.so/*
// @match        *://google.so/*
// @match        *://*.google.sr/*
// @match        *://google.sr/*
// @match        *://*.google.st/*
// @match        *://google.st/*
// @match        *://*.google.sv/*
// @match        *://google.sv/*
// @match        *://*.google.td/*
// @match        *://google.td/*
// @match        *://*.google.tg/*
// @match        *://google.tg/*
// @match        *://*.google.th/*
// @match        *://google.th/*
// @match        *://*.google.tj/*
// @match        *://google.tj/*
// @match        *://*.google.tk/*
// @match        *://google.tk/*
// @match        *://*.google.tl/*
// @match        *://google.tl/*
// @match        *://*.google.tm/*
// @match        *://google.tm/*
// @match        *://*.google.tn/*
// @match        *://google.tn/*
// @match        *://*.google.to/*
// @match        *://google.to/*
// @match        *://*.google.tr/*
// @match        *://google.tr/*
// @match        *://*.google.tt/*
// @match        *://google.tt/*
// @match        *://*.google.tw/*
// @match        *://google.tw/*
// @match        *://*.google.tz/*
// @match        *://google.tz/*
// @match        *://*.google.ua/*
// @match        *://google.ua/*
// @match        *://*.google.ug/*
// @match        *://google.ug/*
// @match        *://*.google.uk/*
// @match        *://google.uk/*
// @match        *://*.google.us/*
// @match        *://google.us/*
// @match        *://*.google.uy/*
// @match        *://google.uy/*
// @match        *://*.google.uz/*
// @match        *://google.uz/*
// @match        *://*.google.vc/*
// @match        *://google.vc/*
// @match        *://*.google.ve/*
// @match        *://google.ve/*
// @match        *://*.google.vg/*
// @match        *://google.vg/*
// @match        *://*.google.vi/*
// @match        *://google.vi/*
// @match        *://*.google.vn/*
// @match        *://google.vn/*
// @match        *://*.google.vu/*
// @match        *://google.vu/*
// @match        *://*.google.ws/*
// @match        *://google.ws/*
// @match        *://*.google.za/*
// @match        *://google.za/*
// @match        *://*.google.zm/*
// @match        *://google.zm/*
// @match        *://*.google.zw/*
// @match        *://google.zw/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

/*
 * 整合来源（署名纯文本，无作者/推广链接）：
 * - Google去广告 405978 (BennieNiu, MIT) #tads 移除，改进为判空+底部+动态
 * - Google NoAds 433954 (FFA) #bottomads/#tvcap
 * - Google Search No Sponsors 462047 (Z3r0CooL, Apache-2.0)
 * - Google Search: Remove Sponsored Results 550006 (GooglyBlox, MIT) 选择器组
 * - Hide Google Sponsored Ads (uEierd) 530127 (Drewby123, MIT)
 * - Google Search Ad Blocker 507402 (MIT) .ads-ad
 * - Google Search Sponsored Products 526452 (Pnda, MIT) .pla-unit aclk 链接
 * - Auto-Collapse Google Sponsored Results 560794 (Steve, MIT) vbIt3d 容器
 * - Google Search: Hide Sponsored Results 586313 (Steve Chambers, MIT) 自动点 Hide sponsored
 * - Google: Auto-hide Ads 561173 (MIT) 顶部广告块
 * - Google - Without sponsor links 522132 (jimonthebarn, MIT)
 * - Google Sponsored Results Remover 596007 (Emrah ÇALIŞKAN, MIT) data-text-ad
 * - Google Ads & Sign-in Prompt Hider 604168 (Gabe Tovar, MIT) 仅取广告部分
 * 未整合（激进/无关）：#rhs 右侧栏整删（会删知识面板）、时间筛选按钮、
 *   登录/同意弹窗自动点击、YouTube/AdSense 网页广告（Loon Advertising 规则已覆盖）
 */
(function () {
  'use strict';
  if (!/(^|\.)google\./.test(location.hostname)) return;

  // 直接移除的广告容器（去重后）
  var AD_SELECTORS = [
    '#tads',            // 顶部广告
    '#bottomads',       // 底部广告
    '#tvcap',           // 顶部购物/视频广告条
    '#tadsb',
    '[data-text-ad="1"]',
    '[data-text-ad]',
    '.uEierd',          // Sponsored 结果容器
    '.Yu2Dnd',
    '.PLy5Wb',
    '.ads-ad',
    'div[jscontroller="tY2w9d"].vbIt3d',
    '.vbIt3d',
    '[role="region"][aria-label="Ads"]',
    '.GUyUUb[data-vcap="1"]',
    'span.U3A9Ac.qV8iec',
    '.commercial-unit-mobile-top',   // 移动端顶部购物广告
    '.commercial-unit-desktop-top',
    '.cu-container',
    '.pla-unit',                     // 购物广告单元（移动/网页）
    '[data-pla="1"]'
  ].join(',');

  var LABELS = ['sponsored', 'sponsored results', 'ad', 'ads',
    '赞助商广告', '赞助内容', '广告', '贊助商廣告', '贊助內容', '廣告'];

  function clean(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(AD_SELECTORS).forEach(function (el) { el.remove(); });

    // 购物广告单元里带 aclk 跟踪的链接
    scope.querySelectorAll('a[href*="/aclk?"], a[href*="aclk?"]').forEach(function (a) {
      var unit = a.closest('.pla-unit, .uEierd, [data-text-ad], g-inner-card, .cu-container'); if (unit) unit.remove();
    });

    // 按 Sponsored/广告 标签定位（只删标签所在的结果容器，不碰自然结果）
    scope.querySelectorAll('span, div').forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || '').trim().toLowerCase();
      if (LABELS.indexOf(t) === -1) return;
      var box = el.closest('.uEierd, .Yu2Dnd, .PLy5Wb, [data-text-ad], .MjjYud, .xpd, .mnr-c, g-card');
      if (box && box.querySelector('a[href*="aclk?"], [data-text-ad], .uEierd')) box.remove();
    });

    // 自动点官方 Hide sponsored results 折叠按钮
    scope.querySelectorAll('span').forEach(function (span) {
      var t = (span.textContent || '').trim();
      if (t !== 'Hide sponsored results' && t !== '隐藏赞助商结果' && t !== '隱藏贊助商結果') return;
      if (span.dataset.gcClicked) return;
      var btn = span.closest('.ZFiwCf') || span.closest('[role="button"]') || span.parentElement;
      if (btn) { span.dataset.gcClicked = '1'; btn.click(); }
    });
  }

  clean(document);
  var timer = null;
  var observer = new MutationObserver(function () {
    if (timer) return;
    timer = setTimeout(function () { timer = null; clean(document); }, 300);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
