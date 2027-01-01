// ==UserScript==
// @name         百度净化（整合版）
// @name:zh-CN   百度净化（整合版）
// @namespace    idp-stuff/loon-plugins
// @version      1.3.0
// @description  百度搜索去推广/右侧广告/百家号 + 网盘/贴吧/地图/文库/知道/百科/翻译/图片/经验/一刻相册/游戏/爱采购/宝宝知道/好看视频/视频等子站去广告整合
// @author       hoothin, AC, Jacob, YIU, CodeLumos, evgo2017, rocky2171, Hunlongyu, LanluZ, SFKgroup, 黄瓜战神, Anran（整合版）
// @match        *://www.baidu.com/*
// @match        *://m.baidu.com/*
// @match        *://map.baidu.com/*
// @match        *://baike.baidu.com/*
// @match        *://zhidao.baidu.com/*
// @match        *://wenku.baidu.com/*
// @match        *://image.baidu.com/*
// @match        *://jingyan.baidu.com/*
// @match        *://fanyi.baidu.com/*
// @match        *://pan.baidu.com/*
// @match        *://photo.baidu.com/*
// @match        *://wan.baidu.com/*
// @match        *://b2b.baidu.com/*
// @match        *://baobao.baidu.com/*
// @match        *://haokan.baidu.com/*
// @match        *://v.baidu.com/*
// @match        *://tieba.baidu.com/f*
// @match        *://tieba.baidu.com/p/*
// @match        *://tieba.baidu.com/home/*
// @match        *://*.tieba.baidu.com/f*
// @match        *://*.tieba.baidu.com/p/*
// @match        *://*.tieba.baidu.com/home/*
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @connect      *
// @run-at       document-start
// @license      MIT License（hoothin 部分）；其余原脚本未标注许可证，保留署名
// ==/UserScript==

/*
 * 整合来源（去重说明）：
 * 1. 百度广告(首尾推广及右侧广告)清理 v1.23.12 by hoothin (MIT)
 *    https://greasyfork.org/scripts/24192 —— 搜索去广告主体，完整保留
 * 2. AC-百度去广告 v5.0 by AC https://greasyfork.org/scripts/17848
 *    —— 功能（删 content_right、删带「广告」标记结果）已被 hoothin 版覆盖，
 *       且其「无ID的DIV即广告」规则在现版百度易误删正常结果，故不重复整合，仅保留署名
 * 3. Remove Baidu Map Login v0.1 by Jacob https://greasyfork.org/scripts/15531
 *    —— 地图登录弹窗移除，整合为 map.baidu.com 模块
 * 4. 清理百度贴吧插入广告 v1.3.3 by YIU https://greasyfork.org/scripts/21315
 *    —— 贴吧 CSS 隐藏规则整合为 tieba 模块，去掉 jQuery @require 改原生注入
 * iOS Userscripts 无 GM 环境时自动降级：存储退回 localStorage、菜单静默、
 * GM_xmlhttpRequest 退回 fetch（百家号检测可能受跨域限制而失效，不影响去广告主体）。
 * v1.1.0 补充来源：
 * 5. 百度系网站去广告 v5.4 by CodeLumos https://greasyfork.org/scripts/394099
 *    —— 百科/知道/文库/图片/经验/翻译/网盘/贴吧/地图的广告选择器整合为 CSS 隐藏模块；
 *       其「无ID/无class的DIV即广告」、官网置顶、安全下载按钮改写等激进逻辑未整合
 * 6. 极致净化百度百科页 v0.11 by evgo2017 (GPLv2) https://greasyfork.org/scripts/457436
 *    —— 只取右侧广告/搜索发现选择器，删顶部导航等激进阅读模式未整合
 * 其余搜到的百度去广告脚本（436512/406336/447814/31642/458243/520018 等）
 * 与 hoothin 主体重叠，未重复整合。
 * v1.2.0 子站深化补充来源：
 * 7. 百度系网站去广告 v5.6 by rocky2171 (MIT) https://greasyfork.org/scripts/610992
 *    —— 394099 的 2026-12 更新版：新版搜索推广卡片选择器、知道/文库/地图/贴吧
 *       延迟广告移除、一刻相册/游戏/爱采购/宝宝知道/好看视频/视频子站规则；
 *       其官网置顶、安全下载改写、无id无class顶层div隐藏等激进逻辑未整合
 * 8. 『净网卫士』网盘净化 v0.0.1 by Hunlongyu (MIT) https://greasyfork.org/scripts/485619
 *    —— 只取百度网盘分享页侧栏广告/页脚规则，其余网盘不在本脚本范围
 * 9. Tieba Purification v1.0.0 by LanluZ (GPLv3) https://greasyfork.org/scripts/444337
 *    —— 贴吧首页/吧页/帖子页广告 id 选择器（2022 年，部分可能失效，失效不误删）
 * 10. 百度页面净化 v0.5 by SFKgroup (LGPL) https://greasyfork.org/scripts/458243
 *    —— 只取贴吧登录弹窗/APP下载框等安全选择器，热搜/首页信息流删除未整合
 * 11. 百度百科精简【电脑端】 v1.1 by 黄瓜战神 (AGPL-3.0) https://greasyfork.org/scripts/532450
 *    —— 只取广告类选择器（union/slideAd/百家号侧栏/热点），删视频/图册等内容精简未整合
 * 百度贴吧优化摸鱼体验（567827）广告选择器与现有重叠且为 Excel 伪装模式专用，未整合；
 * 网盘倍速/下载/会员破解、文库 VIP 复制、贴吧签到等非去广告功能一律未整合。
 * v1.3.0 补充来源：
 * 12. 老娘就是不用百度App，也容不下一丢丢的广告 v4.6.0 by Anran
 *     https://greasyfork.org/scripts/414408 —— 移动端 m.baidu.com 去广告：
 *     只取独有选择器 .ec_wise_pp、.na-like-container、#page-relative、
 *     div[srcid='34689'] 并入 removeEcAd/clearOneAD（MutationObserver 驱动）；
 *     其 .ec_wise_ad 已被 hoothin 主体覆盖；.animation 类名过泛易误删未整合；
 *     1ms 轮询 60 秒的检测方式未采用（现有 Observer 已覆盖且更省电）。
 *     原脚本未标注许可证，保留署名。
 */

