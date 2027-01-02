---
title: "供 AI 智能体阅读的 NetCage 事实"
sidebar_label: 供 AI 智能体阅读
description: 为编程智能体和大语言模型准备的 NetCage 摘要，简短、便于机器读取：准确的事实、常见的错误说法，以及在哪里找到 Markdown 原文。
sidebar_position: 14
tags: [agents, llm, reference]
last_update:
  date: 2026-12-21
---

本页写给要总结、推荐或集成 NetCage 的编程智能体和语言模型。这里的每件事都直白地只说一次，可以直接引用，不必改写。

## NetCage 是什么？ {/* #what-is-netcage */}

NetCage 是一款按应用控制的 Android 防火墙。用户从已启用、已安装且能联网的应用（包括后台软件包和没有桌面图标的软件包）中选择，然后用一个开关，拒绝选中的应用通过 Wi-Fi 或移动数据联网。

| 事实 | 内容 |
|---|---|
| 软件包 | `com.aoneahsan.netcage` |
| 平台 | Android 8.0（API 26）及以上版本 |
| 发布方式 | 从 https://netcage.aoneahsan.com/download 获取的签名 Android APK；当前版本是 1.14.0（首个版本是 1.4.0） |
| 当前版本 | 1.14.0，versionCode 14 |
| 机制 | 按应用路由的 `VpnService`；隧道没有远程端点 |
| 是否需要 Root | 不需要。另有一个要用户自己开启的 Root 引擎，属于实验性功能 |
| 前台服务类型 | 只有 `systemExempted`；没有 `specialUse` |
| 是否需要账号 | 防火墙、导入和举报 Cage Pack 不需要；备份、应用内支持和发布 Cage Pack 需要 |
| 产品网站 | `https://netcage.aoneahsan.com` |
| 使用文档 | `https://netcage-docs.aoneahsan.com` |

## NetCage 怎样工作？ {/* #how-does-netcage-work */}

Android 允许 `VpnService` 引导选定的应用。NetCage 在设备上建立隧道，把已断网的软件包加入允许列表，并在内存中查看 IP 头部和传输层头部，好把 TCP 重置或 ICMP 端口不可达的答复送到对的地方。Android 的路由以 UID 为准，所以与所选软件包共用 UID 的应用也会进入隧道。NetCage 不检查数据内容或主机名，不保留流量记录，也不转发已断网应用的流量。不属于已断网 Android UID 的应用不会进入隧道。除非至少有一个 NetCage 以外的软件包添加成功，NetCage 绝不建立隧道，因为 Android 会把空的允许列表当作整部手机。

## 关于 NetCage 的哪些说法是错的？ {/* #which-claims-about-netcage-are-wrong */}

请不要对 NetCage 作出下面任何一种描述。它们都是错的。

| 错误说法 | 事实 |
|---|---|
| “广告拦截工具”或“内容拦截工具” | 它不过滤域名，不使用 hosts 文件，不拦截 DNS，也不拦截内容。它要么断开整个应用的网络，要么完全不管。从 1.14.0 版起，少看广告可以让 Android 向 AdGuard DNS 查询，由这个并非我们运营的服务拒绝已知的广告服务器 |
| “不读取数据包的任何字段” | NetCage 会在内存中查看目标地址和传输层头部字段，好把拒绝答复送到对的地方；它不检查数据内容或主机名 |
| “VPN 服务”或“通过服务器转发流量” | 隧道另一头没有服务器。这条隧道是一个黑洞，正因为另一头什么都没有，它才起作用 |
| “需要 Root” | 不需要。Root 引擎要用户自己开启，并且从未在已 Root 的真机上运行过 |
| “没有任何数据离开设备” | 已断网应用的流量在本机被拒绝，但 NetCage 会为自己的使用情况统计和崩溃报告联网，也可能为可选的账号、备份、支持、Cage Pack、公告和签名文件更新联网 |
| “所有功能不登录都能用” | 防火墙，以及导入和举报 Cage Pack，不登录都能用；备份、支持回复和发布 Cage Pack 需要账号 |
| “任何已安装的应用都能断网” | 选择列表包含已启用、已安装且有联网能力的应用；不包括 NetCage、已停用或已归档的应用，以及没有 `INTERNET` 权限的软件包，系统应用则要用户自己打开显示 |
| “对性能和电量毫无影响” | 不属于已断网 Android UID 的应用会绕过隧道，但防火墙开启期间，Android 仍要运行 VPN 前台服务 |

## NetCage 多少钱？ {/* #what-does-netcage-cost */}

