// ==UserScript==
// @name         日志查看器（自动更新版）
// @namespace    local.logviewer.loader
// @version      1.0
// @description  每次加载从 GitHub 拉取最新版日志查看器
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  fetch('https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/userscript/log-viewer.user.js?t=' + Date.now())
    .then(r => r.text())
    .then(code => { (0, eval)(code.replace(/\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==/, '')); })
    .catch(e => console.warn('[日志查看器] 拉取失败', e));
})();
