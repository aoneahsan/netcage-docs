---
title: "Android 版 AdGuard から移る"
description: "AdGuard はアプリの中の広告をフィルタリングし、無料版の対象はブラウザだけです。NetCage は何もフィルタリングせず、選んだアプリの通信を切ります。ライセンスが必要な人は誰かを説明します。"
sidebar_label: "AdGuard から"
sidebar_position: 10
tags: [comparison]
last_update:
  date: 2026-12-20
---

AdGuard は、使い続けるアプリから広告とトラッカーを取り除き、1 つのライセンスで複数の端末に使うためのものです。NetCage は、選んだアプリをフィルタリングではなく丸ごと拒否します。証明書のインストールも、持ち歩くライセンスもありません。

## NetCage は AdGuard のようにフィルタリングしますか？ {/* #does-netcage-filter-like-adguard */}

フィルタリングは一切しません。AdGuard は、アプリをオンラインにしたまま、表示する内容をきれいにします。NetCage は、選んだアプリの接続を拒否し、ほかのアプリには触れません。更新するリストもありません。オンラインのままのアプリの広告は、そのまま残ります。

AdGuard の端末内の VPN と NetCage は、同じ VPN 機能を必要とします。Android が許す VPN は一度に 1 つです。

## 必要なのは、フィルターですか、スイッチですか？ {/* #do-you-need-a-filter-or-a-switch */}

- **広告の多いアプリでニュースを読み、動画を見る。** 必要なのはフィルターです。AdGuard の無料版はブラウザをきれいにしますが、公式サイトには、無料版ではアプリをフィルタリングできないと書かれています。
- **複数の端末で広告をなくしたい。** AdGuard のライセンスは 3 台または 9 台が対象です。NetCage の対象は、インストールした Android スマートフォンです。
- **1 つのアプリに、オンラインになる理由がない。** 必要なのはスイッチです。懐中電灯アプリを黙らせるためにフィルターにお金を払うのは、大げさです。

## ライセンスとフィルターはどうすればよいですか？ {/* #what-should-i-do-about-my-licence-and-filters */}

1. AdGuard のライセンス情報を安全な場所に保管してください。フィルタリングが恋しくなったら、戻りたくなるはずです。
2. AdGuard の保護を停止してから、NetCage を開始してください。root 化していないスマートフォンでは、AdGuard は端末内の VPN で動きます。NetCage に必要なのも、その VPN 機能です。
3. オフラインにしたいアプリを通信オフにしてください。購読するリストも、インストールする証明書もありません。
4. オンラインのままのアプリを開いてください。広告が戻っています。[NetCage はアプリの中には触れない](../index.md)からです。

NetCage の届き方は、すでにご存じのものです。Android 版 AdGuard と同じく、開発元のウェブサイトから入手する APK です。開く前に、SHA-256 を NetCage のトップページの値と照合してください。

## AdGuard の利用者が最初に読むとよいのは？ {/* #what-should-an-adguard-user-read-first */}

AdGuard のフィルターは 1 つも引き継げません。NetCage は AdGuard から何もインポートしません。役割の違いは、次のページでわかります。

- [仕組み](../how-it-works.md)：アプリを拒否すること。フィルタリングとは別の仕事です。
- [アプリの通信をオフにする](../caging-apps.md)：フィルターの設定の代わりにすること。
- [制限](../limitations.md)：アプリ全体のブロックでは手の届かないもの。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

2026年12月20日に adguard.com で読み取れたのは、1 行だけです。選んだ 1 つのアプリの通信をブロックするか、バックグラウンドでもブロックを続けるか、オープンソースか、広告を表示するか、アプリ内購入を販売するかは、サイトに書かれていないため、5 行を省いています。

| 機能 | AdGuard Ad Blocker for Android | NetCage |
|---|---|---|
| root 化が不要 | はい（[adguard.com](https://adguard.com/en/adguard-android/overview.html)） | はい |

## AdGuard の料金は？ {/* #what-does-adguard-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| 無料版 | 無料 | 無料版はブラウザの広告をブロックします。サイトには、アプリのフィルタリングはできないと書かれています | [adguard.com](https://adguard.com/en/adguard-android/overview.html) | 2026年12月20日 |
| 個人ライセンス | 現在の見積もり | 3 台まで。1 年と永久から選べます。確認できたページに現在の価格は示されていませんでした。購入ページで見積もりを確認してください | [adguard.com](https://adguard.com/en/license.html) | 2026年12月20日 |
| ファミリーライセンス | 現在の見積もり | 9 台まで。1 年と永久から選べます。確認できたページに現在の価格は示されていませんでした。購入ページで見積もりを確認してください | [adguard.com](https://adguard.com/en/license.html) | 2026年12月20日 |

NetCage に端末ごとのライセンスはありません。ファイアウォールは、インストールしたどのスマートフォンでも無料です。[Family](../plans-and-family.md#how-does-family-work) の単位は、端末ではなくアカウントです。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [AdGuard Ad Blocker for Android の公式ページ](https://adguard.com/en/adguard-android/overview.html)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/adguard-android)
- [すべての比較](./index.md)
