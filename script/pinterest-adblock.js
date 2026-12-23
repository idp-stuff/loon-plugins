// Pinterest 去广告（Loon 版）
// 移植自 Greasyfork 脚本 608943《Pinterest 去广告 / Pinterest Ad Blocker》v1.0.0（作者 BExhei，MIT）
// 只保留网络层 JSON 过滤：剔除 is_promoted / sponsored 等广告 Pin 对象。
// 原脚本的 DOM 兜底隐藏和角标统计在 Loon 里做不了，已去掉。

var AD_FLAGS = [
  'is_promoted', 'promoted', 'promoted_is_lead_ad', 'is_ad', 'is_ads',
  'is_advertisement', 'sponsored', 'is_sponsored', 'isPromoted', 'isSponsored'
];
var AD_CONTAINER_KEYS = ['ads', 'ad_pins', 'promoted_pins', 'sponsored_pins'];

function looksPromoted(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return false;
  for (var i = 0; i < AD_FLAGS.length; i++) {
    if (o[AD_FLAGS[i]] === true) return true;
  }
  var ads = o.ads;
  if (ads && typeof ads === 'object') {
    if (Array.isArray(ads) ? ads.length > 0 : Object.keys(ads).length > 0) return true;
  }
  return false;
}

function stripPromoted(node, depth) {
  if (!node || typeof node !== 'object' || depth > 32) return 0;
  var count = 0;
  if (Array.isArray(node)) {
    var w = 0;
    for (var i = 0; i < node.length; i++) {
      var item = node[i];
      if (looksPromoted(item)) {
        count++;
        continue;
      }
      count += stripPromoted(item, depth + 1);
      node[w++] = item;
    }
    if (w !== node.length) node.length = w;
    return count;
  }
  var keys = Object.keys(node);
  for (var j = 0; j < keys.length; j++) {
    var k = keys[j];
    var v = node[k];
    if (!v || typeof v !== 'object') continue;
    if (AD_CONTAINER_KEYS.indexOf(k) !== -1 && Array.isArray(v)) {
      if (v.length > 0) {
        count += v.length;
        v.length = 0;
      }
      continue;
    }
    count += stripPromoted(v, depth + 1);
  }
  return count;
}

(function () {
  var body = $response.body;
  if (!body) {
    $done({});
    return;
  }
  // 只处理 JSON，避免误伤图片/HTML 等响应
  var trimmed = body.replace(/^\s+/, '');
  if (trimmed.charAt(0) !== '{' && trimmed.charAt(0) !== '[') {
    $done({});
    return;
  }
  try {
    var json = JSON.parse(body);
    if (stripPromoted(json, 0) > 0) {
      $done({ body: JSON.stringify(json) });
      return;
    }
  } catch (e) {
    // 解析失败原样放行
  }
  $done({});
})();
