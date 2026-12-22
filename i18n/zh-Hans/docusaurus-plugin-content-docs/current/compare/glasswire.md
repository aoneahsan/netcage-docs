---
title: "从 GlassWire 换过来"
description: "GlassWire 显示哪个应用在用你的流量，NetCage 断开你指定的应用。先用前者找出该断网的应用，再用后者让它离线。"
sidebar_label: "从 GlassWire 换过来"
sidebar_position: 9
tags: [comparison]
last_update:
  date: 2026-12-20
---

如果你想知道是哪个应用在耗流量，拦截只是第二步，GlassWire 适合你。NetCage 从这个问题之后开始：你已经知道哪个应用该离线，拨一下开关就断网，不用先看一个用量面板。

## 你的流量图表会怎样？ {/* #what-happens-to-your-data-graphs */}

没有了。GlassWire 以图表和流量上限提醒为主，拦截在后。NetCage 可选的流量总量来自 Android 自己按用户 ID 做的统计，并不是用量面板。

GlassWire 的防火墙和 NetCage 一样，都建立在 VpnService 上，所以同一时间只能开启其中一个。

## 你还在找，还是已经找到了？ {/* #are-you-still-looking-or-have-you-found-it */}

**还在找：** 用 GlassWire。它会画图表，在接近流量上限时提醒你，还能在新的连接开始之前询问你。这些 NetCage 都不做。最接近的是按**最近安装**给列表排序，让你自己看看新来的应用。

**找到了：** 用 NetCage。耗掉你流量的那个应用，只要一个开关，或一条只针对移动数据的规则，这样它在家里仍能用 Wi-Fi。

## 怎样从图表走到断网？ {/* #how-do-i-get-from-a-graph-to-a-cage */}

1. 让 GlassWire 运行平常的一周。然后记下移动数据图表里排在最前面的应用。
2. 让 NetCage 使用 VPN 通道。GlassWire 的防火墙用的是同一项 Android 功能，所以会停止。
3. 打开你记下的每个应用，在[断开哪种网络](../caging-apps.md#how-do-i-change-one-apps-rule)里关掉 Wi-Fi，只断开移动数据。
4. 如果想看看效果，请授予使用情况访问权限。之后 NetCage 会显示[每个应用的 Wi-Fi 和移动数据总量](../install-and-setup.md#how-do-i-show-on-device-data-totals)，可看今天、7 天和 30 天，没有比这更细的了。

## GlassWire 用户应该读哪些页面？ {/* #what-should-a-glasswire-user-read */}

GlassWire 里没有能导入的东西。知道要断开哪些应用之后，就从这些页面接着看：

- [断开应用的网络](../caging-apps.md)：开关，以及流量总量显示在哪里。
- [为什么流量总量可能包含好几个应用？](../limitations.md#why-can-data-totals-cover-several-apps)：这些总量能告诉你多少。
- [工作原理](../how-it-works.md)：隧道怎样处理已断网应用的数据包。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

于 2026 年 12 月 20 日读自 GlassWire 的 Google Play 页面。那个页面没有提到 Root、后台拦截或源代码，所以它那一栏有三行只写了这一点。

| 功能 | GlassWire Data Usage Monitor | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 我们核对的页面上未说明 | 是 |
| 开源 | 我们核对的页面上未说明 | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 否（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | 否 |

## GlassWire 多少钱？ {/* #what-does-glasswire-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装，没有广告或应用内购买标记；页面上写明公司靠其 Windows 软件盈利 | [play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android) | 2026 年 12 月 20 日 |

两者拦截应用都不收费。NetCage 靠 [Plus 和 Family](../plans-and-family.md) 盈利，GlassWire 靠它的 Windows 产品。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [GlassWire Data Usage Monitor 自己的页面](https://www.glasswire.com/glasswire-for-android/)
- [Google Play 上的 GlassWire](https://play.google.com/store/apps/details?id=com.glasswire.android)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/glasswire)
- [所有对比](./index.md)