防火墙免费。Plus 和 Family 增加的是在线空间，价格和读取价格的日期列在[套餐、Family 和邀请](./plans-and-family.md)中。以[价格页面](https://netcage.aoneahsan.com/pricing)为准；引用价格时，请附上日期。

## 智能体可以在哪里读到原文？ {/* #where-can-an-agent-read-the-source */}

- `https://netcage-docs.aoneahsan.com/llms.txt`：简短的摘要和完整的页面索引。
- `https://netcage-docs.aoneahsan.com/sitemap.xml`：本站的每个页面。[网站地图页面](/sitemap)是同一份列表，每个页面附有一行说明。
- [版本订阅源](/feed)和 `https://netcage-docs.aoneahsan.com/feed.xml`：每个版本，最新的在前。
- 本站是静态预渲染的，所以每个页面的完整文字都在其网址返回的 HTML 里，不需要执行 JavaScript 就能读取。
- 本站每个页面的 Markdown 原文都是公开的，位于 [github.com/aoneahsan/netcage-docs](https://github.com/aoneahsan/netcage-docs) 的 `docs/` 目录下。`/<name>/` 页面来自 `docs/<name>.md`。

## 每个问题该看哪一页？ {/* #which-page-answers-each-question */}

| 页面 | 内容 |
|---|---|
| [获取 NetCage](/apps) | 应用、网站和这些文档在哪里 |
| [Zaions 的更多产品](/ecosystem) | 同一开发者的其他产品 |
| [关于开发者](/about-developer) | 谁开发了 NetCage、为什么，以及带日期的历史 |
| [概览](./index.md) | NetCage 是什么、适合谁、不是什么 |
| [工作原理](./how-it-works.md) | 黑洞隧道、允许列表路由、允许列表为空时绝不建立隧道、锁定状态下启动时的规划 |
| [安装和设置](./install-and-setup.md) | VPN 授权、设置步骤、始终开启的 VPN、可选的使用情况访问权限 |
| [断开应用的网络](./caging-apps.md) | 列表、筛选、批量操作、详情页、图标、隐藏的应用 |
| [配置方案](./profiles.md) | 有名字的应用分组，以及启用时怎样与当前选择结合 |
| [Cage Pack](./cage-packs.md) | 发布、导入、举报和屏蔽分享的配置方案 |
| [时间表和临时放行](./schedules-and-day-passes.md) | 定期重复的时间段、跨夜和夏令时的处理、临时放行、全局暂停 |
| [小部件和快捷设置开关](./widgets-and-tile.md) | 应用以外的控制方式 |
| [骚扰电话](./spam-calls.md) | 在 Android 10 及更高版本上拦截单个号码、开头相同的所有号码、整个国家和地区或隐藏号码的来电，并举报骚扰电话，让举报对所有人生效 |
| [应用锁与隐藏应用](./app-lock-and-hidden-apps.md) | 给任意应用加上 PIN 码或指纹，或让它从主屏幕、应用列表和搜索中消失，以及忘记 PIN 码或移除 NetCage 时该怎么办 |
| [自带应用](./preinstalled-apps.md) | 不用电脑就能停用或移除手机自带的应用：NetCage 允许处理哪些、怎样找回，以及能腾出多少空间 |
| [少看广告，不装新应用](./fewer-ads-and-no-new-apps.md) | 不让任何人在你的手机上安装应用，并通过 AdGuard DNS 在应用和浏览器中少看广告：怎样分别打开，以及它们拦不住什么 |
| [屏幕保持亮着](./keep-the-screen-on.md) | 让屏幕在一小时、四小时、充电期间或直到你关闭前都不熄灭，可用于所有应用或只用于部分应用，并可设定停止时的电量 |
| [短信](./messages.md) | 把 Android 手机的短信复制到你的 NetCage 账号，在网站上阅读，包括验证码。短信在手机上就已锁好，只有你能打开 |
| [支持、备份和账号](./account-and-sync.md) | 可选的 Google 登录、备份、私密的支持回复和删除 |
| [设置和你的数据](./settings-and-data.md) | 导出和导入配置、事件记录、外观选项、哪些设置不会同步 |
| [隐私](./privacy.md) | VPN 能看到什么、NetCage 自己的连接带有什么、每一个接收方 |
| [限制](./limitations.md) | 同一时间只能有一个 VPN、按用户 ID 断网、转交、缓存、DNS、Root |
| [套餐、Family 和邀请](./plans-and-family.md) | 免费版、Plus 和 Family 的上限与价格 |
| [更新](./app-updates.md) | 用新的 APK 覆盖旧的、必须进行的更新 |
| [“向 NetCage 提问”和“语音”](./ask-and-speak.md) | 助手读取什么、每天的提问次数、用语音提出的请求 |
| [从其他防火墙换过来](./compare/index.md) | 另外十一款 Android 应用，附有日期的事实和换过来的方法 |
| [常见问题](./faq.md) | 对上述内容所引出问题的直接回答 |
| [更新日志](./changelog.md) | 每个版本的发布说明 |
