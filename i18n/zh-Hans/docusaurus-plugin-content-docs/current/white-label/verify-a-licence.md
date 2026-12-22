---
title: "检查 NetCage 白标许可"
sidebar_label: 检查许可
description: "任何人都可以用许可密钥，或许可副本所用的域名，来检查 NetCage 白标许可；这里说明怎样检查，以及检查会显示什么。"
sidebar_position: 5
tags: [white-label, verification]
last_update:
  date: 2026-12-20
---

每个许可副本都带有许可密钥，它的网站会提供许可文件。任何人都可以在[验证页面](https://netcage.aoneahsan.com/verify-license)检查其中任意一项。验证由我们的许可服务运行。

## 按密钥 {/* #by-key */}

粘贴密钥。结果是以下之一：许可有效；已签发，仍在设置中；已撤销；或没有许可使用这个密钥。有效的许可会显示它给谁使用、涵盖的平台和域名、签发日期，以及更新截止日期。

## 按域名 {/* #by-domain */}

输入副本的网站所用的主机名，例如 `app.example.com`。服务会通过 HTTPS 从该主机获取许可文件，并检查其中写明的密钥。结果会说明：这个域名已获许可；提供了许可，但该许可不涵盖这个域名；提供的文件没有指明有效的许可；没有提供文件；或无法访问。

## 看到结果后该怎么做？ {/* #what-should-i-do-with-the-answer */}

| 检查结果 | 对你意味着什么 |
|---|---|
| 许可有效 | 所列公司获准在所列的域名和平台上使用。如果你是从别人那里购买或使用这款应用的，请问问对方原因 |
| 已签发，仍在设置中 | 许可已经付款，但副本还没有发布。如果应用看起来已经做好，却得到这个结果，就值得问一问 |
| 已撤销 | 许可已被终止，原因是使用超出条款，或用在它未涵盖的域名上 |
| 没有许可使用这个密钥 | 先检查密钥有没有输错，再向卖家索取证书 |
| 域名没有提供文件，或无法访问 | 这不能证明有许可，也不能证明没有。可能是网站暂时打不开，或文件缺失。请改用密钥试试 |

检查的对象是许可，不是你手机上的文件。它不能告诉你，下载的 APK 有没有被改动过。要确认这一点，请把文件的 SHA-256 与发布者提供的值比对。

## 许可文件 {/* #the-licence-file */}

许可副本的网站会提供 `/.well-known/netcage-white-label-license.json`：

```json
{
  "$schema": "netcage-white-label-license",
  "product": "NetCage",
  "publicKey": "NETCAGE-WL-…",
  "client": "The buyer's company",
  "domain": "app.example.com",
  "verifyUrl": "https://netcage.aoneahsan.com/verify-license?key=NETCAGE-WL-…",
  "issuedAt": "…"
}
```

同一个文件夹还以 `netcage-white-label-license.pdf` 提供许可证书。这两个文件都由我们在部署副本时添加，不用买家编写。

## 检查绝不会显示什么 {/* #what-a-check-never-shows */}

邮箱地址、电话号码或价格。只显示公开的信息：客户名称、获许可的域名、平台、状态和日期。
