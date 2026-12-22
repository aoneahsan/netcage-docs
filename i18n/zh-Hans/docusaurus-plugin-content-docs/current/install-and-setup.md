---
title: "安装并设置 NetCage"
sidebar_label: 安装和设置
description: 首次启动、VPN 授权、“完成初始设置”卡片、始终开启的 VPN、电池、通知、可选的使用情况访问权限，以及时间表为什么不需要定时权限。
sidebar_position: 3
tags: [setup, permissions, always-on-vpn]
---

NetCage 需要 **Android 8.0 或以上版本**。不需要 Root，也不需要电脑。

## 怎样安装 NetCage？ {/* #how-do-i-install-netcage */}

从 [NetCage 网站](https://netcage.aoneahsan.com/download)下载签名的 Android APK。打开之前，把文件的 SHA-256 与首页上的值核对。Android 可能会请你允许所用的浏览器或文件管理器安装应用。NetCage 需要 Android 8.0 或以上版本。

## 第一次怎样设置 NetCage？ {/* #how-do-i-set-up-netcage-for-the-first-time */}

设置 NetCage 分四步：选一个应用，阅读 VPN 说明，授予 Android 的 VPN 授权，并在防火墙运行期间保留它的前台通知。

第一个界面就是应用列表。它也是首页，上面会有一条标题为 **NetCage 会统计使用情况**的提示，只告诉你一次：使用情况统计和崩溃报告从首次启动起就开启。在授予任何权限之前，你就可以浏览已启用、已安装且能联网的应用，包括在后台运行和没有桌面图标的软件包。只有打开**显示系统应用**，才会出现系统应用。

顶部有一张卡片，写着**点一下就能开始**和“NetCage 需要使用 Android 的 VPN 通道”，还有一个**授予权限**按钮。点它之后，会先显示 NetCage 自己的说明：

> NetCage 会使用 Android 的 VPN 通道
>
> 只有属于已断网 Android UID 的应用才会进入 NetCage 的隧道；不属于这些 UID 的应用照常联网。NetCage 会查看 IP 和传输层头部字段，好在本机把拒绝答复发给对应的应用，不检查数据内容，也不查看主机名。这些流量既不记录，也不转发。没有 Android 的 VPN 授权，防火墙无法启动。

选择**继续**，就会出现 Android 自己的 VPN 授权对话框。那是系统的对话框，不是 NetCage 的；Android 会在那里告诉你，这个应用可以监控网络流量，它对每个 VPN 应用都显示这条警告。选择**暂时不用**，就不会申请任何权限，之后随时可以回到这张卡片。

这份说明只显示一次。你接受之后，再点就会直接打开授权对话框。

## 还有哪些设置没完成？ {/* #what-setup-is-still-required */}

授予 VPN 权限之后，只要还缺某项有用的权限，列表顶部就会出现**完成初始设置**卡片。它只列出真正没完成的步骤，并提供：

- **全部步骤**：打开完整的设置界面。
- **暂时不用**：暂时收起卡片。它会记住你关闭时还有哪些步骤没完成。

完整的界面在**设置 ▸ 高级 ▸ 初始设置与权限**。每次打开，它都会从系统重新读取每一项权限，所以你在 Android 设置里改了什么再回来，看到的是实际情况，不是缓存的结果。

## 应该完成哪些设置步骤？ {/* #which-setup-steps-should-i-complete */}

界面按下面的顺序列出它们。不适用于你的 Android 版本的步骤不会显示。

### NetCage 为什么需要 VPN 权限？ {/* #why-does-netcage-need-vpn-permission */}

只有属于已断网 Android UID 的应用才会进入 NetCage 的隧道；不属于这些 UID 的应用照常联网。NetCage 会查看 IP 和传输层头部字段，好在本机把拒绝答复发给对应的应用，不检查数据内容，也不查看主机名。这些流量既不记录，也不转发。没有 Android 的 VPN 授权，防火墙无法启动。

Android 在 [VPN 开发者指南](https://developer.android.com/develop/connectivity/vpn)中说明了授权流程和按应用路由的方式。

必需。没有它，任何应用都无法断网。

### 怎样让防火墙在后台保持运行？ {/* #how-do-i-keep-the-cage-active-in-the-background */}

把 NetCage 的电池用量设为“无限制”，Android 就不太会在后台停止防火墙。

强烈建议。不这样设置，Android 可能会停止服务，防火墙就悄悄关掉了。点**打开应用设置**会进入 NetCage 的“应用信息”：打开电池选项，选“无限制”。小米手机上，先选“省电策略”，再选“无限制”。Android 另有一项低电耗模式豁免，可设可不设。

### 为什么 Android 会一直显示 VPN 通知？ {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android 要求 NetCage 的 VPN 在防火墙开启期间以前台服务的形式运行。发布的版本声明了 `systemExempted`，这是所配置的 `VpnService` 符合条件的前台服务类型；它没有声明 `specialUse`。声明类型本身并不能让服务保持运行，也不能让通知显示出来。

在 Android 13 及以上版本中，请允许通知，这样 VPN 运行通知和上面的**暂停 15 分钟**、**停止**按钮才能一直看到。暂停之后，通知上会提供**继续**和**停止**。如果 Android 停止了前台服务，所有选中的应用都会恢复正常联网，直到你重新开启防火墙，前提是 Android 的**屏蔽未使用 VPN 的所有连接**设置保持关闭。

Android 在[前台服务类型参考](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted)中列出了 `systemExempted` 及其适用条件。

### 怎样开启“始终开启的 VPN”？ {/* #how-do-i-turn-on-always-on-vpn */}

要让防火墙一直在，这是最值得设置的一项：它会在开机时、你的应用启动之前就开启防火墙。在中文系统里，路径是**设置 ▸ 网络和互联网 ▸ VPN ▸ NetCage 旁的 ⚙ ▸ 始终开启的 VPN**；英文系统里是：

```text
设置 ▸ 网络和互联网 ▸ VPN ▸ NetCage 旁的 ⚙ ▸ 始终开启的 VPN
```

设置界面上有**打开 VPN 设置**按钮，可以直接带你过去。

:::warning[请让“屏蔽未使用 VPN 的所有连接”保持关闭]
这个开关会让 Android 丢弃所有不经过 VPN 的流量。NetCage 的隧道**只承载已断网的 Android UID**，所以打开它会切断不属于这些 UID 的所有应用，与 NetCage 的用途正好相反。
:::

Android 没有提供让应用读取“始终开启的 VPN”是否已开启的方法，所以 NetCage 从不把这一步标为已完成，也从不为此催你。

## 时间表需要定时权限吗？ {/* #do-schedules-need-a-timing-permission */}

不需要。NetCage 没有精确闹钟权限，所以初始设置里没有定时这一步，也没有什么要授予的。

在时间表或临时放行改变断网状态的几分钟之前，一个闹钟会唤醒 NetCage，由一个短暂的前台服务用自己的计时器完成更改。没有上面说的电池豁免，Android 可能不允许从后台启动这项服务。那时会改由普通闹钟来完成，可能比你选的那一分钟晚。

[到点时会发生什么](./schedules-and-day-passes.md#what-happens-at-a-boundary)讲了整个过程。

## 怎样显示手机上的流量总量？ {/* #how-do-i-show-on-device-data-totals */}

**设置 ▸ 高级 ▸ 授予使用情况访问权限，查看流量总量。**

授予之后，应用详情页里会显示每个应用的**流量用量**，排序方式里也会多出“流量用量（7 天）”。这项权限要在 Android 自己的设置里授予，属于特殊应用权限，所以应用内没有对话框。

断网从不依赖它。不授予，除了看不到这些总量，什么都不会变。

## 怎样让防火墙随手机一起启动？ {/* #how-do-i-start-the-cage-with-the-phone */}

**设置 ▸ 运行方式 ▸ 开机自动启动**会在重启后恢复防火墙。再加上“始终开启的 VPN”，你的应用还没机会联网，防火墙就已经开启了。

## 接下来设置什么？ {/* #what-should-i-set-up-next */}

- [断开应用的网络](./caging-apps.md)：列表、筛选、批量操作和图标。
- [小部件和快捷设置开关](./widgets-and-tile.md)：不打开应用也能控制。
