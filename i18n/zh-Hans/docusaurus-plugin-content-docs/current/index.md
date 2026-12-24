---
title: 设置 NetCage，了解它的限制
description: NetCage Android 防火墙的首次设置、大家最常打开的指南、怎样让防火墙整夜保持开启，以及按应用断网做不到什么。
slug: /
sidebar_position: 1
sidebar_label: 概览
tags: [overview, android, firewall]
last_update:
  date: 2026-12-22
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"这些页面讲的是哪个版本？","acceptedAnswer":{"@type":"Answer","text":"@@DATE_LONG_1_14_0@@发布的 NetCage 1.14.0。更新日志列出了每个版本新增的内容，你可以据此判断这里讲到的界面是否已经在你的手机上。"}},{"@type":"Question","name":"NetCage 在 Google Play 上吗？","acceptedAnswer":{"@type":"Answer","text":"不在。它是从 NetCage 网站下载的签名 APK。Android 可能会请你允许所用的浏览器或文件管理器安装应用；有新版本时，NetCage 会自己告诉你。"}},{"@type":"Question","name":"今天早上防火墙是关着的，该看哪里？","acceptedAnswer":{"@type":"Answer","text":"检查三件事：是不是另一个 VPN 占用了通道，是不是电池设置在后台停止了 NetCage，以及你选的应用是不是都已恢复联网或正在临时放行。“设置”里的事件记录会告诉你是哪一种。"}},{"@type":"Question","name":"我的规则保存在哪里？","acceptedAnswer":{"@type":"Answer","text":"在手机上。没有账号时，它们不会去别的地方。你可以把它们导出为文件，也可以用 Google 登录，保留多个版本的备份。导入文件会替换你的配置，不会把两份合并。"}},{"@type":"Question","name":"可以先拿一个应用试试，再全部还原吗？","acceptedAnswer":{"@type":"Answer","text":"可以。恢复这个应用联网后，它立刻就能照常连接，应用里面什么都没有改动。如果你卸载 NetCage，所有应用都会重新在线。"}},{"@type":"Question","name":"这里没有我要的答案怎么办？","acceptedAnswer":{"@type":"Answer","text":"“帮助”界面上的“向 NetCage 提问”会替你在这些页面里查找。如果这里没有讲到，请从“设置 › 关于 › 获取帮助”写信给我们，或使用网站上的联系页面。团队里会有真人回答。"}}]})}
  </script>
</head>

NetCage 是一款按应用控制的 Android 防火墙：它拒绝你选中的应用通过 Wi-Fi 和移动数据联网，手机上的其他应用照常在线。本站就是它的使用手册。

