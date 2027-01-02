---
title: "NetCage 的限制，以及原因"
sidebar_label: 限制
description: "NetCage 做不到什么、为什么：同一时间只能有一个 VPN、按 Android 用户 ID 断网、转交给其他应用、缓存的内容、DNS，以及实验性的 Root 引擎。"
sidebar_position: 11
tags: [limitations, troubleshooting]
---

这些是这种做法本身的特点，不是故障。大多数直接来自它的[工作原理](./how-it-works.md)，而且在 NetCage 里都没有绕开的办法。

## 为什么同一时间只能运行一个 VPN？ {/* #why-can-only-one-vpn-run */}

Android 只允许一个 VPN。NetCage 开启时你不能运行另一个，而连接另一个 VPN 会收回 NetCage 的 VPN 授权。

NetCage 会把这种情况明白地告诉你：应用显示“另一个 VPN 接管了连接，NetCage 已停止。Android 同一时间只允许一个 VPN。”，并且不会反复重试。

## 为什么有些应用会一起断网？ {/* #why-are-some-apps-caged-together */}

Android 的按应用路由针对的是用户 ID，不是软件包。因此，安装时共用一个用户 ID 的应用会一起断网，没有办法分开。

遇到这种情况时，详情页会列出与它共用的应用，让你清楚还有哪些会受影响。

## 为什么转交之后仍然能联网？ {/* #why-can-a-handoff-still-connect */}

如果已断网的应用在浏览器中打开链接，而这个浏览器不属于已断网的 Android UID，那么是浏览器通过自己的正常网络去获取内容。转交给不属于已断网 UID 的任何其他应用，也是一样。

## 为什么缓存的内容还在？ {/* #why-does-cached-content-remain */}

断网不会清除应用已经下载的内容。已断网的应用仍然可以显示它之前获取的文章、图片或信息流。

## 为什么 Android 说 VPN 无法访问互联网？ {/* #why-does-android-say-the-vpn-has-no-internet */}

Android 会探测 VPN 网络，并可能报告这一点。它说得没错：隧道确实没有互联网，因为另一头什么都没有。这条提示不影响使用，也不代表哪里出了故障。

## DNS 会怎样？ {/* #what-happens-to-dns */}

NetCage 不设置任何 DNS 服务器。已断网的应用可能会沿用默认网络的解析服务器，但它的 DNS 数据包会进入同一条隧道，并在本机收到拒绝答复。NetCage 不读取、也不记录应用请求的主机名。从 1.14.0 版起，**少看广告**可以让 Android 向 AdGuard DNS 查询，由这个并非我们运营的服务拒绝已知的广告服务器。

## 为什么按网络设定的规则跟随默认网络？ {/* #why-do-transport-rules-follow-the-default-network */}

“仅断移动数据”是按 Android **当前的默认网络**来判断的。第三方应用看不到某个套接字走的是哪种网络，所以规则只能精确到 Android 允许应用做到的程度，不能逐条连接判断。

## 系统的网络连接能绕过 NetCage 吗？ {/* #can-system-networking-bypass-netcage */}

有些系统组件可以绕过第三方 VPN。这与 NetCage 做的事无关：它断开的是你选的普通应用的网络，不是系统平台的。

## 为什么流量总量可能包含好几个应用？ {/* #why-can-data-totals-cover-several-apps */}

**流量用量**的数字来自 Android 自己的统计，而它按用户 ID 计算。几个应用共用一个 ID 时，这个数字包含它们全部，详情页也会说明。

使用情况访问权限是可选的；不授予，对断网没有任何影响，只是看不到这些总量。

## NetCage 会复制 RCS 聊天吗？ {/* #does-netcage-copy-rcs-chats */}

NetCage 只复制短信，不复制 Google Messages 里的 RCS 聊天。

## NetCage 能列出哪些应用？ {/* #which-apps-can-netcage-list */}

列表只显示申请了 Android `INTERNET` 权限，而且确实能运行的应用。已停用的应用、被 Play 自动归档的应用，以及 NetCage 自己，都从不列出。见[断开应用的网络](./caging-apps.md#what-appears-in-the-list)。

## 为什么“屏蔽未使用 VPN 的所有连接”应该保持关闭？ {/* #why-should-block-connections-without-vpn-stay-off */}

Android 的**屏蔽未使用 VPN 的所有连接**选项会丢弃 VPN 以外的所有流量。NetCage 的隧道只承载已断网的 Android UID，所以打开它会切断不属于这些 UID 的所有应用。请让它保持关闭，见[安装和设置](./install-and-setup.md#how-do-i-turn-on-always-on-vpn)。

## 防火墙停止了该怎么办？ {/* #what-should-i-do-if-the-cage-stops */}

检查是不是另一个 VPN 占用了通道，是不是 Android 停止了前台服务，以及选中的应用是不是目前都已恢复联网或已暂停。解决 NetCage 显示的原因，然后重新开启防火墙。在它的 VPN 前台服务停止期间，选中的应用会使用正常的网络，前提是 Android 的**屏蔽未使用 VPN 的所有连接**设置保持关闭。

电池限制和手机厂商的后台管理都可能停止这项服务。请允许它的持续通知，考虑设置电池豁免，并在手机支持时使用“始终开启的 VPN”。

## 实验性的 Root 模式是什么意思？ {/* #what-does-experimental-root-mode-mean */}

NetCage 带有另一个引擎，它在已 Root 的设备上直接写入防火墙规则，不占用 VPN 通道。它要你自己开启，位于**设置 › Root 引擎**，应用把它标为“实验性功能，未在已 Root 的真机上验证”。

这句话就是字面意思：**它从未在已 Root 的真机上运行过**，因为没有这样的设备可以测试。它生成命令的部分做过单元测试，但这不等于经过验证。VPN 引擎始终是受支持的默认和后备方式。

如果你要开启它，有两件事应该知道，应用里也都写明了：

- 在你点**检查 Root** 之前，NetCage 绝不会向 `su` 请求权限。
- Root 规则保存在内核里，不会随应用一起移除。卸载之前，请关闭 Root，或使用**清除 Root 规则**。重启手机也能清除它们。
