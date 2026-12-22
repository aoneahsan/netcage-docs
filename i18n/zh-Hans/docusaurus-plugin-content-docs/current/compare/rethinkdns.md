---
title: "从 Rethink DNS + Firewall 换过来"
description: "Rethink 把 DNS 解析器、防火墙和 WireGuard 客户端放在一个应用里。NetCage 只取代其中的防火墙。换过来之后，你的 DNS 和隧道会怎样。"
sidebar_label: "从 Rethink 换过来"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

如果你想在同一个应用里使用加密 DNS、拦截列表和 WireGuard，也愿意自己配置，Rethink 适合你。如果你只想断开选定应用的网络，不想牵涉 DNS、VPN 服务器和拦截列表，NetCage 适合你。

## NetCage 能取代 Rethink 的哪一部分？ {/* #what-would-netcage-replace-in-rethink */}

三部分中的一部分。Rethink 集加密 DNS 解析器、防火墙和 WireGuard 连接于一身；NetCage 只是按应用控制的防火墙，而且范围比 Rethink 的更窄。它不设置 DNS 服务器，不连接 VPN 服务器，也没有拦截列表。如果你用 Rethink 是为了 DNS 或 WireGuard，这里没有能接替的功能。

两者同时运行也可能行不通。Android 同一时间只允许一个 VPN，所以 Rethink 占用通道时，NetCage 就不能用。

## 你会想念 Rethink 的哪些部分？ {/* #which-parts-of-rethink-would-you-miss */}

- **加密 DNS 和拦截列表。** 如果你在 Rethink 里选过解析服务器，就留在 Rethink。NetCage 不设置 DNS 服务器，所以可联网的应用会重新使用你所在网络提供的 DNS。
- **WireGuard。** NetCage 不连接任何服务器。用 WireGuard 的人换过来，就没有隧道了。
- **只针对后台使用的规则。** Rethink 的 F-Droid 页面写明，它使用 Android 的无障碍服务来判断哪些应用在后台。NetCage 不看这个：已断网的应用，无论在不在屏幕上，都会被拒绝。

真正有收获的，是那种打开过一次 Rethink 的设置、拦截了三个应用，之后再也没回去的人。

## NetCage 接管时会发生什么？ {/* #what-happens-when-netcage-takes-over */}

1. 记下 Rethink 拦截的应用，再断开那些在别处还要用的 WireGuard 隧道。
2. 在 NetCage 里接受 Android 的 VPN 请求。Rethink 会失去通道，它的三项工作都会停止，不只是防火墙。这一步要先想清楚。
3. 打开浏览器，确认网页仍能加载。现在你用的是所在网络自己的 DNS。
4. [断开那些应用的网络](../caging-apps.md#how-do-i-cage-one-app)。它们的 DNS 请求会[和其他一切一起被拒绝](../limitations.md#what-happens-to-dns)，所以没有什么要设置的。

想换回 Rethink，重新连接它就行。NetCage 会提示另一个 VPN 接管了连接，并保留你的选择。

## 哪些页面能回答 Rethink 用户的问题？ {/* #which-pages-answer-a-rethink-users-questions */}

Rethink 的设置带不过来，所以要重新选一遍应用。请先看 DNS，因为这是改变最大的习惯：

- [DNS 会怎样？](../limitations.md#what-happens-to-dns)：如果你习惯自己选解析服务器，这是第一个问题。
- [断开应用的网络](../caging-apps.md)：每个应用一个开关，NetCage 有的就是这个。
- [工作原理](../how-it-works.md)：为什么隧道另一头什么都没有。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

Rethink 的答案于 2026 年 12 月 20 日读自 F-Droid 和 Google Play，NetCage 的来自它的代码。Rethink 那边有一行未说明，因为两个页面都没有写它是否需要 Root。

| 功能 | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | 是 |
| 应用在后台时仍然拦截 | 是（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | 是 |
| 不需要 Root | 我们核对的页面上未说明 | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)） | 否 |

## Rethink 多少钱？ {/* #what-does-rethink-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装；目前能访问的页面标有应用内购买，但没有显示各项价格。官方网站称这款 Android 应用免费且开源 | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 2026 年 12 月 20 日 |

Rethink 的网站还提到它的云端 DNS 有付费等级，那与应用是分开的。NetCage 有[自己的套餐](https://netcage.aoneahsan.com/pricing)，没有哪个套餐会改变防火墙的作用。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [Rethink: DNS + Firewall + VPN 自己的页面](https://rethinkdns.com/)
- [F-Droid 上的 Rethink](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Google Play 上的 Rethink](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/rethinkdns)
- [所有对比](./index.md)
