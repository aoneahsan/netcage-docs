---
title: "从 AFWall+ 换到不需要 Root 的防火墙"
description: "AFWall+ 需要 Root，但不占用 VPN 通道。NetCage 不需要 Root，但会占用它。什么时候哪种取舍更合理，以及怎样离开 iptables。"
sidebar_label: "从 AFWall+ 换过来"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

在已 Root 的手机上，AFWall+ 是合适的工具：有 iptables 规则、配置文件和 Tasker 联动，又不占用 Android 的 VPN 通道。NetCage 则是给没有 Root 的手机用的，它受支持的引擎使用 VPN 通道，除此之外别无要求。

## 离开 iptables，会失去什么？ {/* #what-do-you-give-up-by-leaving-iptables */}

空着的 VPN 通道。AFWall+ 在已 Root 的手机上写入 iptables 规则，不碰那个通道；NetCage 受支持的引擎会占用它，但不需要 Root。NetCage 开启时，你不能运行其他任何 VPN，而 AFWall+ 从不要求你做这个选择。

NetCage 确实带有 Root 引擎，但它要你自己开启，属于实验性功能，而且从未在已 Root 的真机上运行过。请不要指望靠它来换。

## 你的手机还是 Root 过的吗？ {/* #is-your-phone-still-rooted */}

答案基本上就由它决定。

- **已 Root，而且你在用 VPN：** 留在 AFWall+。它在 VPN 通道之下工作，所以你的 VPN 可以照常运行。用 NetCage，就只能二选一。
- **已 Root，而且有针对漫游、局域网或 VPN 流量的规则：** 也留下。NetCage 只认两种网络：Wi-Fi 和移动数据。
- **不再有 Root**，因为换了新手机，或某次更新拿走了 Root：AFWall+ 在那里无法运行。NetCage 可以，只要是 Android 8.0 或以上版本。

## 怎样从 iptables 换到 VPN 通道？ {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. 趁手机还有 Root，先在 AFWall+ 里关闭防火墙。同一个应用上有两套规则，就很难看出是哪一套拒绝了连接。
2. 如果你在用 VPN，请断开它，并想清楚没有它行不行。NetCage 需要那个通道。
3. 断开那些应用的网络，再把 AFWall+ 的每个配置文件重建为 [NetCage 配置方案](../profiles.md#how-do-i-create-a-profile)。
4. 原来由 Tasker 任务切换 AFWall+ 配置文件的地方，改用[时间表](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule)。时间表只按星期和时间运行。NetCage 没有 Tasker 联动。

## 你在 AFWall+ 里的习惯，在这里对应什么？ {/* #where-do-your-afwall-habits-land */}

你的规则会留在 AFWall+ 里，因为 NetCage 不能导入它们。下面几页讲的是用什么来代替：

- [为什么同一时间只能运行一个 VPN？](../limitations.md#why-can-only-one-vpn-run)：不需要 Root，要用这个来换。
- [工作原理](../how-it-works.md)：在这里取代 iptables 的是什么。
- [时间表和临时放行](../schedules-and-day-passes.md)：NetCage 里最接近 AFWall+ 配置文件和 Tasker 联动的功能。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

AFWall+ 的答案于 2027 年 1 月 2 日读自它的 F-Droid 和 Google Play 页面；NetCage 的来自它的代码。请先看 Root 那一行。

| 功能 | AFWall+ | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 否（[f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 否（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | 否 |

## AFWall+ 多少钱？ {/* #what-does-afwall-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装，没有广告或应用内购买标记 | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2027 年 1 月 2 日 |
| AFWall+ (Donate) | 一次性 US$9.99 | Google Play 美国区的付费版。GitHub README 把它作为解锁密钥链接；它多出的是导入 AFWall+ 偏好设置和日志统计 | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2027 年 1 月 2 日 |

NetCage 这边没有解锁密钥。防火墙的每项功能都在免费应用里，[Plus 和 Family](../plans-and-family.md) 是为在线账号准备的。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [AFWall+ 自己的页面](https://github.com/ukanth/afwall)
- [F-Droid 上的 AFWall+](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [Google Play 上的 AFWall+](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/afwall-plus)
- [所有对比](./index.md)
