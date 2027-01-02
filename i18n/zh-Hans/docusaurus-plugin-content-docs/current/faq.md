---
title: "NetCage 常见问题：VPN、耗电和账号"
sidebar_label: 常见问题
description: "关于 NetCage 的回答：本地 VPN、能列出哪些应用、账号和套餐、Cage Pack、耗电、持续显示的通知，以及怎样让防火墙重新开启。"
sidebar_position: 12
tags: [faq, troubleshooting]
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"NetCage 能拦截广告吗？","acceptedAnswer":{"@type":"Answer","text":"不能。NetCage 不是广告拦截工具，也不是内容拦截工具。它拒绝的是整个应用联网；对于你允许联网的应用，它不会过滤其中的广告、跟踪器、域名、网站、DNS 应答或内容。从 1.14.0 版起，少看广告可以让 Android 向 AdGuard DNS 查询，由这个并非我们运营的服务拒绝已知的广告服务器。"}},{"@type":"Question","name":"它会拖慢手机，或很耗电吗？","acceptedAnswer":{"@type":"Answer","text":"不属于已断网 Android UID 的应用不会进入 NetCage 的隧道，所以 NetCage 不处理它们的流量。防火墙开启期间，Android 仍要运行 VPN 前台服务，所以 NetCage 不承诺对整部手机完全没有消耗。"}},{"@type":"Question","name":"为什么 Android 提示“VPN 无法访问互联网”？","acceptedAnswer":{"@type":"Answer","text":"NetCage 的本地隧道没有通往外部的网络路径，所以 Android 可能会提示无法访问互联网。对你断网的应用来说，这正是设计好的边界。如果显示防火墙已关闭或 VPN 授权被收回，请查看 NetCage 自己的状态。"}},{"@type":"Question","name":"可以同时使用另一个 VPN 吗？","acceptedAnswer":{"@type":"Answer","text":"不可以。Android 同一时间只允许一个 VPN 运行，所以连接另一个 VPN 会取代 NetCage，断网设置停止生效，直到你切换回来。NetCage 会显示 VPN 授权被收回，不会为了重试而与你选择的 VPN 争抢。"}},{"@type":"Question","name":"需要 Root 吗？","acceptedAnswer":{"@type":"Answer","text":"不需要。受支持的引擎在 Android 8.0 及以上版本上使用 Android 的 VPN 通道。可选的 Root 引擎是实验性的，默认关闭，未在已 Root 的真机上验证。"}},{"@type":"Question","name":"应用已断网，为什么还能显示内容？","acceptedAnswer":{"@type":"Answer","text":"断网会阻止新的网络连接，但不会清除应用已经缓存的内容。本地播放也可以继续；如果把链接交给不属于已断网 Android UID 的应用，用的就是那个应用的正常网络。"}},{"@type":"Question","name":"为什么列表里没有某个应用？","acceptedAnswer":{"@type":"Answer","text":"NetCage 列出已启用、已安装，并且申请了 Android INTERNET 权限的应用。它不列出自己、已停用或已归档的应用，以及没有联网能力的软件包；只有打开“显示系统应用”，才会出现系统应用。"}},{"@type":"Question","name":"NetCage 能看到我浏览什么吗？","acceptedAnswer":{"@type":"Answer","text":"NetCage 会在内存中读取目标地址和传输层头部字段，好在本机把拒绝答复送到对的地方。它不检查数据包内容，不解析主机名，也不保留 DNS、URL 或流量记录。"}},{"@type":"Question","name":"需要账号吗？","acceptedAnswer":{"@type":"Answer","text":"防火墙，以及导入和举报 Cage Pack，不登录都能使用。云端备份、应用内支持和发布 Cage Pack 需要用 Google 登录，因为它们的记录需要有归属。"}},{"@type":"Question","name":"需要套餐吗？","acceptedAnswer":{"@type":"Answer","text":"不需要。断网、配置方案、时间表、临时放行、小部件、快捷设置开关和事件记录都在手机上运行，每个套餐都有，有没有账号都一样。"}},{"@type":"Question","name":"“向 NetCage 提问”是什么？","acceptedAnswer":{"@type":"Answer","text":"“向 NetCage 提问”根据公开文档回答，并附上所用页面的链接。它只会收到你的问题，不涉及你的手机、应用和账号。"}},{"@type":"Question","name":"断开应用的网络，会改动应用本身吗？","acceptedAnswer":{"@type":"Answer","text":"不会。断网只影响网络的走向。应用不会被修改、停用、清除数据或卸载。共用一个 Android UID 的应用里，最后一个仍断网的软件包恢复联网后，这个 UID 就会恢复正常的网络。"}},{"@type":"Question","name":"可以断开移动数据，但保留 Wi-Fi 吗？","acceptedAnswer":{"@type":"Answer","text":"可以。应用详情页的“断开哪种网络”那一行，每种网络各有一个开关。规则按手机当前的默认网络判断，而不是按每个套接字走哪种网络判断。"}},{"@type":"Question","name":"手机重启后，防火墙还在吗？","acceptedAnswer":{"@type":"Answer","text":"如果打开了“开机自动启动”、总开关是开着的，并且有已保存的规则或时间表处于生效状态，就可以恢复。Android 的“始终开启的 VPN”设置是启动服务的另一种方式；手机厂商的后台管理仍可能干扰它。"}},{"@type":"Question","name":"防火墙自己停了，为什么？","acceptedAnswer":{"@type":"Answer","text":"检查是不是另一个 VPN 占用了通道，是不是 Android 停止了前台服务，以及选中的应用是不是目前都已恢复联网或已暂停。解决 NetCage 显示的原因，然后重新开启防火墙；VPN 服务停止期间，选中的应用会使用正常的网络，前提是 Android 的“屏蔽未使用 VPN 的所有连接”设置保持关闭。"}},{"@type":"Question","name":"卸载已断网的应用后会怎样？","acceptedAnswer":{"@type":"Answer","text":"NetCage 会删除它的规则，并把它从你的配置方案和时间表中去掉。更新应用则什么都不会删除。恢复备份时，仍可能带来这部手机上没有的应用的规则。你可以在“不在这部设备上的应用的规则”里移除它们。"}},{"@type":"Question","name":"NetCage 为什么需要查看所有已安装的应用？","acceptedAnswer":{"@type":"Answer","text":"按应用控制的防火墙必须列出已启用且能联网的应用，包括后台软件包和没有桌面图标的软件包，而只查询有桌面图标的应用会漏掉它们。完整的应用列表留在这部手机上；只有你操作过的包名，才可能通过备份或发布 Cage Pack 离开手机。"}},{"@type":"Question","name":"NetCage 会把已断网应用的流量发送到 VPN 服务器吗？","acceptedAnswer":{"@type":"Answer","text":"不会。NetCage 在本机答复拒绝，不转发已断网应用的任何流量。另外，它会为自己的使用情况统计和崩溃报告联网，也可能为可选的账号、支持、备份、公告、更新和 Cage Pack 功能联网。"}},{"@type":"Question","name":"导入 Cage Pack 时会发生什么？","acceptedAnswer":{"@type":"Answer","text":"导入会创建一个可以编辑的配置方案，并保持未启用。你可以先看看其中匹配的应用，再决定要不要启用。"}},{"@type":"Question","name":"为什么 Android 会一直显示 VPN 通知？","acceptedAnswer":{"@type":"Answer","text":"Android 要求正在运行的 VPN 以前台服务的形式运行。如果这项服务停止，选中的应用会恢复正常联网，直到你重新开启防火墙，前提是 Android 的“屏蔽未使用 VPN 的所有连接”设置保持关闭。"}}]})}
  </script>