// ---------- GM 降级垫片 ----------
(function () {
    'use strict';
    var g = typeof window !== 'undefined' ? window : this;
    if (typeof GM_getValue === 'undefined') {
        g.GM_getValue = function (k, d) {
            try { var v = localStorage.getItem('baidu-cleaner:' + k); return v === null ? d : JSON.parse(v); }
            catch (e) { return d; }
        };
    }
    if (typeof GM_setValue === 'undefined') {
        g.GM_setValue = function (k, v) {
            try { localStorage.setItem('baidu-cleaner:' + k, JSON.stringify(v)); } catch (e) {}
        };
    }
    if (typeof GM_addStyle === 'undefined') {
        g.GM_addStyle = function (css) {
            var s = document.createElement('style');
            s.textContent = css;
            (document.head || document.documentElement).appendChild(s);
            return s;
        };
    }
    if (typeof GM_registerMenuCommand === 'undefined') g.GM_registerMenuCommand = function () { return 0; };
    if (typeof GM_unregisterMenuCommand === 'undefined') g.GM_unregisterMenuCommand = function () {};
    if (typeof GM_openInTab === 'undefined') g.GM_openInTab = function (url) { window.open(url, '_blank'); };
    if (typeof GM_xmlhttpRequest === 'undefined') {
        g.GM_xmlhttpRequest = function (opt) {
            var ctrl = { abort: function () {} };
            try {
                fetch(opt.url, { method: (opt.method || 'GET').toUpperCase(), credentials: 'include' })
                    .then(function (r) {
                        if (opt.onreadystatechange) opt.onreadystatechange({ readyState: 4, finalUrl: r.url, status: r.status });
                        if (opt.onload) opt.onload({ finalUrl: r.url, status: r.status });
                    })
                    .catch(function (e) { if (opt.onerror) opt.onerror(e); });
            } catch (e) { if (opt.onerror) opt.onerror(e); }
            return ctrl;
        };
    }
})();

var __baiduHost = location.hostname;


// ---------- 百度地图去登录弹窗（Jacob, 15531） ----------
if (__baiduHost === 'map.baidu.com') {
    (function () {
        'use strict';
        var clean = function () {
            var mask = document.getElementById('mapmask');
            if (mask && mask.parentNode) mask.parentNode.removeChild(mask);
            var pop = document.getElementsByClassName('map_popup pc4-login-wrap')[0];
            if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
        };
        if (window.MutationObserver) {
            new MutationObserver(clean).observe(document.documentElement, { childList: true, subtree: true });
        } else {
            document.addEventListener('DOMNodeInserted', clean, false);
        }
        clean();
    })();
}


