---
title: "从 InviZible Pro 换过来"
description: "InviZible Pro 让流量经过 Tor、DNSCrypt 和 I2P，NetCage 不引导任何流量。换之前请先读这一页：你原本走 Tor 的流量会改为直接连接。"
sidebar_label: "从 InviZible Pro 换过来"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

如果你想要 Tor、加密 DNS 和 I2P 路由，防火墙只是其中一部分，InviZible Pro 就是为此而做的。NetCage 适合不想让流量绕道任何地方的人：已断网应用的连接在这部手机上结束，其他一切照常走原来的网络。

## InviZible Pro 的路由功能，NetCage 有吗？ {/* #does-netcage-do-any-of-invizible-pros-routing */}

一样都没有。InviZible Pro 让流量经过 Tor、DNSCrypt 和 I2P；NetCage 不把流量引到任何地方。已断网应用的连接在手机上就结束了，其他应用照常联网，所以 NetCage 不提供匿名，也不提供加密 DNS。

而且，如果 InviZible Pro 正占用 Android 的 VPN 通道，NetCage 就不能再占用；Android 同一时间只允许一个 VPN。

## 哪些人需要的是 InviZible Pro，而不是 NetCage？ {/* #who-needs-invizible-pro-and-not-netcage */}

用它来隐藏自己从哪里连接的人。NetCage 代替不了 Tor、DNSCrypt 或 I2P，这些文档里的任何内容，都不应理解为隐私网络。

NetCage 适合正好相反的愿望：某个应用根本不该联网。只需要离线玩的游戏，没有理由联网的键盘，需要的不是绕道 Tor，而是无路可走。

## 换过来的那一刻，会有什么变化？ {/* #what-changes-the-moment-i-switch */}

点任何东西之前，请先读这一段。如果 InviZible Pro 在你的手机上以 Android VPN 的方式运行，让 NetCage 占用通道就会结束它。随后，你没有断网的每个应用都会通过你平常的网络直接连接，包括一分钟前还走 Tor 的那些。

1. 关闭那些你只通过 Tor 使用的应用。
2. 让 NetCage 使用 VPN 通道，并断开所有该离线的应用的网络。
3. 那些只走 Tor 的应用也一起断网，直到你决定怎样处理。断网比直接连接更安全。

InviZible Pro 也可以借助 Root 工作，不使用 VPN 通道。我们没有测试过 NetCage 与这种模式并存，所以无法告诉你它们能否相安无事。

## InviZible Pro 用户应该读哪些页面？ {/* #what-should-an-invizible-pro-user-read-here */}

InviZible Pro 的设置都带不过来，所以要重新选一遍应用。读下面几页时，请想着路由这个问题：

- [工作原理](../how-it-works.md)：为什么没有流量经由 NetCage 离开。
- [断开应用的网络](../caging-apps.md)：开关，以及怎样快速找到应用。
- [限制](../limitations.md)：对于你其他应用的流量，NetCage 不会做什么。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

读取于 2026 年 12 月 20 日：InviZible Pro 来自 F-Droid 和 Google Play，NetCage 来自应用自己的代码。这张表只涉及防火墙；没有路由那一行，因为 NetCage 没有路由功能。

| 功能 | InviZible Pro | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 是（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)） | 否 |

## InviZible Pro 多少钱？ {/* #what-does-invizible-pro-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装；目前能访问的页面标有应用内购买，但没有显示各项价格 | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 2026 年 12 月 20 日 |

NetCage 不出售路由功能，也没有高级版防火墙；[它的套餐增加的](../plans-and-family.md#what-do-plus-and-family-add)是存放备份、图标和分享的 Cage Pack 的空间。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [InviZible Pro 自己的页面](https://invizible.net/en/)
- [F-Droid 上的 InviZible Pro](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [Google Play 上的 InviZible Pro](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/invizible-pro)
- [所有对比](./index.md)
