---
title: "从 Blokada 换到 NetCage"
description: "Blokada 在 Android 和 iOS 上去除广告和跟踪器。NetCage 没有广告列表，只能在 Android 上运行。用一个换掉另一个，什么会重新出现。"
sidebar_label: "从 Blokada 换过来"
sidebar_position: 7
tags: [comparison]
last_update:
  date: 2027-01-02
---

如果你的目标是在每个应用和浏览器里都去除广告和跟踪器，还想要家庭版，你要的是 Blokada。NetCage 做的是另一件事：断开选定应用的网络，让它完全离线，广告列表和内容过滤留给 Blokada 这样的应用去做。

## NetCage 能取代 Blokada 吗？ {/* #is-netcage-a-replacement-for-blokada */}

不能。Blokada 在你继续使用应用的同时，过滤它加载的内容；NetCage 没有列表，也不过滤内容，你允许联网的应用，原来有什么还是有什么。如果想让还在用的应用里没有广告，就留在 Blokada。

Android 同一时间只让一个应用占用 VPN 通道。我们阅读的 Blokada 页面没有说明是否每个版本都使用它。如果你的那一版出现在 Android 的 VPN 设置里，两者就不能同时运行。

## 哪一款适合你家？ {/* #which-one-fits-your-household */}

- **家里有人用 iPhone。** Blokada 支持 Android 和 iOS。NetCage 是 Android 应用，没有 iPhone 版本。
- **烦的是广告。** 用 Blokada。NetCage 不拦截任何应用或浏览器里的广告。从 1.14.0 版起，[少看广告](../fewer-ads-and-no-new-apps.md)可以让 Android 向 AdGuard DNS 查询。
- **烦的是某一个应用。** 孩子总要联网打开的游戏，或整天用移动数据同步的应用。NetCage 断开那个应用的网络，其他应用照旧。

## 换过来之后，什么会重新出现？ {/* #what-comes-back-if-i-switch */}

广告，前提是你的 Blokada 借助 Android 的 VPN 通道工作。NetCage 占用通道后，过滤会在每个应用和浏览器里停止，不只是你想断网的那一个。如果你受不了，就不要换。

如果可以接受：

1. 在 Blokada 自己的应用里关掉它。
2. 开启 NetCage 防火墙，选出不该联网的应用。
3. 如果你断网的某个应用会在浏览器中打开链接，请记住[浏览器仍会联网](../limitations.md#why-can-a-handoff-still-connect)。如果你在意这一点，也断开浏览器的网络。

如果你用的是付费版 Blokada，停用之前请先查看它自己的续订情况。卸载应用不会取消订阅。

## Blokada 用户应该先读什么？ {/* #what-should-a-blokada-user-read-first */}

NetCage 不会从 Blokada 导入任何东西。没有列表要搬，只有应用要选：

- [工作原理](../how-it-works.md)：拒绝一个应用和过滤一个应用有什么区别。
- [断开应用的网络](../caging-apps.md)：让一个应用离线是什么样的。
- [限制](../limitations.md)：断开整个应用也拦不住的转交。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

一共四行，于 2027 年 1 月 2 日读自 blokada.org 和 Google Play。Blokada 的页面没有说明是否能断开选定的某个应用的网络，也没有说明是否在后台仍然拦截。这两项我们没有列出，因为页面没有说，不等于说没有。

| 功能 | Blokada | NetCage |
|---|---|---|
| 不需要 Root | 是（[blokada.org](https://blokada.org/)） | 是 |
| 开源 | 是（[blokada.org](https://blokada.org/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=org.blokada.sex)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=org.blokada.sex)） | 否 |

## Blokada 多少钱？ {/* #what-does-blokada-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| Blokada 5（Android 版） | 免费 | 免费 | [blokada.org](https://blokada.org/faq/#what-does-blokada-cost) | 2027 年 1 月 2 日 |
| Blokada 6、Blokada Family、Blokada Plus | 没有公布价格 | 没有固定标价：订阅制，有 7 天免费试用；价格因国家和商店而异，付款前会显示 | [blokada.org](https://blokada.org/faq/#what-does-blokada-cost) | 2027 年 1 月 2 日 |

NetCage 没有试用期，因为[它的防火墙是免费的](../plans-and-family.md#do-i-need-a-plan-to-cage-apps)。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [Blokada 自己的页面](https://blokada.org/)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/blokada)
- [所有对比](./index.md)