**获取应用：** [下载签名的 APK](https://netcage.aoneahsan.com/download)，适用于 Android 8.0 及以上版本。不需要 Root，也不需要账号。[套餐和价格](https://netcage.aoneahsan.com/pricing)在网站上，[获取 NetCage](/apps) 列出了所有发布的地方。

你手机上有个应用不该联网。想到这里之后该做什么，这些页面都会讲到：安装 NetCage、断开那个应用的网络、让它一直断着，以及知道什么时候仍可能有东西漏出去。

NetCage 靠占用 Android 的 VPN 通道来工作，大家带到这里的问题，大多都从这一点开始。所以你只想断开一个游戏的网络，Android 却来问你 VPN 的事；所以手机可能提示 VPN 无法访问互联网，这话没错，也没有害处；所以你工作用的 VPN 和 NetCage 不能同时运行。[工作原理](./how-it-works.md)讲的是这条隧道，[限制](./limitations.md)讲的是它够不到的地方。

其余的多半取决于你的手机。电池设置决定明天早上防火墙还开不开着；Android 有一个开关叫**屏蔽未使用 VPN 的所有连接**，它会把你没有断网的应用也全部切断。[安装和设置](./install-and-setup.md)会按手机提问的顺序把这两件事讲清楚。

还在犹豫？[NetCage 网站](https://netcage.aoneahsan.com)展示了应用本身。如果你已经在用别的防火墙，请先看看[换过来会得到什么、失去什么](./compare/index.md)。有些人还是留在原处更好。

## 你的手机首先需要什么 {/* #what-your-phone-needs-first */}

NetCage 要的很少，而且每一样你都可以收回。

- **Android 8.0 或以上版本。** 不需要 Root，也不需要电脑。APK 来自网站，所以 Android 会问一次，是否允许你用的浏览器或文件管理器安装应用。
- **Android 的 VPN 授权。** 没有这一项，防火墙无法运行。Android 对每个 VPN 应用都显示同样的警告；NetCage 会先说明自己怎样使用这个通道。
- **通知（Android 13 及以上版本）。** 防火墙运行期间，Android 要求显示一条持续的通知。允许通知后，这条通知上会有**暂停 15 分钟**和**停止**；不允许的话，这项服务仍会出现在 Android 的活动应用列表里。
- **电池豁免。** 不是必需的，但在大多数手机上，防火墙能不能整夜开着就看它。
- **使用情况访问权限（如果你想看流量总量）。** 它只用来显示每个应用的**流量用量**，别无他用。断网从不依赖它。

时间表不需要任何定时权限。NetCage 根本没有精确闹钟权限，所以也没有这一步；[设置指南](./install-and-setup.md#do-schedules-need-a-timing-permission)说明了没有它时怎样准时。

## 从这里开始 {/* #start-here */}

1. [安装 APK](./install-and-setup.md#how-do-i-install-netcage)。打开之前，把它的 SHA-256 与网站首页上的值核对。
2. [让 NetCage 使用 VPN 通道](./install-and-setup.md#why-does-netcage-need-vpn-permission)。它会先说明自己，然后由 Android 询问。在你同意之前，任何应用都无法断网。
3. [断开一个应用的网络](./caging-apps.md#how-do-i-cage-one-app)：拨一下它那一行的开关，再打开那个应用。它应该会说没有网络。
4. [让 NetCage 不受电池优化限制](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background)，这样你睡觉时，Android 就不太会停止防火墙。
5. 如果希望防火墙在重启后自己恢复，请[开启“始终开启的 VPN”](./install-and-setup.md#how-do-i-turn-on-always-on-vpn)。它下面的那个开关请保持关闭。

## 常用指南 {/* #popular-guides */}

- [断开应用的移动数据，保留 Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule)：每种网络各有一条规则，在应用详情页里设置。
- [一次断开所有浏览器或游戏的网络](./caging-apps.md#how-do-i-cage-or-release-several-apps)：先筛选列表，再把显示的应用一起断网，还可以撤销。
- [到点断网](./schedules-and-day-passes.md)：晚上、上课时间或整夜，以及调时钟时会怎样。
- [让一个应用出来十分钟](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass)：临时放行，时间一到自己结束。
- [把一组应用存成配置方案](./profiles.md)：工作、出行或学习，一次启用。
- [从通知栏开关防火墙](./widgets-and-tile.md)：快捷设置开关和主屏幕小部件。
- [骚扰电话](./spam-calls.md)：在 Android 10 及更高版本上拦截单个号码、开头相同的所有号码、整个国家和地区或隐藏号码的来电，并举报骚扰电话，让举报对所有人生效。
- [应用锁与隐藏应用](./app-lock-and-hidden-apps.md)：给任意应用加上 PIN 码或指纹，或让它从主屏幕、应用列表和搜索中消失，以及忘记 PIN 码或移除 NetCage 时该怎么办。
- [自带应用](./preinstalled-apps.md)：不用电脑就能停用或移除手机自带的应用：NetCage 允许处理哪些、怎样找回，以及能腾出多少空间。
- [少看广告，不装新应用](./fewer-ads-and-no-new-apps.md)：不让任何人在你的手机上安装应用，并通过 AdGuard DNS 在应用和浏览器中少看广告：怎样分别打开，以及它们拦不住什么。
- [屏幕保持亮着](./keep-the-screen-on.md)：让屏幕在一小时、四小时、充电期间或直到你关闭前都不熄灭，可用于所有应用或只用于部分应用，并可设定停止时的电量。
- [短信](./messages.md)：把 Android 手机的短信复制到你的 NetCage 账号，在网站上阅读，包括验证码。短信在手机上就已锁好，只有你能打开。
- [把你的配置发给别人](./cage-packs.md)：Cage Pack 送到时是未启用的，对方可以先看看再用。
- [换新手机](./account-and-sync.md#how-does-backup-work)：用 Google 登录后可以选用备份，也可以自己带一个文件过去。
- [安装更新](./app-updates.md)：没有商店替你更新，所以这里讲怎样做，以及 Android 为什么可能拒绝某个文件。
- [看看 Plus 和 Family 多了什么](./plans-and-family.md)：上限和价格并排列出。三个套餐里的防火墙都一样。
- [看看哪些数据会离开手机](./privacy.md)：每一家服务商、它收到什么，以及从什么时候开始。

## 弄懂 NetCage 的四个要点 {/* #four-ideas-that-explain-most-of-netcage */}

大家遇到的意外，几乎都能归到其中一条。先读一遍，手册的其余部分读起来会快得多。

### 防火墙是一条不通向任何地方的隧道 {/* #the-cage-is-a-tunnel-that-goes-nowhere */}

NetCage 占用 Android 的 VPN 通道，建立一条在手机上就到头的隧道。Android 把你断网的应用引入隧道，NetCage 对每次连接都答复拒绝：能把答复送到时，发送 TCP 重置或 ICMP“端口不可达”；送不到时，就保持沉默。什么都不会转发，所以没有服务器，没有要跑的测速，也没有要选的国家。没有断网的应用从不进入隧道。就连已断网应用的 DNS 查询，也进入同一条隧道，得到同样的拒绝；NetCage 自己不设置任何 DNS 服务器。详情见[工作原理](./how-it-works.md#how-does-the-local-tunnel-refuse-a-connection)。

### Android 按 UID 区分应用，不按名称 {/* #android-sorts-apps-by-uid-not-by-name */}

Android 给每个应用一个用户 ID，VPN 的路由就按这些 ID 来分。大多数应用独占一个。少数应用共用一个，通常因为出自同一家公司，Android 无法把它们分开引导。断开其中一个的网络，其余的也会一起断网。[为什么有些应用会一起断网？](./caging-apps.md#why-are-some-apps-caged-together)会告诉你怎样看出来。

### 时间表只会增加断网 {/* #schedules-only-ever-add */}

你可以手动断开一个应用的网络，也可以通过配置方案或时间表。它们是累加的。两个重叠的时间表，会让应用在两段时间里都断网；时间表结束时，绝不会让你手动断网的应用恢复联网。只有三种情况能让已断网的应用出来：你恢复它联网、[临时放行](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass)正在生效，或你用**暂停 15 分钟**或总开关把全部暂停。暂停不会改变你的任何选择。[多个时间表怎样叠加？](./schedules-and-day-passes.md#how-do-schedules-combine)用一个例子讲了一遍。

### 网络规则跟随手机的默认网络 {/* #a-network-rule-follows-the-phones-default-network */}

“仅断移动数据”是按 Android 此刻的默认网络来判断的。一个应用看不到另一个应用的每条连接走哪种网络，所以规则在手机从 Wi-Fi 切换到移动数据时改变，而不是逐条连接改变。[限制](./limitations.md#why-do-transport-rules-follow-the-default-network)解释了原因。

## 第一周，每天一小步 {/* #your-first-week-a-step-a-day */}

初始设置能让防火墙跑起来。剩下的，我们会按这个顺序学：每天一件小事，让每项功能先用上一天，再学下一项。

1. **断开一个应用的网络，看看记录。** 挑一个你很少用的应用，断开它的网络，打开它，再打开[事件记录](./settings-and-data.md#how-do-i-read-the-event-log)。你会看到防火墙开启、应用断网。记录留在手机上，从不上传。
2. **让一个应用只断一种网络。** 打开应用详情页，只断开它的移动数据。把 Wi-Fi 关掉再打开，看规则怎样跟随默认网络。
3. **建一个配置方案。** 把同类的应用放在一起，例如上班时不想看到的所有应用，然后[一次启用](./profiles.md#how-do-i-activate-a-profile)。
4. **给配置方案加上时间表。** 设好星期和时间。快到开始或结束时，Android 可能会显示一条静音通知，写着“点按可管理”：那是 NetCage 提前醒来，好让变化准时发生。[到点时会发生什么](./schedules-and-day-passes.md#what-happens-at-a-boundary)解释了这种唤醒。
5. **试一次临时放行。** 在已断网应用的详情页里，选择 5 分、15 分、1 小时，或自定义时长，最长 720 分钟。那一行会显示何时重新断网，点**取消**可以提前结束。
6. **把开关放在顺手的地方。** 添加控制总开关的[快捷设置开关](./widgets-and-tile.md#how-do-i-add-the-quick-settings-tile)，或把几个应用固定到主屏幕小部件。
7. **留一份副本。** 把[配置导出](./settings-and-data.md#how-do-i-export-a-configuration)为文件，或用 Google 登录，让[备份](./account-and-sync.md#how-does-backup-work)替你保留各个版本。

## 感觉不对劲的时候 {/* #when-something-isnt-right */}

从你看到的现象找起。每一行都指向讲这件事的页面。

| 你看到的 | 通常的原因 | 阅读 |
| --- | --- | --- |
| Android 提示 VPN 无法访问互联网 | 这说明隧道在正常工作：它本来就没有通往外部的网络 | [限制](./limitations.md#why-does-android-say-the-vpn-has-no-internet) |
| 早上发现防火墙关了 | 电池设置停止了服务，或手机重启过，而“开机自动启动”没有打开 | [让防火墙保持运行](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) |
| NetCage 显示 VPN 授权被收回 | 另一个 VPN 占用了通道 | [同一时间只能有一个 VPN](./limitations.md#why-can-only-one-vpn-run) |
| 已断网的应用还在显示信息流 | 它显示的是之前存下的内容 | [缓存的内容](./limitations.md#why-does-cached-content-remain) |
| 已断网应用里的链接还是打开了 | 浏览器用自己的网络打开了它 | [转交](./limitations.md#why-can-a-handoff-still-connect) |
| 断开一个应用，两个应用都离线了 | 它们共用一个 Android UID | [一起断网](./caging-apps.md#why-are-some-apps-caged-together) |
| 列表里找不到某个应用 | 它是系统应用、已停用、已归档，或从不申请联网 | [列表里会出现什么](./caging-apps.md#what-appears-in-the-list) |
| 所有应用都断了网 | Android 的**屏蔽未使用 VPN 的所有连接**打开了 | [让它保持关闭](./limitations.md#why-should-block-connections-without-vpn-stay-off) |
| Android 不肯安装新版本 | 那个文件不是用 NetCage 的密钥签名的 | [更新](./app-updates.md#why-does-android-refuse-the-new-version) |
| Cage Pack 链接显示不可用 | 被发布者移除、正在审核，或发布者的账号已经不在 | [Cage Pack](./cage-packs.md#why-is-a-cage-pack-unavailable) |
| 装有身份验证器的手机丢了 | 使用恢复码 | [两步登录](./two-step-sign-in.md#what-if-i-lose-my-phone) |

如果都对不上，[限制](./limitations.md#what-should-i-do-if-the-cage-stops)列出了防火墙停止时要检查的三件事。

## 应用里的东西在哪里 {/* #where-things-live-in-the-app */}

这里的菜单名称和应用里显示的一样。Android 自己的设置，各家手机会略有不同。

| 想做什么 | 打开 |
| --- | --- |
| 补完初始设置要求的权限 | **设置 › 高级 › 初始设置与权限** |
| 在列表中显示系统应用 | **设置 › 运行方式 › 显示系统应用** |
| 重启后让防火墙恢复 | **设置 › 运行方式 › 开机自动启动** |
| 更改自定义临时放行的起始时长 | **设置 › 运行方式 › 默认临时放行时长** |
| 找回你隐藏的应用 | **设置 › 数据 › 隐藏的应用** |
| 移除这部手机上已经没有的应用的规则 | **设置 › 数据 › 不在这部设备上的应用的规则** |
| 取消屏蔽 Cage Pack 发布者 | **设置 › 数据 › 已屏蔽的发布者** |
| 选择应用图标的样子 | **设置 › 外观 › 应用图标** |
| 登录，或恢复较早的备份 | **设置 › 账号**，然后选**备份版本** |
| 查看你发布的 Cage Pack | **设置 › 账号 › 你的 Cage Pack** |
| 邀请别人加入 Family | **设置 › 账号 › Family** |
| 开启两步登录 | **设置 › 账号 › 安全** |
| 删除云端账号 | **设置 › 账号 › 删除账号** |
| 写信给团队 | **设置 › 关于 › 获取帮助** |
| 试用实验性的 Root 引擎 | **设置 › Root 引擎** |

Android 的“始终开启的 VPN”开关在手机自己的设置里，通常位于**网络和互联网 › VPN**，点 NetCage 旁边的齿轮就能看到。[安装和设置](./install-and-setup.md#how-do-i-turn-on-always-on-vpn)写有完整路径。

## 换新手机 {/* #moving-to-a-new-phone */}

把配置带过去有两种办法，各适合不同的人。

**自己带一个文件过去。** 在旧手机上[导出配置](./settings-and-data.md#how-do-i-export-a-configuration)。在新手机上安装 NetCage，允许它使用 VPN 通道，再[导入文件](./settings-and-data.md#how-do-i-import-a-configuration)。不需要账号。导入会替换新手机上原有的一切，并且会先检查：如果文件来自更新版本的 NetCage，或被改坏了，会整个拒绝，而不是只应用一半。如果应用在中途被关掉，下次启动时会先把导入做完，然后才读取你的规则。

**用 Google 登录来备份。** 打开**同步这部设备**，NetCage 就会保留多个版本的规则、配置方案、时间表、偏好设置、隐藏和固定的应用，以及自定义图标的引用。在新手机上登录后，它会问你保留哪一份：**使用账号里的配置**，还是**使用这部手机的配置**；在你选择之前，什么都不会替换。[备份版本](./account-and-sync.md#how-do-i-restore-an-earlier-backup)可以让你回到更早的一份。

无论哪种办法，都有两样东西带不走：正在生效的临时放行，和正在进行的暂停。它们都是按旧手机的时钟算的截止时间，所以不会跟着走。新手机上没有的应用，它的规则会留在**设置 › 数据 › 不在这部设备上的应用的规则**里，直到你安装该应用或移除规则。

## 哪些东西留在手机上 {/* #what-stays-on-the-phone */}

你的规则、配置方案、时间表和事件记录都在手机上。没有登录时，除非你自己导出文件，它们哪儿也不去。用 Google 登录后，会多出多个版本的备份、支持回复、自定义图标存储，以及发布 Cage Pack 的功能；每一项只存储它需要的内容，不会更多。防火墙本身只读取生成拒绝答复所需的头部字段，不记录已断网的应用想访问什么，也从不看到你允许联网的应用。

有一样东西不管你登不登录都在运行：使用情况统计和崩溃报告从首次启动起就开启，NetCage 会告诉你一次。它们不会收到包名、配置方案名称或搜索文字。[隐私](./privacy.md#which-providers-can-receive-data)列出了每一家服务商和它收到的内容。

## 套餐，长话短说 {/* #plans-briefly */}

免费版、Plus 和 Family 用的是同一个防火墙。断网、配置方案、时间表、临时放行、小部件、快捷设置开关和事件记录，都不需要套餐，也不需要账号。不同的是你的账号在线上有多大空间：保留多少个备份版本，能放多少个自定义图标和已发布的 Cage Pack，每天能向 NetCage 提问多少次。[套餐、Family 和邀请](./plans-and-family.md)并排列出了各项数字，网站的[价格页面](https://netcage.aoneahsan.com/pricing)则是选择套餐的地方。

## 从别的应用换过来 {/* #coming-from-another-app */}

如果手机上已经有别的防火墙或过滤应用，换之前请先读它的对比页面。每一页都写明你会保留什么、失去什么，以及什么情况下还是不换为好。请记住，同一时间只有一个应用能占用 VPN 通道。

- 按应用控制的防火墙：[NetGuard](./compare/netguard.md)、[Firewall No Root](./compare/firewall-no-root.md) 和 [Karma Firewall](./compare/karma-firewall.md)。
- 功能更多的防火墙：[Rethink](./compare/rethinkdns.md)、[InviZible Pro](./compare/invizible-pro.md) 和 [TrackerControl](./compare/trackercontrol.md)。
- 在应用内部起作用的过滤工具，这是 NetCage 不做的：[Blokada](./compare/blokada.md) 和 [AdGuard](./compare/adguard-android.md)。
- 主要是看流量，而不是拦流量的应用：[GlassWire](./compare/glasswire.md) 和 [PCAPdroid](./compare/pcapdroid.md)。
- Root 防火墙：[AFWall+](./compare/afwall-plus.md)，它不占用 VPN 通道。

## 十种语言 {/* #ten-languages */}

点这些页面顶部的地球图标，可以用英语、简体中文、印地语、西班牙语、阿拉伯语、法语、巴西葡萄牙语、俄语、日语或乌尔都语打开同一个页面。[NetCage 网站](https://netcage.aoneahsan.com)也有同样的十种语言。Android 应用从 1.7.0 版起也是如此：点应用里的地球图标，或打开**设置**，选择**语言**。更早版本的应用是英文的。

## 让 NetCage 保持最新 {/* #keeping-netcage-up-to-date */}

NetCage 不是从商店安装的，所以没有商店替你更新。应用会替你检查，有新版本时告诉你；你从网站下载新的 APK，直接覆盖安装，配置会保留。从 1.5.0 起，小的文字修正也会以签名文件的形式送达，NetCage 下次启动时生效。凡是增加功能或权限的更改，仍然要通过新的 APK。每次下载新文件，都请像第一次那样，把它的 SHA-256 与网站首页上的值核对。[更新](./app-updates.md)讲了具体步骤，[更新日志](./changelog.md)列出了每个版本的变化。

## 这些页面里的用词 {/* #words-these-pages-use */}

| 用词 | 在这里的意思 |
| --- | --- |
| 已断网 | 在规则指定的网络上，应用的新连接会被拒绝。 |
| 恢复联网 | 应用回到正常的网络。它里面什么都没有改动。 |
| 总开关 | 开启或关闭整个防火墙，可以在应用里，也可以用快捷设置开关，不会改动你的任何选择。 |
| 配置方案 | 一组有名字的应用，一起断网，一起恢复。 |
| 时间表 | 在哪些日期和时间，自动断开一个配置方案或一个应用的网络。 |
| 临时放行 | 让已断网的应用限时联网，1 到 720 分钟。 |
| 暂停 15 分钟 | 防火墙通知上的按钮，让所有断网暂停十五分钟。 |
| Cage Pack | 以链接形式发布的配置方案；送到时是未启用的。 |
| UID | Android 给应用的用户 ID。路由按 UID 来分，所以有些应用会一起断网。 |
| 引擎 | 执行断网的方式：默认是 VPN 引擎，另有实验性的 Root 引擎。 |
| 事件记录 | 手机上关于防火墙做过什么的记录。它从不上传。 |
| 文字文件 | 从 1.5.0 起有的签名文字更新，不用新的 APK 就能更改措辞。 |

## 得到答案 {/* #getting-an-answer */}

应用的“帮助”界面和网站的“帮助”页面上都有**向 NetCage 提问**，它根据这些页面回答，并附上所用页面的链接。它只会收到你的问题，绝不会收到你手机的详情，所以它能告诉你时间表怎样运行，却说不出你的时间表为什么三点钟停了；那要看事件记录。如果这些页面没有讲到，[“向 NetCage 提问”和“语音”](./ask-and-speak.md)说明了怎样联系到真人：可以写，也可以在网站上用语音说出请求。如果你更想问自己常用的 AI 助手，就让它读[供 AI 智能体阅读的页面](./for-agents.md)，那里直白地写明了事实，也列出了关于 NetCage 的错误说法。

写信给团队时，附上三样信息可以少一次来回：你原本以为防火墙会怎样、事件记录在那段时间显示了什么，以及你的手机厂商和 Android 版本。不需要列出你断网的应用。如果上次云端同步失败了，应用会自己附上我们需要的几项诊断信息，其中绝不会有已断网应用的名称。

## 大家最先问的问题 {/* #questions-people-ask-first */}

### 这些页面讲的是哪个版本？ {/* #which-version-do-these-pages-describe */}

@@DATE_LONG_1_14_0@@发布的 NetCage 1.14.0。更新日志列出了每个版本新增的内容，你可以据此判断这里讲到的界面是否已经在你的手机上。

### NetCage 在 Google Play 上吗？ {/* #is-netcage-on-google-play */}

不在。它是从 NetCage 网站下载的签名 APK。Android 可能会请你允许所用的浏览器或文件管理器安装应用；有新版本时，NetCage 会自己告诉你。

### 今天早上防火墙是关着的，该看哪里？ {/* #the-cage-was-off-this-morning-where-do-i-look */}

检查三件事：是不是另一个 VPN 占用了通道，是不是电池设置在后台停止了 NetCage，以及你选的应用是不是都已恢复联网或正在临时放行。“设置”里的事件记录会告诉你是哪一种。

### 我的规则保存在哪里？ {/* #where-are-my-rules-kept */}

在手机上。没有账号时，它们不会去别的地方。你可以把它们导出为文件，也可以用 Google 登录，保留多个版本的备份。导入文件会替换你的配置，不会把两份合并。

### 可以先拿一个应用试试，再全部还原吗？ {/* #can-i-try-it-on-one-app-and-undo-everything */}

可以。恢复这个应用联网后，它立刻就能照常连接，应用里面什么都没有改动。如果你卸载 NetCage，所有应用都会重新在线。

### 这里没有我要的答案怎么办？ {/* #what-if-my-question-isnt-answered-here */}

“帮助”界面上的“向 NetCage 提问”会替你在这些页面里查找。如果这里没有讲到，请从“设置 › 关于 › 获取帮助”写信给我们，或使用网站上的联系页面。团队里会有真人回答。

---

NetCage 由 [Zaions](https://zaions.com) 的 [Ahsan Mahmood](https://aoneahsan.com) 开发，[NetCage 项目页面](https://aoneahsan.com/projects/com.aoneahsan.netcage)讲述了它的历史。他为什么做它、每一步在什么时候，见[关于开发者](/about-developer)。我们也做[别的产品](/ecosystem)。这里的每个页面都列在[网站地图](/sitemap)上。本页上次更改于 <time dateTime="2026-12-22">2026 年 12 月 22 日</time>。
