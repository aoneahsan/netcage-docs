---
title: "从 NetGuard 换过来"
description: "NetGuard 可以按地址过滤，并保留流量日志；NetCage 只断开整个应用的网络。哪些人应该留下，以及怎样手动把规则带过来。"
sidebar_label: "从 NetGuard 换过来"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

如果你想要一款现在就能从 Google Play 或 F-Droid 获取的开源防火墙，还可以选用按地址过滤和流量日志，就留在 NetGuard。NetCage 的范围更窄：每个应用一个开关，什么都不用调。已断网的应用在这部手机上会被拒绝联网，前台后台都一样，手机上的其他应用照常在线。

## NetGuard 在哪方面做得更多？ {/* #where-does-netguard-go-further */}

在应用内部。两者都不需要 Root，都按应用决定能不能联网，但 NetGuard 的付费功能可以按地址过滤，还能保留流量日志。NetCage 没有地址规则，也不保留流量日志：已断网的应用一律拒绝，没有断网的应用完全不碰。

Android 同一时间只把 VPN 通道交给一个应用。如果你手机上的 NetGuard 占用了它，NetCage 就不能与它同时运行。

## 哪些人应该留在 NetGuard？ {/* #who-should-stay-with-netguard */}

- **你允许一个应用访问某些地址，而不允许访问另一些。** 这种规则在这里没有对应的功能。在 NetCage 里，应用要么可以联网，要么断网。
- **你会看流量日志。** NetCage 的[事件记录](../settings-and-data.md#how-do-i-read-the-event-log)只写防火墙做过什么，例如某个时间表开始了，从不写应用想访问什么。
- **你想看源代码，或想从商店更新。** NetGuard 在 F-Droid 和 Google Play 上都有。NetCage 不开源，以 APK 的形式从自己的网站提供。

如果你在 NetGuard 里只有一份被拦截的应用列表，别无其他，就可以换过来。这时，NetCage 多出来的东西，例如[配置方案](../profiles.md)和[时间表](../schedules-and-day-passes.md)，才是值得动手的理由。

## 怎样把 NetGuard 的规则带过来？ {/* #how-do-i-carry-my-netguard-rules-over */}

1. 在 NetGuard 里，记下哪些应用只拦截了 Wi-Fi，哪些只拦截了移动数据。这些要手动重新设置。
2. [安装 NetCage](../install-and-setup.md#how-do-i-install-netcage)，接受 Android 的 VPN 请求。Android 会把通道交给 NetCage，NetGuard 从那一刻起停止过滤。
3. 断开同样那些应用的网络。新的断网默认两种网络都断，所以请打开你记下的那些应用，更改[断开哪种网络](../caging-apps.md#how-do-i-change-one-apps-rule)。
4. NetGuard 可以在屏幕亮着时放行某个应用。NetCage 没有这种例外。最接近的是几分钟的[临时放行](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass)。

## 哪些页面与 NetGuard 对应？ {/* #which-pages-here-map-to-netguard */}

NetCage 不会导入 NetGuard 的任何设置，所以要重新选一遍应用。下面三页讲的是会有哪些变化：

- [工作原理](../how-it-works.md)：黑洞隧道，这是与你熟悉的 NetGuard 最接近的部分。
- [断开应用的网络](../caging-apps.md)：列表和开关，旁边也像 NetGuard 一样有 Wi-Fi 和移动数据规则。
- [限制](../limitations.md)：没有地址规则，意味着你要放弃什么。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

NetGuard 一栏于 2026 年 12 月 20 日读自它自己的网站、F-Droid 和 Google Play。NetCage 一栏来自它的代码。

| 功能 | NetGuard | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[netguard.me](https://netguard.me/)） | 是 |
| 应用在后台时仍然拦截 | 是（[netguard.me](https://netguard.me/)） | 是 |
| 不需要 Root | 是（[netguard.me](https://netguard.me/)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)） | 否 |
| 显示广告 | 否（[netguard.me](https://netguard.me/)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)） | 否 |

## NetGuard 多少钱？ {/* #what-does-netguard-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装；目前能访问的页面标有应用内购买，但没有显示各项价格 | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 2026 年 12 月 20 日 |
| Google Play 以外的专业功能 | 一次性 €0.10 | 一次性捐赠 0.10 欧元或以上，可解锁一次专业功能；捐赠 7 欧元或以上，可在你拥有的每部设备上解锁 | [netguard.me](https://netguard.me/) | 2026 年 12 月 20 日 |

NetCage 的防火墙也是免费的。它的[付费套餐](../plans-and-family.md#what-do-plus-and-family-add)提供的是备份历史和其他在线空间。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [NetGuard 自己的页面](https://netguard.me/)
- [F-Droid 上的 NetGuard](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [Google Play 上的 NetGuard](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/netguard)
- [所有对比](./index.md)
