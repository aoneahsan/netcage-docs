---
title: "从 PCAPdroid 换过来"
description: "PCAPdroid 捕获并解密应用流量。NetCage 什么都不记录，只负责拒绝。怎样先用一个查清楚，再用另一个断网。"
sidebar_label: "从 PCAPdroid 换过来"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

想查看数据包，就用 PCAPdroid：捕获、解密 TLS、导出 PCAP 文件，另外付费还能拦截应用。NetCage 适合什么都不想分析的人。它只读取发送拒绝答复所需的头部，从不记录你的流量。

## 与 PCAPdroid 相比，NetCage 会看什么？ {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

几乎什么都不看。它只在内存中读取把拒绝答复送到对的地方所需的头部字段，没有捕获，没有流量日志，也不能导出流量。如果你打开 PCAPdroid 是为了弄清一个应用在做什么，NetCage 不会告诉你。

Android 只有一个 VPN 通道。PCAPdroid 占用时，NetCage 就开不了。

## 你还在调查，还是已经查完了？ {/* #are-you-investigating-or-finished */}

PCAPdroid 回答的是“这个应用在发送什么、发到哪里？”。它捕获数据包，解密 TLS，导出 PCAP 文件，付费的防火墙可以按应用、域名或 IP 地址拦截。开发者、测试人员和好奇的人应该留在那里。

NetCage 什么都不回答。它用在调查之后：你已经看够了，只想断开那个应用的网络，不想再多照看一个工具。

## 可以先后使用两者吗？ {/* #can-i-use-both-one-after-the-other */}

可以，而且这样最合理。两者都模拟 VPN，所以要轮流来。

1. 在 PCAPdroid 里捕获，直到你知道问题出在哪个应用。如果以后还要用，请导出文件。
2. 停止捕获，再在 NetCage 里开启防火墙，[断开那个应用的网络](../caging-apps.md#how-do-i-cage-one-app)。
3. 想再次捕获时，断网会随之失效。启动 PCAPdroid 会占用通道，[NetCage 会停止并告诉你](../limitations.md#why-can-only-one-vpn-run)，在你换回来之前，已断网的应用都能联网。

第三步也意味着有一个实验做不了：在同一部手机上，你无法用 PCAPdroid 观察已断网的应用被拒绝。NetCage 的[隧道说明](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection)写明了应用会收到什么：TCP 重置，或 ICMP 端口不可达的答复。

## 哪些页面对 PCAPdroid 用户有用？ {/* #which-pages-matter-to-a-pcapdroid-user */}

捕获设置都带不过来；NetCage 不会从 PCAPdroid 导入任何东西。你会想先看确切的答案：

- [工作原理](../how-it-works.md)：隧道究竟读取哪些头部字段。
- [限制](../limitations.md)：系统网络连接，以及共用用户 ID 的情况。
- [断开应用的网络](../caging-apps.md)：开关本身。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

PCAPdroid 一栏于 2026 年 12 月 20 日读自 GitHub、F-Droid 和 Google Play。第一行写着“部分”，因为它拦截应用是付费功能。

| 功能 | PCAPdroid | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 部分（[github.com](https://github.com/emanuele-f/PCAPdroid)） | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 是（[github.com](https://github.com/emanuele-f/PCAPdroid)） | 是 |
| 开源 | 是（[f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)） | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)） | 否 |

## PCAPdroid 多少钱？ {/* #what-does-pcapdroid-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装；目前能访问的页面标有应用内购买，但没有显示各项价格。防火墙被列为付费功能 | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 2026 年 12 月 20 日 |

在 NetCage 这里正好相反：断网是免费的，[付费的部分](../plans-and-family.md)是在线存储。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [PCAPdroid 自己的页面](https://github.com/emanuele-f/PCAPdroid)
- [F-Droid 上的 PCAPdroid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [Google Play 上的 PCAPdroid](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/pcapdroid)
- [所有对比](./index.md)