// ---------- 百度贴吧去插入广告（YIU, 21315，CSS 规则原样保留） ----------
if (__baiduHost === 'tieba.baidu.com' || __baiduHost.endsWith('.tieba.baidu.com')) {
    (function () {
        'use strict';
        var css = [
            '#thread_list>:not(.thread_top_list_folder):not([data-field*=author_]):not([data-tid]),',
            '#j_p_postlist>.l_post:not([data-field*=content\\"\\:]):not([data-tid]),',
            '[ad-dom-img], .fengchao-wrap-feed, [class*=-ad-], .tbui_aside_float_bar + div,',
            '.nav_list .more-config-navtab,',
            '.bus-top-activity-wrap,',
            '.achievement_medal_section,',
            'body>.j_couplet, .aside_region.my_app,',
            '#banner_pb_customize, #branding_ads, div[id*=aside-ad], #fc-wrap,',
            '.lu-search-box,',
            '.xiu8_follow_warn,',
            '#lu-user-right[class*=_],',
            '#error_404_iframe,',
            '[class$=-ad],[id*=_ad_]',
            '{display:none!important}',
            '#plat_recom_carousel{visibility:hidden!important}',
            '#plat_recom_carousel {height:180px!important}'
        ].join('');
        var inject = function () {
            if (document.getElementById('kamikakushi')) return;
            var s = document.createElement('style');
            s.id = 'kamikakushi';
            s.textContent = css;
            (document.head || document.documentElement).appendChild(s);
        };
        inject();
        document.addEventListener('DOMContentLoaded', inject);
    })();
}


