// ==UserScript==
// @name         Google 净化（整合版）
// @namespace    idp-stuff/loon-plugins
// @version      1.0.0
// @description  Google 搜索去广告整合：顶部/底部广告、Sponsored 赞助结果、购物广告、动态广告，移动端+网页端
// @author       idp-stuff（整合）
// @match        *://*.google.com/*
// @match        *://google.com/*
// @match        *://*.google.com.hk/*
// @match        *://*.google.co.jp/*
// @match        *://*.google.co.kr/*
// @match        *://*.google.com.tw/*
// @match        *://*.google.com.sg/*
// @match        *://*.google.co.uk/*
// @match        *://*.google.de/*
// @match        *://*.google.fr/*
// @match        *://*.google.ca/*
// @match        *://*.google.com.au/*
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
    'span.U3A9Ac.qV8iec'
  ].join(',');

  var LABELS = ['sponsored', 'sponsored results', 'ad', 'ads',
    '赞助商广告', '赞助内容', '广告', '贊助商廣告', '贊助內容', '廣告'];

  function clean(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(AD_SELECTORS).forEach(function (el) { el.remove(); });

    // 购物广告单元里带 aclk 跟踪的链接
    scope.querySelectorAll('.pla-unit a[href*="aclk?"]').forEach(function (a) {
      var unit = a.closest('.pla-unit'); if (unit) unit.remove();
    });

    // 按 Sponsored/广告 标签定位（只删标签所在的结果容器，不碰自然结果）
    scope.querySelectorAll('span, div').forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || '').trim().toLowerCase();
      if (LABELS.indexOf(t) === -1) return;
      var box = el.closest('.uEierd, .Yu2Dnd, .PLy5Wb, [data-text-ad], .MjjYud');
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