</head>

## NetCage 能拦截广告吗？ {/* #is-netcage-an-ad-blocker */}

不能。NetCage 不是广告拦截工具，也不是内容拦截工具。它拒绝的是整个应用联网；对于你允许联网的应用，它不会过滤其中的广告、跟踪器、域名、网站、DNS 应答或内容。从 1.14.0 版起，**少看广告**可以让 Android 向 AdGuard DNS 查询，由这个并非我们运营的服务拒绝已知的广告服务器。

## 它会拖慢手机，或很耗电吗？ {/* #does-it-slow-my-phone-down-or-use-battery */}

不属于已断网 Android UID 的应用不会进入 NetCage 的隧道，所以 NetCage 不处理它们的流量。防火墙开启期间，Android 仍要运行 VPN 前台服务，所以 NetCage 不承诺对整部手机完全没有消耗。

## 为什么 Android 提示“VPN 无法访问互联网”？ {/* #why-does-android-say-vpn-has-no-internet-access */}

NetCage 的本地隧道没有通往外部的网络路径，所以 Android 可能会提示无法访问互联网。对你断网的应用来说，这正是设计好的边界。如果显示防火墙已关闭或 VPN 授权被收回，请查看 NetCage 自己的状态。

## 可以同时使用另一个 VPN 吗？ {/* #can-i-use-another-vpn-at-the-same-time */}

不可以。Android 同一时间只允许一个 VPN 运行，所以连接另一个 VPN 会取代 NetCage，断网设置停止生效，直到你切换回来。NetCage 会显示 VPN 授权被收回，不会为了重试而与你选择的 VPN 争抢。

## 需要 Root 吗？ {/* #does-it-need-root */}

不需要。受支持的引擎在 Android 8.0 及以上版本上使用 Android 的 VPN 通道。可选的 Root 引擎是实验性的，默认关闭，未在已 Root 的真机上验证。

## 应用已断网，为什么还能显示内容？ {/* #why-can-a-caged-app-still-show-content */}