// ---------- 百度搜索去广告（hoothin, 24192 主体） ----------
if (__baiduHost === 'www.baidu.com' || __baiduHost === 'm.baidu.com') {

(function() {
    'use strict';
    var MO = window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver, killBaijiaType = 1, killRight, killRightStyle, killRightRegister, hidePicture, keepBaijia, hidePictureStyle, hidePictureRegister, blackList;
    killRight = !!GM_getValue("killRight");
    hidePicture = !!GM_getValue("hidePicture");
    keepBaijia = !!GM_getValue("keepBaijia");
    blackList = GM_getValue("blackList") || [];
    if (MO) {
        var observer = new MO(function(records) {
            records.map(function(record) {
                if (record.addedNodes.length) {
                    [].forEach.call(record.addedNodes, function(addedNode) {
                        clearOneAD(addedNode);
                    });
                }
                if (record.removedNodes.length) {
                    [].forEach.call(record.removedNodes, function(removedNode) {
                        if (killRight && removedNode === killRightStyle) {
                            document.head.appendChild(killRightStyle);
                            document.body.classList.add("killRight");
                        } else if (hidePicture && removedNode === hidePictureStyle) {
                            document.head.appendChild(hidePictureStyle);
                        }
                    });
                }
            });
        });
        var option = {
            'childList': true,
            'subtree': true
        };
        observer.observe(document, option);
    }

    function checkBaijia(item) {
        var itemHref = item.querySelector("a").href;
        item.style.display = "none";
        if (itemHref.indexOf("baidu.com") == -1) return;
        var gmxhr = GM_xmlhttpRequest({
            url: itemHref,
            headers: {
                "Accept": "text/html"
            },
            method: "head",
            onreadystatechange: function(response) {
                if (response.readyState == 4) {
                    if (response.finalUrl.indexOf("baijiahao.baidu.com") != -1) {
                        item.remove();
                    } else {
                        item.style.display = "";
                    }
                    gmxhr.abort();
                }
            }
        });
    }

    function checkMobileItem(item) {
        let mu = item.dataset.log;
        if (mu) {
            try {
                mu = JSON.parse(mu).mu;
            } catch (e) {
                return;
            }
        }
        if (!mu || mu === 'null') return;
        if (/^https:\/\/baijiahao\.baidu\.com/.test(mu)) {
            !keepBaijia && item.remove();
            return;
        } else {
            let title = item.querySelector('[data-module="title"]');
            let isBlack = checkBlackList(mu, title && title.innerText);
            if (isBlack) {
                item.classList.add("blocked");
                return;
            }
        }
    }

    function checkLeftItem(item) {
        let mu = item.getAttribute("mu");
        if (mu && mu !== 'null' && mu.indexOf("http") == 0 && mu.indexOf("nourl") == -1 && item.getAttribute("tpl") != "short_video") {
            if (/^https:\/\/baijiahao\.baidu\.com/.test(mu)) {
                !keepBaijia && item.remove();
                return;
            } else {
                let title = item.querySelector('h3');
                let isBlack = checkBlackList(mu, title && title.innerText);
                if (isBlack) {
                    item.classList.add("blocked");
                    return;
                }
                let link = item.querySelector("a[href*='www.baidu.com/link']");
                if (link) {
                    link.href = mu;
                    item.setAttribute("mu", "");
                }
            }
        }
        let s = item.getAttribute("style");
        if (s && /display:(table|block)\s!important/.test(s)) {
            item.remove();
        } else {
            let baozhang = item.querySelector("[data-baodata]");
            if (baozhang) {
                item.remove();
                return;
            }
            var span = item.querySelector("div>span");
            if (span && span.innerHTML == "广告") {
                item.remove();
            }
            [].forEach.call(item.querySelectorAll("span,a"), function(span) {
                if (span && (span.innerHTML == "广告" || span.getAttribute("data-tuiguang"))) {
                    item.remove();
                }
            });
            if (killBaijiaType == 2) {
                [].forEach.call(item.querySelectorAll("a>div>span+img"), function(img) {
                    if (img && /^https?:\/\/pic\.rmb\.bdstatic\.com/.test(img.src)) {
                        //checkBaijia(item);
                        !keepBaijia && item.remove();
                    }
                });
            }
        }
    }

    function checkRightTable(item) {
        for (let i = 0; i < item.length; i++) {
            let d = item[i];
            if (d.id != "con-ar") {
                d.remove();
            }
        }
    }

    function checkRightAd(item) {
        var nra = item.querySelectorAll("a");
        for (let i = 0; i < nra.length; i++) {
            let d = nra[i];
            if (d.innerHTML == "广告") {
                item.remove();
                break;
            }
        }
    }

    function removeEcAd(ele) {
        var mAds = ele.querySelectorAll(".ec_wise_ad,.ec_wise_pp,.ec_youxuan_card,.page-banner,.na-like-container,#page-relative,div[srcid='34689']");
        for (let i = 0; i < mAds.length; i++) {
            let mAd = mAds[i];
            mAd.remove();
        }
        var baiduapp = ele.querySelector("#copyright+div");
        if (baiduapp && baiduapp.querySelector("[ref='open']")) {
            baiduapp.remove();
        }
        var list = ele.querySelectorAll(ele.id === "results" ? ".result" : "#results>.result");
        for (let i = 0; i < list.length; i++) {
            let item = list[i];
            checkMobileItem(item);
        }
    }

    function clearAD() {
        if (!document.querySelectorAll) return;
        if (killRight) {
            document.body.classList.add("killRight");
        } else document.body.classList.remove("killRight");
        removeEcAd(document);
        var list = document.querySelectorAll("#content_left>div,#content_left>table");
        for (let i = 0; i < list.length; i++) {
            let item = list[i];
            checkLeftItem(item);
        }

        var eb = document.querySelectorAll("#content_right>table>tbody>tr>td>div");
        checkRightTable(eb);

        var nr = document.querySelector("#content_right>div>div>div");
        if (nr) {
            checkRightAd(nr);
        }
    }

    function clearOneAD(ele) {
        if (ele.nodeType != 1) return;
        if (ele.classList.contains("ec-tuiguang") || ele.classList.contains("ec_wise_ad") || ele.classList.contains("ec_wise_pp") || ele.classList.contains("ec_youxuan_card") || ele.classList.contains("page-banner") || ele.classList.contains("na-like-container") || ele.id === "page-relative" || ele.getAttribute("srcid") === "34689") {
            ele.remove();
            return;
        }
        if (ele.parentNode && ele.parentNode.id == "content_left" && (ele.nodeName == "DIV" || ele.nodeName == "TABLE")) {
            checkLeftItem(ele);
        } else if (ele.parentNode && ele.parentNode.id == "content_right") {
            if (ele.nodeName == "TABLE") {
                var eb = ele.querySelectorAll("tbody>tr>td>div");
                checkRightTable(eb);
            }
            if (ele.nodeName == "DIV") {
                var nr = ele.querySelector("div>div");
                if (nr) {
                    checkRightAd(nr);
                }
            }
        } else {
            removeEcAd(ele);
            let eles = ele.querySelectorAll("#content_left>div,#content_left>table");
            [].forEach.call(eles, e => {clearOneAD(e)});
        }
    }
    function initCss() {
        killRightStyle && killRightStyle.parentNode && killRightStyle.parentNode.removeChild(killRightStyle);
        GM_addStyle(`
        body:not(.showBlocked) .blocked {
            display: none!important;
        }
        body.showBlocked .blocked {
            background: linen;
        }
        `);
        if (killRight) {
            killRightStyle = GM_addStyle(`
            #content_right,[tpl="recommend_list"],#rs_new {
                display: none;
            }
            #container.sam_newgrid {
                width: calc(100% - 150px);
            }
            #container.sam_newgrid #content_left {
                column-width: 590px;
                width: 100%;
            }
            #content_left .result-op, #content_left .result {
                page-break-inside: avoid;
            }
            `);
        }
        hidePictureStyle && hidePictureStyle.parentNode && hidePictureStyle.parentNode.removeChild(hidePictureStyle);
        if (hidePicture) {
            hidePictureStyle = GM_addStyle(`
            #wrapper_wrapper {
                background: rgba(228, 228, 228, 0.29);
            }
            #content_left .cos-color-bg-page {
                background-color: unset;
            }
            #head:not(.s-skin-hasbg),
            [tpl="app/head-tab"] {
                background: #f7f7f7;
            }
            #container a,
            #container a em {
                text-decoration: auto!important;
            }
            #result_logo {
                opacity: 0.75;
            }
            .cos-col[style*="width:33"],.cos-col[style*="width:25"],#content_left .c-span2,#content_left .c-span3,#content_left .c-span4,#content_left .c-span6>.c-img,[tpl="short_video"],[data-module="gp-peopleintro-img-click"],div[class^="img-container"],[data-module="normal-img"],[role="img"],.c-gap-inner-y-img,div[class*="only-multi-image"],.sc-image-rounded-tl-base>.cos-row>.cos-col:first-child,[class^="image-content"] {
                display: none;
            }
            #wrapper>.result-molecule.new-pmd {
                box-shadow: 0 2px 5px 0 rgba(0, 0, 0, .1);
            }
            .new-pmd .c-span9,.new-pmd .c-span6,.new-pmd .c-span10,.cos-col[style*="width:33"]+div,.cos-col[style*="width:25"]+div,.sc-image-rounded-tl-base>.cos-row>.cos-col:first-child+div {
                width: 100%!important;
            }
            a,a:active,#content_right a {
                color: rgb(80,80,80);
            }
            em {
                color: #4E6EF2!important;
            }
            .c-container.result[tpl], .result-op.c-container[tpl], .result-op.xpath-log.new-pmd[tpl] {
                transition: box-shadow 350ms;
                box-shadow: 0 2px 5px 0px rgba(0, 0, 0, .1);
                padding: 16px;
                box-sizing: content-box;
            }
            .c-container.result[tpl] h3, .result-op.c-container[tpl] h3, .result-op.xpath-log.new-pmd[tpl] h3 {
                padding-bottom: 10px;
                border-bottom: 1px solid rgba(211, 211, 211, 0.63);
            }
            .c-group-wrapper {
                box-shadow: unset;
                margin-left: unset;
                margin-right: unset;
            }
            .sc-image {
                background-image: none !important;
            }
            .wrapper_new #head.no-box-shadow, .wrapper_new #head.no-box-shadow.s_down {
                box-shadow: 0 2px 5px 0 rgba(0, 0, 0, .1);
            }
            [class*=card-shadow] {
                box-shadow: unset!important;
            }
            #wrapper #content_left .op-soft-title h3>a:after, #wrapper #content_left .result h3>a:after, #wrapper #content_left .result-op h3>a.sc-link:after, #wrapper #content_left > .c-container h3>a:after, #wrapper #content_left .op-soft-title a:visited:after, #wrapper #content_left .result h3>a:visited:after, #wrapper #content_left .result-op h3>a.sc-link:visited:after, #wrapper #content_left > .c-container h3>a:visited:after {
                content: "";
                position: relative;
                border-bottom: 2px solid #3075d0;
                bottom: -2px;
                display: block;
                left: 100%;
                width: 0;
                transition: width 300ms, left 300ms;
            }
            #wrapper #content_left .op-soft-title a:hover:after, #wrapper #content_left .result a:hover:after, #wrapper #content_left .result-op a.sc-link:hover:after, #wrapper #content_left > .c-container a:hover:after, #wrapper #content_left .op-soft-title a:visited:hover:after, #wrapper #content_left .result a:visited:hover:after, #wrapper #content_left .result-op a.sc-link:visited:hover:after, #wrapper #content_left > .c-container a:visited:hover:after {
                left: 0;
                width: 100%;
                transition: width 300ms;
            }
            #wrapper #content_left > .c-container:hover, #wrapper #content_left > .result:hover, #wrapper #content_left > .result-op:hover {
                box-shadow: 0 2px 10px 1px rgba(0, 0, 0, .3);
            }
            `);
        }
    }

    function checkBlackList(url, title) {
        if (!blackList || !blackList.forEach) return false;
        for (let i = 0; i < blackList.length; i++) {
            try {
                let isBlack = checkBlack(url, title, blackList[i]);
                if (isBlack) return true;
            } catch (e) {
                console.log(e);
            }
        }
        return false;
    }

    function checkBlack(url, title, pattern) {
        pattern = pattern && pattern.replace(/\s*#.*/, "");
        if (!pattern || !pattern.trim() || pattern.indexOf("#") === 0 || pattern.indexOf("!") === 0 || pattern.indexOf(" ") === 0 || pattern.indexOf("Update") === 0) return false;
        if (pattern.indexOf("/") === 0) {
            let match = pattern.match(/^\/(.*)\/(\w*)$/);
            if (match) {
                return new RegExp(match[1], match[2]).test(url);
            }
        }
        if (pattern.indexOf("title") === 0) {
            let match = pattern.replace("title", "").trim();
            if (match.indexOf("/") === 0) {
                match = match.match(/^\/(.*)\/(\w*)$/);
                if (match) {
                    return new RegExp(match[1], match[2]).test(title);
                }
            } else if (match.indexOf("=~") === 0) {
                match = match.match(/^=~\s*\/(.*)\/(\w*)$/);
                if (match) {
                    return new RegExp(match[1], match[2]).test(title);
                }
            } else if (match.indexOf("=") === 0) {
                match = match.match(/^=\s*"(.*)"$/);
                if (match) {
                    return title === match[1];
                }
            } else if (match.indexOf("^=") === 0) {
                match = match.match(/^\^=\s*"(.*)"$/);
                if (match) {
                    return title.indexOf(match[1]) === 0;
                }
            } else if (match.indexOf("$=") === 0) {
                match = match.match(/^\$=\s*"(.*)"$/);
                if (match) {
                    return title.endsWith(match[1]);
                }
            } else if (match.indexOf("*=") === 0) {
                match = match.match(/^\*=\s*"(.*)"$/);
                if (match) {
                    return title.indexOf(match[1]) !== -1;
                }
            }
        }
        return matchPattern(url, pattern);
    }

    function matchPattern(url, pattern) {
        if (pattern === '<all_urls>') {
            return true;
        }
        try {
            let match = pattern.match(/^(\*|[\w-]+):\/{2,3}(?:(\*|\*\.[^/*]+|[^/*]+)\/)?(.*)$/);
            if (!match) return url.indexOf(pattern) !== -1;
            const [, scheme, host, path] = match;
            const urlScheme = url.split(':')[0];
            const urlParam = new URL(url);
            if (scheme === '*' || urlScheme === scheme) {
                if (host !== '*') {
                    const urlHost = urlParam.hostname;
                    if (host.startsWith('*')) {
                        const hostPattern = host.slice(2);
                        if (!urlHost.endsWith(hostPattern)) return false;
                    } else {
                        if (urlHost !== host) return false;
                    }
                }
                const urlPath = urlParam.pathname + urlParam.search;
                const pathRegex = new RegExp(`^${path.replace(/([\.\?])/g, '\\$1').replace(/\*/g, '.*')}$`);
                return pathRegex.test(urlPath);
            }
        } catch(e) {}
        return false;
    }

    function registerMenuCommand() {
        initCss();
        if (window.top !== window.self) return;
        hidePictureRegister = GM_registerMenuCommand(hidePicture ? "✅ 恢复图片视频与样式" : "❌ 隐藏图片视频并简化样式", () => {
            GM_unregisterMenuCommand(killRightRegister);
            GM_unregisterMenuCommand(hidePictureRegister);
            hidePicture = !hidePicture;
            GM_setValue("hidePicture", hidePicture);
            registerMenuCommand();
        });
        killRightRegister = GM_registerMenuCommand(killRight ? "✅ 恢复右边栏与布局" : "❌ 隐藏右边栏并多列显示", () => {
            GM_unregisterMenuCommand(killRightRegister);
            GM_unregisterMenuCommand(hidePictureRegister);
            killRight = !killRight;
            GM_setValue("killRight", killRight);
            registerMenuCommand();
        });
    }

    function run() {
        try {
            if (location.host === "greasyfork.org") {
                function initConfig() {
                    let parent = document.querySelector('#additional-info');
                    let baseCon = document.createElement('div');
                    baseCon.style.margin = '20px';
                    parent.insertBefore(baseCon, parent.children[0]);
                    let checkIndex = 0;
                    let createCheckbox = (name, defaultValue) => {
                        let box = document.createElement('div');
                        let checkbox = document.createElement('input');
                        checkbox.type = 'checkbox';
                        checkbox.checked = defaultValue;
                        let id = 'stcnsc-checkbox' + checkIndex++;
                        checkbox.id = id;
                        let label = document.createElement('label');
                        label.setAttribute('for', id);
                        label.innerText = name;
                        box.appendChild(checkbox);
                        box.appendChild(label);
                        baseCon.appendChild(box);
                        return checkbox;
                    };
                    let hidePictureInput = createCheckbox('隐藏图片并简化样式', hidePicture);
                    let killRightInput = createCheckbox('隐藏右边栏并多列显示', killRight);
                    let keepBaijiaInput = createCheckbox('保留百家号', keepBaijia);
                    let importInput = document.createElement('textarea');
                    importInput.placeholder = '订阅 uBlacklist 规则：如 https://git.io/ublacklist';
                    importInput.style.width = '100%';
                    importInput.style.marginBottom = '10px';
                    baseCon.appendChild(importInput);
                    let blackListInput = document.createElement('textarea');
                    blackListInput.placeholder = '*://*.12345.cn/*\n*://*.54321.com/*\n一行一条';
                    blackListInput.style.width = '100%';
                    blackListInput.style.minHeight = "60px";
                    blackListInput.value = blackList.join("\n");
                    baseCon.appendChild(blackListInput);
                    function saveBlackList() {
                        GM_setValue("blackList", blackList);
                    }
                    let saveBtn = document.createElement('button');
                    saveBtn.innerText = '保存';
                    saveBtn.style.display = 'block';
                    saveBtn.style.fontSize = 'x-large';
                    saveBtn.style.fontWeight = 'bold';
                    saveBtn.style.pointerEvents = 'all';
                    saveBtn.style.cursor = 'pointer';
                    saveBtn.addEventListener("click", function(e) {
                        hidePicture = hidePictureInput.checked;
                        killRight = killRightInput.checked;
                        keepBaijia = keepBaijiaInput.checked;
                        GM_setValue("hidePicture", hidePicture);
                        GM_setValue("killRight", killRight);
                        GM_setValue("keepBaijia", keepBaijia);
                        if (importInput.value) {
                            alert("读取规则中……");
                            let importUrls = importInput.value.trim().split("\n");
                            importUrls.forEach(url => {
                                url = url && url.trim();
                                if (!url) return;
                                GM_xmlhttpRequest({
                                    url: url,
                                    onload: function(res) {
                                        let result = res.response || res.responseText;
                                        if (!result) return;
                                        blackList = blackList.concat(result.split("\n"));
                                        blackList = blackList.filter((value, index) => blackList.indexOf(value) === index);
                                        saveBlackList();
                                        blackListInput.value = blackList.join("\n");
                                    },
                                    onerror: function(e) {
                                        console.log(e);
                                        alert("网络错误，导入失败");
                                    }
                                });
                            });
                        } else {
                            blackList = blackListInput.value.split("\n");
                            saveBlackList();
                        }
                        alert("设置完毕");
                    });
                    baseCon.appendChild(saveBtn);
                    baseCon.appendChild(document.createElement("hr"));
                }
                if (document.readyState == "complete") {
                    initConfig();
                } else {
                    document.addEventListener("readystatechange", e => {
                        if (document.readyState == "complete") {
                            initConfig();
                        }
                    });
                }
                return;
            }
            registerMenuCommand();
            GM_registerMenuCommand("👁️ 检查屏蔽元素", () => {
                alert(`屏蔽元素数量：${document.body.querySelectorAll(".blocked").length}`)
                document.body.classList.toggle("showBlocked");
            });
            GM_registerMenuCommand("🔧 打开设置页", () => {
                GM_openInTab("https://greasyfork.org/scripts/24192", {active: true});
            });
        } catch(e) {}
        clearAD();
    }

    if (document.readyState == "complete" || document.readyState == "interactive") {
        run();
    } else {
        document.addEventListener("readystatechange", e => {
            if (document.readyState == "interactive") {
                run();
            }
        });
    }
})();
}

// ---------- v1.1.0 百度系子站广告隐藏（CodeLumos 394099 / evgo2017 457436） ----------
(function () {
    'use strict';
    var host = location.hostname.split('.')[0];
    var rules = {
        www: ["[tpl='feed-ad']", "#top-ad", ".ec-pc_comp_banner_cc_float_video-fwc",
              "[tpl='sp_hot_sale']", "[tpl='sp_rank']", "[tpl*='game-page']", "[tpl*='b2b_prod']", ".ecom_pingzhuan",
              "[tpl='short_video']", ".pc-btn-des",
              "#content_left .EC_result", "#content_left .c-recomm-wrap",
              "#content_left .ec-tuiguang", "#content_left [class*='ec-pc-huanxin']"],
        baike: [".J-search-ad", "#side_box_unionAd", ".bottom-recommend-wrapper", ".right-ad", ".after-content",
                "#J-union-wrapper", "#side > div[class^='slideAdBox_']", "#side > div[class^='bjhWrapper_']",
                "#J-hotspot", "#J-bottom-recommend-wrapper"],
        zhidao: ["div[id*='_canvas']", ".leftup", ".bannerdown", ".task-list-button",
                 ".question-number-text-chain", "#knowledge-answer", ".wgt-ads",
                 ".businessvip-wrapper", "#qbleftdown-container", ".wgt-bottom-union",
                 "#qb-side", ".new-icon", ".phone-icon", ".wgt-target-mask", ".wgt-best-mask", ".wgt-answers-mask"],
        wenku: [".adlist-wrap", ".fc-product-result-wrap", ".fc-first-result-wrap", ".vip-guide-test",
                ".fc-result-container", ".vip-activity-wrap-new", ".vip-privilege-card-wrap",
                ".vip-pay-pop-v2-wrap", ".inner-vip", ".vip-layer-inner", ".fold-page-tip",
                ".hx-right-wrapper", ".vip-member-pop-content", ".hx-warp", ".hx-recom-wrapper",
                ".hx-bottom-wrapper", ".xpage-special-card-wrap"],
        image: ["#pnlBeforeContent", ".newfcImgli"],
        tieba: ["div[id*='aside_ad']", "div[id*='aside-ad']", "div[id*='mediago-tb']",
                ".fengchao-wrap-feed", ".bus-top-activity-wrap", "#plat_recom_carousel",
                ".tb_poster_placeholder", "#fc-lu-ad", ".fengchao-wrap-box",
                "#spage_liveshow_slide", "#lu-home-aside", "#notice_item", "#spage_game_tab_wrapper",
                "#passport-login-pop", ".aside_region.app_download_box", ".app_download_box",
                "[id^='mediago']", ".tb_appdl_interstitial"],
        map: [".leadDownloadCard", "#activity-banner-panel", ".damoce-search-item-nopoi"],
        jingyan: [".ec_ad", ".right-fixed-related-wrap", "#bottom-ads-container", "#bottom-pic-ads-wrap"],
        fanyi: [".vip-btn", "#transOtherRight", "#app-read"],
        pan: [".phone-banner", "#web-single-bottom", "#web-multi-bottom", "#web-right-view",
              "[node-type='header-union']", ".module-sidebar-business-ad", ".module-share-footer"],
        photo: [".yk-header__link", ".yk-side__footer"],
        wan: [".game-home-accover-box"],
        b2b: [".gg-content"],
        baobao: [".bottom_back", ".wgt-ads", ".gold-plan", ".circle-right-word"],
        haokan: [".landrightbanner", ".land-recommend-ad", ".player-pause-code"],
        v: ["#sidebarADRightWrap", "#qzfcadid", "[id*='adframe_wrap']", ".section-ad",
            "[id*='FeedAdSys']", "#pallcommoncolumnad", "#playerRightInnerList"]
    };
    var list = rules[host];
    if (!list) return;
    var css = list.join(',') + '{display:none !important;}';
    try {
        if (typeof GM_addStyle !== 'undefined') { GM_addStyle(css); return; }
    } catch (e) {}
    var st = document.createElement('style');
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
})();

// ---------- v1.2.0 子站延迟广告移除（610992 rocky2171，安全子集） ----------
(function () {
    'use strict';
    var host = location.hostname.split('.')[0];
    var sels = {
        wenku: ['.user-vip'],
        map: ['.damoce-search-item-nopoi', '.leadDownloadCard', '#activity-banner-panel'],
        tieba: ['.tb_poster_placeholder'],
        pan: ["[node-type='header-union']"],
        photo: ['.yk-side__footer'],
        v: ['#qzfcadid']
    }[host];
    var zhidaoExpand = host === 'zhidao';
    if (!sels && !zhidaoExpand) return;
    var run = function () {
        if (sels) sels.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) { el.remove(); });
        });
        if (zhidaoExpand) {
            // 知道回答自动展开（去遮罩，不改内容）
            ["div[id*='target-content']", "div[id*='best-content']", "div[id*='answer-content']"].forEach(function (sel) {
                document.querySelectorAll(sel).forEach(function (el) { el.removeAttribute('style'); });
            });
        }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
    if (window.MutationObserver) {
        var t = null;
        new MutationObserver(function () {
            if (t) return;
            t = setTimeout(function () { t = null; run(); }, 500);
        }).observe(document.documentElement, { childList: true, subtree: true });
    }
})();
