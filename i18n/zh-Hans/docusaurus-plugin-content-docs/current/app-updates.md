---
title: "一步步更新 NetCage 的 APK"
sidebar_label: 更新
description: "NetCage 以 APK 的形式提供，所以没有商店替你更新。这里讲怎样用新版本覆盖旧版本、Android 为什么可能拒绝，以及文字文件会改变什么。"
sidebar_position: 8.6
tags: [updates, release]
last_update:
  date: 2026-12-20
---

有新版本时，NetCage 会告诉你。点“更新”，就会从 NetCage 网站下载签名的 APK。

## NetCage 为什么要我更新？ {/* #why-does-netcage-ask-me-to-update */}

因为某个版本已被取代。普通更新时，你会看到“NetCage 有新版本，下次打开时必须更新。”。紧急更新时，NetCage 会显示“这个版本必须更新”和原因，并停留在那个界面，直到更新完成。

## 怎样更新 NetCage？ {/* #how-do-i-update-netcage */}

1. 在应用里点“更新”，或回到 [NetCage 网站](https://netcage.aoneahsan.com/download)。
2. 想先了解变化，可以阅读[更新日志](./changelog.md)。[版本订阅源](/feed)里有同样的列表，可以用订阅阅读器查看。
3. 把文件的 SHA-256 与网站首页上的值核对。
4. 打开文件，直接覆盖安装现有应用。不要先卸载：移除应用会一并移除存在这部手机上的规则。
5. 打开 NetCage，确认顶部仍显示**防火墙已开启**。防火墙关闭期间，你断网的应用是可以联网的，所以收起手机之前请先看一眼。

请留一份备份。如果新文件的签名证书与已安装的不同，Android 会拒绝替换，所以移除旧应用之前请先导出你的配置，安装新应用后再导入。

## Android 为什么拒绝新版本？ {/* #why-does-android-refuse-the-new-version */}

通常是因为签名证书。只有两个 APK 由同一个密钥签名，Android 才会用一个覆盖另一个。NetCage 1.14.0 与 1.13.0 使用同一份证书，所以可以直接覆盖更新。不是从 NetCage 网站得到的副本可能不匹配，Android 拒绝它是对的。

## 哪些更改不需要新的 APK？ {/* #which-changes-arrive-without-a-new-apk */}

从 1.5.0 版起，对文字的修正。你打开 NetCage 时，它会获取带有更正文字的签名文件，并从下次启动起使用。新功能和新权限始终需要新的 APK。[隐私页面](./privacy.md#which-providers-can-receive-data)列出了这项检查会发送什么。

## 离线时会怎样？ {/* #what-if-im-offline */}

NetCage 照常工作。检查时连不上服务器，不会让任何功能停用；NetCage 已经告诉过你的更新，下次打开时仍然有效。

## 网站也是这样更新吗？ {/* #does-the-website-update-the-same-way */}

是的，而且大多不用问你：已经打开的标签页，会在下次切换页面时换到新版本。如果某个版本已被取代，网站会请你更新；更新会重新加载页面。

相关内容：[更新日志](./changelog.md) · [设置和你的数据](./settings-and-data.md)
