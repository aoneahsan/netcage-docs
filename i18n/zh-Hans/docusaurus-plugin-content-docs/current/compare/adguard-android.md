---
title: "从 AdGuard Android 版换过来"
description: "AdGuard 过滤应用里的广告，免费版只管浏览器。NetCage 什么都不过滤，只断开选定应用的网络。谁需要许可，谁不需要。"
sidebar_label: "从 AdGuard 换过来"
sidebar_position: 10
tags: [comparison]
last_update:
  date: 2026-12-20
---

AdGuard 用来过滤掉常用应用里的广告和跟踪器，一份许可覆盖多部设备。NetCage 直接拒绝选定的应用联网，而不是过滤它，不用安装证书，也不用管理许可。

## NetCage 能像 AdGuard 一样过滤吗？ {/* #does-netcage-filter-like-adguard */}

它完全不过滤。AdGuard 在应用保持在线的同时，清理它显示的内容；NetCage 拒绝选定应用的连接，不碰其他应用，也没有列表要更新。你允许联网的应用，里面的广告还在原处。

AdGuard 的本地 VPN 和 NetCage 要的是同一个通道，而 Android 同一时间只允许一个 VPN。

## 你需要的是过滤，还是开关？ {/* #do-you-need-a-filter-or-a-switch */}

- **你用来看新闻、看视频的应用里全是广告。** 你需要过滤。AdGuard 的免费版本可以清理浏览器，但它的网站写明这个版本不能过滤应用。
- **你想在不止一部设备上去除广告。** AdGuard 的许可覆盖 3 部或 9 部设备。NetCage 只管装了它的那部 Android 手机。
- **某一个应用根本不该联网。** 你需要开关。为了让一个手电筒应用安静下来，去付费买过滤工具，就小题大做了。

## 我的许可和过滤器该怎么办？ {/* #what-should-i-do-about-my-licence-and-filters */}

1. 把 AdGuard 的许可信息存到稳妥的地方。如果想念过滤功能，你会想换回去。
2. 在 AdGuard 里停止保护，再开启 NetCage。在没有 Root 的手机上，AdGuard 通过本地 VPN 工作，而那正是 NetCage 需要的通道。
3. 断开该离线的应用的网络。没有列表要订阅，也没有证书要安装。
4. 打开你允许联网的应用。它们的广告又回来了，因为 [NetCage 不碰应用里面的内容](../index.md)。

NetCage 的安装方式你应该不陌生：和 AdGuard Android 版一样，它是从开发者自己的网站下载的 APK。打开之前，请把它的 SHA-256 与 NetCage 首页上的值核对。

## AdGuard 用户应该先读什么？ {/* #what-should-an-adguard-user-read-first */}

你的 AdGuard 过滤器都带不过来；NetCage 不会从它导入任何东西。读这几页，看看这件事有什么不同：

- [工作原理](../how-it-works.md)：拒绝一个应用，这和过滤一个应用不是一回事。
- [断开应用的网络](../caging-apps.md)：不用设置过滤器，你要做的是这个。
- [限制](../limitations.md)：断开整个应用也够不到的地方。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

2026 年 12 月 20 日，在 adguard.com 上只能读到一行。网站没有说明 AdGuard 是否能断开选定的某个应用的网络、是否在后台仍然拦截、是否开源、是否显示广告，以及是否有应用内购买，所以有五行没有列出。

| 功能 | AdGuard Ad Blocker for Android | NetCage |
|---|---|---|
| 不需要 Root | 是（[adguard.com](https://adguard.com/en/adguard-android/overview.html)） | 是 |

## AdGuard 多少钱？ {/* #what-does-adguard-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 免费版本 | 免费 | 免费版本拦截浏览器中的广告；网站上写明它不能过滤应用 | [adguard.com](https://adguard.com/en/adguard-android/overview.html) | 2026 年 12 月 20 日 |
| 个人许可 | 以当前报价为准 | 覆盖 3 部设备，提供一年和终身两种选择。能访问的页面没有显示当前价格，请到购买页面查看报价 | [adguard.com](https://adguard.com/en/license.html) | 2026 年 12 月 20 日 |
| 家庭许可 | 以当前报价为准 | 覆盖 9 部设备，提供一年和终身两种选择。能访问的页面没有显示当前价格，请到购买页面查看报价 | [adguard.com](https://adguard.com/en/license.html) | 2026 年 12 月 20 日 |

NetCage 没有按设备计算的许可。装在哪部手机上，防火墙都免费；[Family](../plans-and-family.md#how-does-family-work) 按账号计算，不按设备计算。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [AdGuard Ad Blocker for Android 自己的页面](https://adguard.com/en/adguard-android/overview.html)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/adguard-android)
- [所有对比](./index.md)
