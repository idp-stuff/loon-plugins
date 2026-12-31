// ==UserScript==
// @name         日志查看器
// @namespace    local.logviewer
// @version      1.1
// @description  捕获 console 日志、JS 错误和 fetch/XHR 请求，页面右下角按钮查看
// @match        *://*/*
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/userscript/log-viewer.user.js
// @downloadURL  https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/userscript/log-viewer.user.js
// ==/UserScript==

(function () {
  'use strict';
  if (window.__logViewer) return;
  window.__logViewer = true;
  const logs = [];
  const MAX = 500;
  const push = (type, text) => {
    logs.push(`[${new Date().toLocaleTimeString()}] ${type} ${text}`);
    if (logs.length > MAX) logs.shift();
    const btn = document.getElementById('lv-btn');
    if (btn) btn.textContent = '日志 ' + logs.length;
  };
  const fmt = (a) => {
    try {
      return a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ');
    } catch (e) { return String(a); }
  };
  ['log', 'info', 'warn', 'error', 'debug'].forEach(k => {
    const orig = console[k];
    console[k] = function (...args) { push(k.toUpperCase(), fmt(args)); orig.apply(console, args); };
  });
  window.addEventListener('error', e => push('JS错误', `${e.message} @ ${e.filename}:${e.lineno}`));
  window.addEventListener('unhandledrejection', e => push('Promise错误', fmt([e.reason && e.reason.message || e.reason])));

  const ofetch = window.fetch;
  window.fetch = function (...args) {
    const url = typeof args[0] === 'string' ? args[0] : args[0].url;
    const method = (args[1] && args[1].method) || 'GET';
    push('FETCH→', `${method} ${url}`);
    return ofetch.apply(this, args).then(r => {
      push('FETCH←', `${r.status} ${url}`);
      return r;
    }).catch(err => { push('FETCH✗', `${url} ${err.message}`); throw err; });
  };

  const XHR = XMLHttpRequest.prototype;
  const oopen = XHR.open, osend = XHR.send;
  XHR.open = function (method, url) { this.__lv = method + ' ' + url; return oopen.apply(this, arguments); };
  XHR.send = function () {
    push('XHR→', this.__lv);
    this.addEventListener('load', () => push('XHR←', `${this.status} ${this.__lv} ${String(this.responseText || '').slice(0, 300)}`));
    this.addEventListener('error', () => push('XHR✗', this.__lv));
    return osend.apply(this, arguments);
  };

  const build = () => {
    if (document.getElementById('lv-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'lv-btn';
    btn.textContent = '日志 0';
    btn.style.cssText = 'position:fixed;right:16px;bottom:96px;z-index:2147483647;background:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 18px;font-size:15px;font-weight:600;box-shadow:0 8px 32px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.4)';
    const panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;inset:12px;z-index:2147483647;background:rgba(20,20,25,.55);-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);color:#e8ffe8;font:12px ui-monospace,monospace;display:none;flex-direction:column;border:1px solid rgba(255,255,255,.25);border-radius:28px;box-shadow:0 20px 60px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.3);overflow:hidden';
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:8px;align-items:center;padding:14px 14px;background:rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.15);flex:none';
    const mk = (t, fn, style) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'padding:9px 15px;font-size:15px;font-weight:600;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.15);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.35);' + (style || ''); b.onclick = fn; bar.appendChild(b); return b; };
    const pre = document.createElement('pre');
    pre.style.cssText = 'white-space:pre-wrap;word-break:break-all;margin:0;padding:12px;overflow:auto;flex:1';
    mk('复制', () => navigator.clipboard && navigator.clipboard.writeText(logs.join('\n')));
    mk('发送给 Muse', () => {
      const text = (location.href + '\n' + logs.join('\n')).slice(-3500);
      window.open('https://t.me/idpmusebot?text=' + encodeURIComponent(text), '_blank');
    });
    mk('导出', () => {
      const blob = new Blob([location.href + '\n' + logs.join('\n')], { type: 'text/plain' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'log-' + Date.now() + '.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    });
    mk('清空', () => { logs.length = 0; pre.textContent = ''; btn.textContent = '日志 0'; });
    mk('✕ 关闭', () => { panel.style.display = 'none'; btn.style.display = 'block'; }, 'margin-left:auto;background:rgba(255,59,48,.55);color:#fff;border-color:rgba(255,255,255,.4)');
    panel.appendChild(bar); panel.appendChild(pre);
    btn.onclick = () => {
      if (panel.style.display === 'flex') { panel.style.display = 'none'; return; }
      pre.textContent = logs.join('\n') || '(暂无日志)';
      panel.style.display = 'flex'; btn.style.display = 'none'; pre.scrollTop = pre.scrollHeight;
    };
    const sendBtn = document.createElement('button');
    sendBtn.textContent = '发送给 Muse';
    sendBtn.style.cssText = 'position:fixed;right:16px;bottom:150px;z-index:2147483647;background:rgba(10,132,255,.45);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 18px;font-size:15px;font-weight:600;box-shadow:0 8px 32px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.4)';
    sendBtn.onclick = () => {
      const text = (location.href + '\n' + logs.join('\n')).slice(-3500);
      window.open('https://t.me/idpmusebot?text=' + encodeURIComponent(text), '_blank');
    };
    document.body.appendChild(btn); document.body.appendChild(sendBtn); document.body.appendChild(panel);
  };
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
