---
title: "从 Firewall No Root 换过来"
description: "Firewall No Root 和 NetCage 都不需要 Root，都能按网络断开应用。前者多了主机规则和 DNS，后者多了时间表和可以分享的 Cage Pack。怎样选择。"
sidebar_label: "从 Firewall No Root 换过来"
sidebar_position: 12
tags: [comparison]
last_update:
  date: 2027-01-02
---

如果你在按应用的开关之外，还想要主机和域名规则、过滤列表和 DNS 更换功能，就选 Firewall No Root，它现在就在 Google Play 上。NetCage 就是开关，别的几乎都不用管：没有列表要更新。朋友想要你的配置时，分享一个 Cage Pack 就行。

## 开关之外，有什么不同？ {/* #whats-different-beyond-the-switch */}

多出来的功能方向不同。两者都不需要 Root，都能按应用开关 Wi-Fi 和移动网络。Firewall No Root 多了主机和域名规则、过滤列表，这些 NetCage 都没有；另外还有 DNS 更换功能。NetCage 多了配置方案、带临时放行的时间表，以及 Cage Pack。

如果 Firewall No Root 占用了 Android 的 VPN 通道，NetCage 就不能同时占用；通道只有一个。

## 开关都一样，你还想要什么？ {/* #the-switch-is-the-same-what-else-do-you-want */}

在这个部分里，这两款最接近，所以由多出来的功能来决定。

| 如果你想要 | 用 |
|---|---|
| 针对主机或域名的规则、过滤列表、DNS 更换功能 | Firewall No Root |
| 从 Google Play 安装和更新 | Firewall No Root |
| 按星期和时间开始、结束断网 | NetCage |
| 让一个应用出来十分钟，再自己回去 | NetCage |
| 用链接把你的应用列表发给别人 | NetCage |

## 我的规则怎样对应过来？ {/* #how-do-my-rules-map-across */}

只要是按应用的规则，就比这里的任何其他应用都好对应。

1. Wi-Fi 和移动网络都拦截的：在 NetCage 里拨一下开关就好。
2. 只拦截其中一种的：断开应用的网络，再把[断开哪种网络](../caging-apps.md#how-do-i-change-one-apps-rule)设成一样。
3. 主机和域名规则：没有地方可放。要么断开整个应用的网络，要么留在原处。
4. 更换过的 DNS 服务器：NetCage 不设置 DNS，所以换过来之后，请看看手机用的是哪个。从 1.14.0 版起，[少看广告](../fewer-ads-and-no-new-apps.md)可以让 Android 向 AdGuard DNS 查询。

更新方式也变了。Google Play 不再替你更新。NetCage 会[告诉你有新版本](../app-updates.md)，由你用新的 APK 覆盖旧的。

## 应该先读什么？ {/* #what-should-you-read-first */}

你的主机规则没有地方可去；NetCage 不会从 Firewall No Root 导入任何东西。这几页讲的是它用什么来代替：

- [断开应用的网络](../caging-apps.md)：开关，以及 Wi-Fi 和移动数据规则。
- [时间表和临时放行](../schedules-and-day-passes.md)：NetCage 有的不是主机规则，而是这个。
- [Cage Pack](../cage-packs.md)：把你的配置交给别人。

## 双方各自怎么说？ {/* #what-does-each-one-state */}

Firewall No Root 一栏于 2027 年 1 月 2 日读自它的 Google Play 页面，那是我们找到的唯一一个页面。

| 功能 | Firewall No Root: App Firewall | NetCage |
|---|---|---|
| 能断开选定的某个应用的网络 | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | 是 |
| 应用在后台时仍然拦截 | 我们核对的页面上未说明 | 是 |
| 不需要 Root | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | 是 |
| 开源 | 我们核对的页面上未说明 | 否 |
| 显示广告 | 否（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | 部分。只推广开发者自己的其他应用，没有广告网络 |
| 应用内购买 | 是（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | 否 |

## Firewall No Root 多少钱？ {/* #what-does-firewall-no-root-cost */}

| 套餐 | 价格 | 页面说明 | 来源 | 核对日期 |
|---|---|---|---|---|
| 应用 | 免费 | 在 Google Play 上免费安装；目前能访问的页面标有应用内购买，但没有显示各项价格 | [play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall) | 2027 年 1 月 2 日 |

NetCage 不在应用里出售任何解锁项。[它的套餐](../plans-and-family.md)在网站上购买。

## 在哪里可以核对？ {/* #where-can-i-check-this */}

- [Firewall No Root: App Firewall 自己的页面](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)
- [NetCage 网站上的对比](https://netcage.aoneahsan.com/compare/firewall-no-root)
- [所有对比](./index.md)
