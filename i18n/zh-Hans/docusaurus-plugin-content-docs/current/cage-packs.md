---
title: "Cage Pack：分享和导入一组应用"
sidebar_label: Cage Pack
description: "怎样发布、导入、举报和屏蔽 Cage Pack，也就是可以分享的 NetCage 配置方案，而不暴露发布者的账号，以及 Cage Pack 为什么可能变得不可用。"
sidebar_position: 6
tags: [cage-packs, profiles, sharing, moderation]
---

Cage Pack 是可以分享、可以编辑的配置方案，包含名称、表情符号和 Android 包名列表。导入会创建一个配置方案，并保持未启用。先看看里面有哪些应用，再决定要不要启用。

## 怎样发布 Cage Pack？ {/* #how-do-i-publish-a-cage-pack */}

登录后打开**配置方案**，选一个配置方案，再选**发布 Cage Pack**。看清楚哪些内容会公开，接受现行的 Cage Pack 条款，然后点**发布**。

任何拿到链接的人都能看到 Cage Pack 的名称、表情符号和 Android 包名列表。打开链接还会返回一个不透明的发布者 ID，好让另一部手机识别并屏蔽来自同一发布者的 Cage Pack。它不会返回你的 Google 身份或 Supabase 用户 ID。

不要发布仇恨、骚扰、色情或暴力内容、违法操作说明、冒充他人、推广恶意软件或欺骗性链接。Cage Pack 被举报后，审核期间可能无法再被导入。

## 怎样查看或删除我发布的 Cage Pack？ {/* #how-do-i-see-or-delete-the-packs-i-published */}

打开**设置 › 账号 › 你的 Cage Pack**：每个 Cage Pack 都会显示其中的应用、被导入的次数和链接。点**删除**，它的链接会永久失效，谁都无法再导入它。别人已经导入的副本、你自己的配置方案，以及关于这个 Cage Pack 的举报，都保持不变。被举报后正在审核的 Cage Pack，在审核结束前无法导入。

## 怎样导入 Cage Pack？ {/* #how-do-i-import-a-cage-pack */}

在 NetCage 中打开链接。导入不需要账号。预览会显示这部手机上已安装的应用，并统计没有安装的包名数量。NetCage 会跳过没有安装的软件包。

点**导入**，会创建一个可以编辑的配置方案。在你看过并选择启用之前，它保持未启用。

## 怎样举报 Cage Pack？ {/* #how-do-i-report-a-cage-pack */}

在导入预览中点**举报**，选一个原因，可以补充详情，然后发送。举报不需要账号。收到第一个有效举报后，在开发者审核期间，这个 Cage Pack 无法再被导入。在发出举报的那次安装里，导入会一直停用。

NetCage 会发送 Cage Pack 代码、原因、你补充的详情，以及为这次安装生成的随机令牌。举报服务存储由该令牌经 HMAC 得出的哈希值，用来过滤重复举报、限制举报数量。

## 怎样屏蔽发布者？ {/* #how-do-i-block-a-publisher */}

在导入预览中点**屏蔽**。这个 Cage Pack 的导入会停用，这部手机还会拒绝今后带有相同不透明发布者 ID 的 Cage Pack。这个 ID 留在这部手机上；屏蔽时，不会把你的选择告诉发布者。

可以立即点**撤销**。以后想取消，请打开**设置 › 数据 › 已屏蔽的发布者**，再点**取消屏蔽**。取消本机的屏蔽，不会让作者已移除或因审核而不可用的 Cage Pack 恢复。

## 为什么 Cage Pack 不可用？ {/* #why-is-a-cage-pack-unavailable */}

可能是发布者移除了它，可能是有人举报后正在审核，可能是开发者审核后移除了它，也可能是发布者删除了账号。已被停用的发布者，不能靠删除并重建本地的发布者记录来重新发布。

## 需要账号吗？ {/* #do-i-need-an-account */}

发布需要登录账号，这样 Cage Pack 才有归属。导入、举报和在本机屏蔽发布者，不登录都能用。

发布之前，请阅读具有约束力的 [Cage Pack 条款](https://netcage.aoneahsan.com/terms)和完整的[隐私说明](./privacy.md)。
