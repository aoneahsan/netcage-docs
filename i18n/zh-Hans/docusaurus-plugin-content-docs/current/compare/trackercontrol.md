---
title: "从 TrackerControl 换过来"
description: "TrackerControl 拦截应用里的跟踪器，应用仍可联网。NetCage 让整个应用断网。为什么这要按整部手机来选，不能逐个应用来选。"
sidebar_label: "从 TrackerControl 换过来"
sidebar_position: 6
tags: [comparison]
last_update:
  date: 2026-12-20
---

TrackerControl 用来看一个应用在和哪些公司通信，并在应用保持在线的同时拦截跟踪器。NetCage 则是让整个应用离线。对于你允许联网的应用，它不会过滤其中的内容。

## 你会看不到什么？ {/* #what-would-you-stop-seeing */}

TrackerControl 显示给你的一切。它查看应用内部的流量，说出它联系了哪些公司；NetCage 不解析主机名，也不记录应用想访问什么。一个应用要么断网离线，要么完全不管。

TrackerControl 也以本地 VPN 的方式运行，所以两者会争用 Android 唯一的 VPN 通道。

## 你还想让这个应用联网使用吗？ {/* #do-you-still-want-to-use-the-app-online */}

对 TrackerControl 列表里的每个应用，都这样问一问。

- **想，但不要跟踪器。** TrackerControl 就是为此而做的，断网反而会让应用没法用。没有网络的购物应用，什么都显示不出来。
- **不想，它本来就不需要网络。** 断开它的网络。没有公司列表要查看，也没有什么要随时更新。

两种做法不能混用。两款应用都需要唯一的 VPN 通道，所以你选哪一款，整部手机就由哪一款负责。如果你的列表里大多是“想”，就留在原处。

## 怎样换过来又不丢掉线索？ {/* #how-do-i-change-over-without-losing-track */}

1. 最后看一遍 TrackerControl，记下哪些应用的联系对象让你不放心。NetCage 永远不会给你看这样的列表。
2. 安装 NetCage，让它占用 VPN 通道。手机上每个应用的跟踪器拦截都会停止。
3. 断开你记下的应用的网络。偶尔需要联网的，例如旅行应用，可以用[临时放行](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass)，时间一到它会自动重新断网。
4. 旧内容可能还看得见。已断网的应用仍然可以显示[它之前下载的内容](../limitations.md#why-does-cached-content-remain)。

## 哪些页面解释了两者的区别？ {/* #which-pages-explain-the-difference */}

没有跟踪器列表可以带过来；NetCage 不会从 TrackerControl 导入任何东西，你要重新选出整个的应用。请按顺序阅读：

- [工作原理](../how-it-works.md)：隧道会读取什么，这比你习惯的少得多。
- [断开应用的网络](../caging-apps.md)：选一个应用，关上它的门。
- [限制](../limitations.md)：为什么已断网的应用仍能显示之前获取的内容。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

TrackerControl 一栏于 2026 年 12 月 20 日读自它的网站、F-Droid 和 Google Play。它的页面讲的是拦截跟踪器，从没提到针对整个应用的开关，所以有两行这样写。

| 功能 | TrackerControl | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 我们核对的页面上未说明 | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 是（[trackercontrol.org](https://trackercontrol.org/)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 否（[play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)） | 否 |

## TrackerControl 多少钱？ {/* #what-does-trackercontrol-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | F-Droid 上写明它会一直免费且开源；Google Play 上的版本是 TrackerControl Slim，免费安装，没有广告或应用内购买标记 | [f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/) | 2026 年 12 月 20 日 |

NetCage 的防火墙也不花钱。它不是开源的，并且会推广开发者自己的其他应用。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [TrackerControl 自己的页面](https://trackercontrol.org/)
- [F-Droid 上的 TrackerControl](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)
- [Google Play 上的 TrackerControl](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/trackercontrol)
- [所有对比](./index.md)