断网会阻止新的网络连接，但不会清除应用已经缓存的内容。本地播放也可以继续；如果把链接交给不属于已断网 Android UID 的应用，用的就是那个应用的正常网络。

## 为什么列表里没有某个应用？ {/* #why-is-an-app-missing-from-the-list */}

NetCage 列出已启用、已安装，并且申请了 Android INTERNET 权限的应用。它不列出自己、已停用或已归档的应用，以及没有联网能力的软件包；只有打开“显示系统应用”，才会出现系统应用。

## NetCage 能看到我浏览什么吗？ {/* #does-netcage-see-my-browsing */}

NetCage 会在内存中读取目标地址和传输层头部字段，好在本机把拒绝答复送到对的地方。它不检查数据包内容，不解析主机名，也不保留 DNS、URL 或流量记录。

## 需要账号吗？ {/* #do-i-need-an-account */}

防火墙，以及导入和举报 Cage Pack，不登录都能使用。云端备份、应用内支持和发布 Cage Pack 需要用 Google 登录，因为它们的记录需要有归属。

## 需要套餐吗？ {/* #do-i-need-a-plan */}

不需要。断网、配置方案、时间表、临时放行、小部件、快捷设置开关和事件记录都在手机上运行，每个套餐都有，有没有账号都一样。[套餐、Family 和邀请](./plans-and-family.md)说明了 Plus 和 Family 多了什么。

## “向 NetCage 提问”是什么？ {/* #what-is-ask-netcage */}

“向 NetCage 提问”根据公开文档回答，并附上所用页面的链接。它只会收到你的问题，不涉及你的手机、应用和账号。见[“向 NetCage 提问”和“语音”](./ask-and-speak.md)。

## 断开应用的网络，会改动应用本身吗？ {/* #does-caging-an-app-change-the-app-itself */}

不会。断网只影响网络的走向。应用不会被修改、停用、清除数据或卸载。共用一个 Android UID 的应用里，最后一个仍断网的软件包恢复联网后，这个 UID 就会恢复正常的网络。

## 可以断开移动数据，但保留 Wi-Fi 吗？ {/* #can-i-block-mobile-data-but-allow-wi-fi */}

可以。应用详情页的“断开哪种网络”那一行，每种网络各有一个开关。规则按手机当前的默认网络判断，而不是按每个套接字走哪种网络判断。

## 手机重启后，防火墙还在吗？ {/* #will-the-cage-survive-a-reboot */}

如果打开了“开机自动启动”、总开关是开着的，并且有已保存的规则或时间表处于生效状态，就可以恢复。Android 的“始终开启的 VPN”设置是启动服务的另一种方式；手机厂商的后台管理仍可能干扰它。

## 防火墙自己停了，为什么？ {/* #the-cage-stopped-by-itself-why */}

检查是不是另一个 VPN 占用了通道，是不是 Android 停止了前台服务，以及选中的应用是不是目前都已恢复联网或已暂停。解决 NetCage 显示的原因，然后重新开启防火墙；VPN 服务停止期间，选中的应用会使用正常的网络，前提是 Android 的“屏蔽未使用 VPN 的所有连接”设置保持关闭。

## 卸载已断网的应用后会怎样？ {/* #what-happens-when-i-uninstall-an-app-i-had-caged */}

NetCage 会删除它的规则，并把它从你的配置方案和时间表中去掉。更新应用则什么都不会删除。恢复备份时，仍可能带来这部手机上没有的应用的规则。你可以在“不在这部设备上的应用的规则”里移除它们。

## NetCage 为什么需要查看所有已安装的应用？ {/* #why-does-netcage-need-full-installed-app-access */}

按应用控制的防火墙必须列出已启用且能联网的应用，包括后台软件包和没有桌面图标的软件包，而只查询有桌面图标的应用会漏掉它们。完整的应用列表留在这部手机上；只有你操作过的包名，才可能通过备份或发布 Cage Pack 离开手机。

## NetCage 会把已断网应用的流量发送到 VPN 服务器吗？ {/* #does-netcage-send-caged-traffic-to-a-vpn-server */}

不会。NetCage 在本机答复拒绝，不转发已断网应用的任何流量。另外，它会为自己的使用情况统计和崩溃报告联网，也可能为可选的账号、支持、备份、公告、更新和 Cage Pack 功能联网。

## 导入 Cage Pack 时会发生什么？ {/* #what-happens-when-i-import-a-cage-pack */}

导入会创建一个可以编辑的配置方案，并保持未启用。你可以先看看其中匹配的应用，再决定要不要启用。

## 为什么 Android 会一直显示 VPN 通知？ {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android 要求正在运行的 VPN 以前台服务的形式运行。如果这项服务停止，选中的应用会恢复正常联网，直到你重新开启防火墙，前提是 Android 的“屏蔽未使用 VPN 的所有连接”设置保持关闭。
