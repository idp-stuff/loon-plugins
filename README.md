# Loon 插件与规则

个人自用的 Loon 插件、脚本和规则集。

## 目录

- `plugin/` — Loon 插件（.plugin）
- `script/` — 插件引用的 JS 脚本
- `rule/` — 规则集（.list）

## 插件列表

| 插件 | 说明 | 导入链接 |
|---|---|---|
| Pinterest 去广告 | 网络层剔除赞助/Promoted 广告 Pin，需开启 MitM 并信任证书。移植自 Greasyfork 608943（作者 BExhei，MIT） | [pinterest-adblock.plugin](https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/plugin/pinterest-adblock.plugin) |

## 规则集

| 规则集 | 说明 | 链接 |
|---|---|---|
| 穿越火线：枪战王者 | cfm.qq.com / cf.qq.com 及 cfm 关键字 | [crossfire-mobile.list](https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/rule/crossfire-mobile.list) |
| 12367 | nia.gov.cn 及 12367 关键字 | [12367.list](https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/rule/12367.list) |
| Wiki | Wikimedia + WikiCN + TranslateWiki + WikiDot + WikiHow 合并，40 条 | [wiki.list](https://raw.githubusercontent.com/idp-stuff/loon-plugins/main/rule/wiki.list) |

## 使用

在 Loon 里添加远程插件，填入上表对应的导入链接即可。带脚本的插件会自动拉取 `script/` 下的 JS，不需要手动放文件。
