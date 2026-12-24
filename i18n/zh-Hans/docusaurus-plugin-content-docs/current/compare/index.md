---
title: "从其他防火墙换过来"
description: "从 NetGuard、Rethink、AFWall+、AdGuard 或另外七款 Android 应用换到 NetCage：哪些人应该留在原处，以及怎样手动把规则带过来。"
sidebar_label: "所有对比"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

本页的每款应用，都想控制你的其他应用能连到哪里，而且大多要占用 Android 唯一的 VPN 通道。所以这通常不是在现有应用之外再加一个 NetCage，而是选择由哪一款来占用这个通道。

每一页都会说明哪些人应该留在原处、换过来后什么会停止工作，以及怎样重建你的规则，因为 NetCage 不会从其他防火墙导入任何东西。关于对方应用的事实来自它自己的页面，附有链接和日期。它的页面没有提到的，那一行写着“我们核对的页面上未说明”。

## 你从哪款应用换过来？ {/* #which-app-are-you-coming-from */}

| 应用 | 它是什么 | 核对日期 |
|---|---|---|
| [NetGuard](./netguard.md) | 一款不需要 Root 的 Android 防火墙，可以按应用允许或拒绝通过 Wi-Fi 和移动数据联网，付费后可按地址过滤。 | 2026 年 12 月 20 日 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | 一款开源 Android 应用，集 DNS 解析器、按应用控制的防火墙和 WireGuard VPN 连接于一身。 | 2026 年 12 月 20 日 |
| [AFWall+](./afwall-plus.md) | 已 Root 的 Android 手机上 iptables 防火墙的操作界面，可以选择哪些应用能使用 Wi-Fi、移动数据、漫游、局域网和 VPN。 | 2026 年 12 月 20 日 |
| [InviZible Pro](./invizible-pro.md) | 一款 Android 隐私应用，集成 Tor、DNSCrypt 和 I2P，并带有可以按应用允许或拦截联网的防火墙。 | 2026 年 12 月 20 日 |
| [TrackerControl](./trackercontrol.md) | 一个研究项目的 Android 应用，显示你的应用联系了哪些跟踪公司，并通过本地 VPN 拦截跟踪器。 | 2026 年 12 月 20 日 |
| [Blokada](./blokada.md) | 一款适用于 Android 和 iOS 的广告与跟踪器拦截应用，有免费的开源应用，也有包含云端拦截、家庭管控和 VPN 的订阅版本。 | 2026 年 12 月 20 日 |
| [Karma Firewall](./karma-firewall.md) | F-Droid 上的一款小型开源 Android 防火墙：选出要拦截流量的应用即可，不用学习 IP 或端口规则。 | 2026 年 12 月 20 日 |
| [GlassWire Data Usage Monitor](./glasswire.md) | 一款 Android 流量用量监控应用，有图表、流量上限提醒，以及基于 VpnService、可以拦截应用的防火墙。 | 2026 年 12 月 20 日 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | 一款 Android 广告拦截应用，通过本地 VPN 过滤浏览器和应用中的广告与跟踪器，以一年或终身许可出售。 | 2026 年 12 月 20 日 |
| [PCAPdroid](./pcapdroid.md) | 一款开源的 Android 网络监控应用，不需要 Root 就能捕获和分析应用流量，防火墙是付费附加功能。 | 2026 年 12 月 20 日 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | 一款来自德国、不需要 Root 的 Android 防火墙，可以按应用分别允许或拦截 Wi-Fi 和移动网络，另有可选的主机规则和 DNS 更换功能。 | 2026 年 12 月 20 日 |

## 无论从哪款换过来，哪些步骤都一样？ {/* #what-is-the-same-whichever-app-i-leave */}

1. 在你满意之前，先保留旧应用，但只让其中一个运行。重新连接旧的那个，NetCage 就会停止，并会告诉你。
2. 如果在 Android 的 VPN 设置里为旧应用开启了“始终开启的 VPN”，请在那里关掉。否则重启之后，Android 会再次启动那款应用。
3. [安装 NetCage 的 APK](../install-and-setup.md#how-do-i-install-netcage)，接受 VPN 请求，先断开一个应用的网络试试。打开那个应用：它应该说没有网络，而你的浏览器仍能打开网页。
4. 再断开其余应用的网络，然后[导出配置](../settings-and-data.md#how-do-i-export-a-configuration)，以后就不用再手动做一遍。

## 关于 NetCage，应该先知道什么？ {/* #what-should-i-know-about-netcage-first */}

它的防火墙只做一件事：在这部手机上拒绝选中应用的连接，不碰其他应用。它不是广告拦截工具，也不是内容过滤工具。[限制](../limitations.md)列出了你要为此付出什么，[工作原理](../how-it-works.md)解释了隧道。

同样的对比也在 [NetCage 网站](https://netcage.aoneahsan.com/compare)上。
