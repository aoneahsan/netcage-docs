---
title: "从 Karma Firewall 换过来"
description: "Karma Firewall 是一款很小的开源拦截应用，自己没有联网权限。NetCage 功能更多，也会为自己的使用统计联网。这里讲怎样权衡。"
sidebar_label: "从 Karma Firewall 换过来"
sidebar_position: 8
tags: [comparison]
last_update:
  date: 2026-12-20
---

如果你想从 F-Droid 获取一款很小的开源应用，而且它自己没有联网权限，Karma Firewall 适合你。NetCage 是更大的那一款：有 Wi-Fi 和移动数据规则、时间表、可以分享的 Cage Pack，以及重启后让防火墙保持开启的前台服务。

## NetCage 多出多少东西？ {/* #how-much-more-is-there-to-netcage */}

核心想法是一样的。两者都是选应用，不用学习 IP 或端口规则，Karma Firewall 到此为止。NetCage 还有按网络设定的规则、时间表、配置方案和 Cage Pack，以及账号、备份和支持等可选的在线功能。所以要看的东西更多，应用自己也可能为可选功能联网，而 Karma Firewall 没有联网权限。

只有一个应用能占用 Android 的 VPN 通道。如果 Karma Firewall 占用了它，NetCage 就不能同时运行。

## 小的那一款，哪里做得更好？ {/* #what-does-the-smaller-app-do-better */}

它没法往外传数据。Karma Firewall 没有联网权限，所以不需要你凭信任去相信什么。NetCage 有这项权限。它从首次启动起就发送使用情况统计和崩溃报告，没有关闭它们的开关，[隐私页面](../privacy.md#which-providers-can-receive-data)列出了每一家服务商。

如果这一点就让你有了答案，请留在 Karma Firewall。这个理由很充分。

如果你想断开应用的移动数据但保留 Wi-Fi、到点断网，或把配置发给朋友，就选 NetCage。

## 换过来要多久？ {/* #how-long-does-moving-take */}

几分钟，因为想法是一样的，要搬的只是一份列表。

1. 抄下你在 Karma Firewall 里选的应用。
2. 安装 NetCage，用搜索框找到每一个，拨一下它的开关。如果你拦截的是一整类应用，例如游戏，[筛选标签](../caging-apps.md#how-do-i-find-the-right-app)会很有用。
3. 在“设置 ▸ 运行方式”中打开**开机自动启动**，这样重启之后防火墙会恢复。
4. 用着合意之后，在“配置方案”里选择**保存当前选择**。以后就不用再重建列表了。

## 哪些页面讲多出来的功能？ {/* #which-pages-cover-the-extras */}

你在 Karma 里的列表带不过来，所以要重新选一遍应用。从你熟悉的部分开始，再往外看：

- [断开应用的网络](../caging-apps.md)：你已经熟悉的同一个想法。
- [配置方案](../profiles.md)：把应用归到一个名字下。
- [支持、备份和账号](../account-and-sync.md)：NetCage 自己可能为什么而联网。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

2026 年 12 月 20 日，在 Karma Firewall 的 F-Droid 页面上只能读到两项事实。Root、后台拦截、广告和应用内购买，那里和它自己的页面都没有提到，所以这里没有这些行。

| 功能 | Karma Firewall | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[f-droid.org](https://f-droid.org/en/packages/net.stargw.fok/)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/net.stargw.fok/)） | 否 |

## Karma Firewall 多少钱？ {/* #what-does-karma-firewall-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 可从 F-Droid、GitHub 发布页或开发者网站免费下载；开发者接受自愿捐一杯咖啡 | [f-droid.org](https://f-droid.org/en/packages/net.stargw.fok/) | 2026 年 12 月 20 日 |

作为防火墙，两者都可以免费使用。NetCage 的付费套餐买的是[在线空间](../plans-and-family.md)，Karma Firewall 用不着这个。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [Karma Firewall 自己的页面](https://www.stargw.net/android/)
- [F-Droid 上的 Karma Firewall](https://f-droid.org/en/packages/net.stargw.fok/)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/karma-firewall)
- [所有对比](./index.md)
