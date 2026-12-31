// ==UserScript==
// @name         日志查看器
// @namespace    local.logviewer
// @version      1.0
// @description  捕获 console 日志、JS 错误和 fetch/XHR 请求，页面右下角按钮查看
// @match        *://*/*
// @run-at       document-start
// @grant        none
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
    btn.style.cssText = 'position:fixed;right:12px;bottom:80px;z-index:2147483647;background:#111;color:#0f0;border:1px solid #0f0;border-radius:8px;padding:8px 12px;font-size:14px';
    const panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.96);color:#0f0;font:12px monospace;display:none;flex-direction:column';
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:8px;align-items:center;padding:14px 12px;background:#111;border-bottom:1px solid #0f0;flex:none';
    const mk = (t, fn, style) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'padding:10px 14px;font-size:15px;border-radius:8px;border:1px solid #0f0;background:#222;color:#0f0;' + (style || ''); b.onclick = fn; bar.appendChild(b); return b; };
    const pre = document.createElement('pre');
    pre.style.cssText = 'white-space:pre-wrap;word-break:break-all;margin:0;padding:12px;overflow:auto;flex:1';
    mk('复制', () => navigator.clipboard && navigator.clipboard.writeText(logs.join('\n')));
    mk('发给肉包', () => {
      const text = (location.href + '\n' + logs.join('\n')).slice(-3500);
      window.open('https://t.me/idpmusebot?text=' + encodeURIComponent(text), '_blank');
    });
    mk('清空', () => { logs.length = 0; pre.textContent = ''; btn.textContent = '日志 0'; });
    mk('✕ 关闭', () => { panel.style.display = 'none'; btn.style.display = 'block'; }, 'margin-left:auto;background:#500;color:#fff;border-color:#f00;font-weight:bold');
    panel.appendChild(bar); panel.appendChild(pre);
    btn.onclick = () => {
      if (panel.style.display === 'flex') { panel.style.display = 'none'; return; }
      pre.textContent = logs.join('\n') || '(暂无日志)';
      panel.style.display = 'flex'; btn.style.display = 'none'; pre.scrollTop = pre.scrollHeight;
    };
    document.body.appendChild(btn); document.body.appendChild(panel);
  };
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
