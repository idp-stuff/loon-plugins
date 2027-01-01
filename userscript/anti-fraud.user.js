// ==UserScript==
// @name               反诈提醒（整合版）
// @namespace          https://github.com/idp-stuff/loon-plugins
// @author             AstridStark25963, myncdw, yangrenrui（整合）
// @version            1.0.0
// @description        本地反诈/防钓鱼提醒：已知假冒域名拦截、品牌仿冒域名、IDN混淆、可疑顶级域+登录词、IP主机/HTTP密码框警告、疑似诈骗链接点击确认。全本地运行，不向任何服务器发送访问的网址。
// @match              *://*/*
// @run-at             document-start
// @grant              none
// @license            MIT
// ==/UserScript==
/*
整合来源（去重叠，作者推广链接已去除，只留署名纯文本）：
1. Phishing Site Blocker 566616 (MIT, AstridStark25963) 已知假冒域名整页警告
2. 恶意网站检测 559958 (MIT, myncdw) IDN/视觉混淆检测思路
   其 URLhaus 远程查询未整合：要把访问网址发给第三方服务器，且 iOS 无
   GM_xmlhttpRequest/键盘快捷键；网络层拦截已有 Loon anti-fraud 规则集。
3. 反诈中心 515166 (MIT, yangrenrui 等) 疑似链接点击确认机制
   其默认关键词（bilibili/mihoyo 等）为玩梗名单，未整合。
本脚本全本地启发式检测，无网络请求；除已知假冒域名外只提醒、可关闭，不硬拦。
*/
(() => {
  'use strict';
  const host = window.location.hostname.toLowerCase();
  if (!host || host === 'localhost') return;

  // 已知假冒/被劫持域名（566616 假 Z-Library + lanzous.com 过期被抢注）
  const KNOWN_BAD = ['z-lib.ai', 'z-lib.cv', 'z-lib.id', 'lanzous.com'];
  const isKnownBad = KNOWN_BAD.some((d) => host === d || host.endsWith('.' + d));

  // 品牌仿冒：域名标签含品牌名，但注册域名不是品牌官方域名
  const BRANDS = [
    ['taobao', ['taobao.com']], ['tmall', ['tmall.com', 'tmall.hk']],
    ['alipay', ['alipay.com', 'alipay.cn']], ['icbc', ['icbc.com.cn', 'icbc-ltd.com']],
    ['ccb', ['ccb.com']], ['cmbchina', ['cmbchina.com']],
    ['bankcomm', ['bankcomm.com']], ['abcchina', ['abchina.com']],
    ['wechat', ['wechat.com', 'weixin.qq.com']], ['baidu', ['baidu.com', 'baidu.cn']],
    ['jd', ['jd.com', 'jd.hk']], ['apple', ['apple.com', 'icloud.com']],
    ['icloud', ['icloud.com', 'apple.com']], ['paypal', ['paypal.com']],
    ['microsoft', ['microsoft.com', 'live.com', 'office.com']],
    ['google', ['google.com']], ['amazon', ['amazon.com', 'amazon.cn']],
    ['netflix', ['netflix.com']], ['steam', ['steampowered.com', 'steamcommunity.com']],
    ['binance', ['binance.com']], ['okx', ['okx.com']],
  ];
  const regDomain = host.split('.').slice(-2).join('.');
  const regDomain3 = host.split('.').slice(-3).join('.');
  function brandImpersonation(h) {
    const labels = h.split('.');
    const rd = labels.slice(-2).join('.');
    const rd3 = labels.slice(-3).join('.');
    for (const [brand, officials] of BRANDS) {
      if (officials.includes(rd) || officials.includes(rd3)) continue;
      // 标签中出现品牌名（含连字符拼接，如 taobao-login、secure-alipay）
      if (labels.some((l) => l !== brand && l.includes(brand) && l.length > brand.length)
        || (labels.length > 2 && labels[labels.length - 3] === brand)) {
        return brand;
      }
      // 形近替换：paypa1、g00gle、rnicrosoft、app1e 等
      const lookalike = h.replace(/0/g, 'o').replace(/1/g, 'l').replace(/rn/g, 'm').replace(/vv/g, 'w');
      if (lookalike !== h && labels.some((l) => lookalike.split('.').includes(brand))) return brand;
    }
    return null;
  }

  const SUSPICIOUS_TLD = /\.(top|xyz|click|zip|mov|work|live|online|site|fun|icu|buzz|rest|quest|sbs|cfd)$/;
  const LOGIN_WORDS = /(login|signin|verify|secure|account|wallet|bonus|claim|free|gift|客服|退款|验证|登录)/i;
  const isPrivateIP = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);
  const isIPHost = (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) && !isPrivateIP) || host.includes(':');

  function assess(h, path) {
    const reasons = [];
    if (KNOWN_BAD.some((d) => h === d || h.endsWith('.' + d))) reasons.push('已知假冒/被劫持域名');
    const brand = brandImpersonation(h);
    if (brand) reasons.push(`疑似仿冒 ${brand} 官方网站`);
    if (h.includes('xn--')) reasons.push('IDN 国际化域名（可能用形近字符混淆）');
    if (SUSPICIOUS_TLD.test(h) && LOGIN_WORDS.test(h + (path || ''))) {
      reasons.push('可疑顶级域名 + 登录/验证类词汇');
    }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)
      && !/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) {
      reasons.push('直接用 IP 地址访问（正规网站很少这样）');
    }
    return reasons;
  }

  const reasons = assess(host, window.location.pathname);
  if (window.location.protocol === 'http:' && !isIPHost) {
    // HTTP 本身不单独报警（太多老站），仅与密码框组合时在下方提示
  }

  let bannerShown = false;
  function showBanner(title, detail, hard) {
    if (bannerShown) return;
    bannerShown = true;
    const show = () => {
      if (!document.body) return;
      const bar = document.createElement('div');
      bar.setAttribute('style', [
        'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:2147483647',
        `background:${hard ? '#b00020' : '#8a5a00'}`, 'color:#fff',
        'padding:12px 16px', 'font-size:15px', 'line-height:1.5',
        'font-family:-apple-system,sans-serif', 'box-shadow:0 2px 8px rgba(0,0,0,.4)',
      ].join(';'));
      const text = document.createElement('div');
      text.textContent = `⚠️ 反诈提醒：${title}。${detail} 不要输入账号、密码、验证码，不要转账。`;
      const btn = document.createElement('button');
      btn.textContent = hard ? '我知道了，继续访问' : '关闭提醒';
      btn.setAttribute('style', 'margin-top:8px;padding:6px 14px;border:0;border-radius:6px;background:#fff;color:#000;font-size:14px');
      btn.addEventListener('click', () => {
        try { sessionStorage.setItem('anti-fraud-dismiss:' + host, '1'); } catch {}
        bar.remove();
      });
      bar.appendChild(text);
      bar.appendChild(btn);
      document.body.appendChild(bar);
    };
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show);
  }

  let dismissed = false;
  try { dismissed = sessionStorage.getItem('anti-fraud-dismiss:' + host) === '1'; } catch {}
  if (reasons.length && !dismissed) {
    showBanner(host, reasons.join('；') + '。', isKnownBad);
  }

  // 密码框组合警告：HTTP 页面或 IP 主机上输入密码
  document.addEventListener('DOMContentLoaded', () => {
    try {
      if (dismissed) return;
      const hasPassword = !!document.querySelector('input[type="password"]');
      if (hasPassword && (window.location.protocol === 'http:' || isIPHost)) {
        showBanner(host, '此页面在非加密连接上要求输入密码，极可能是钓鱼页面。', true);
      }
    } catch {}
  });

  // 疑似诈骗链接点击确认（515166 机制，本地启发式判断目标域名）
  document.addEventListener('click', (e) => {
    try {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      const u = new URL(a.href);
      if (!/^https?:$/.test(u.protocol)) return;
      const targetHost = u.hostname.toLowerCase();
      if (targetHost === host) return;
      const r = assess(targetHost, u.pathname);
      // 仅对强信号确认，避免打扰正常跳转：已知假冒/品牌仿冒
      const strong = r.some((x) => x.includes('假冒') || x.includes('仿冒'));
      if (!strong) return;
      e.preventDefault();
      e.stopPropagation();
      if (window.confirm(`⚠️ 反诈提醒\n即将打开疑似诈骗链接：\n${u.href}\n原因：${r.join('；')}\n\n确定要继续吗？`)) {
        window.location.href = u.href;
      }
    } catch {}
  }, true);
})();
