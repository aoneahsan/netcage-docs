---
title: "Firewall No Root から移る"
description: "Firewall No Root も NetCage も、root 化なしで回線ごとにアプリの通信を切れます。ホストのルールと DNS か、スケジュールと共有パックか。選び方を説明します。"
sidebar_label: "Firewall No Root から"
sidebar_position: 12
tags: [comparison]
last_update:
  date: 2027-01-02
---

アプリごとのスイッチに加えて、ホストとドメインのルール、フィルタリスト、DNS の変更もほしいなら、Firewall No Root が向いています。現在 Google Play にあります。NetCage はスイッチだけで、ほかに管理するものはほとんどありません。更新するリストはありません。友だちが同じ設定をほしがったら、Cage Pack で共有できます。

## スイッチのほかに何が違いますか？ {/* #whats-different-beyond-the-switch */}

加わる機能の方向が違います。どちらも root 化なしで、Wi-Fi とモバイルのアプリごとのスイッチを使えます。Firewall No Root では、NetCage にはないホストとドメインのルールとフィルタリストに加えて、DNS の変更もできます。NetCage では、プロファイル、一時許可の付いたスケジュール、Cage Pack が加わります。

Firewall No Root が Android の VPN 機能を使っている間、NetCage は使えません。VPN 機能は 1 つしかないからです。

## スイッチは同じです。ほかに何がほしいですか？ {/* #the-switch-is-the-same-what-else-do-you-want */}

この章で最も似ている 2 つなので、加わる機能で決まります。

| ほしいもの | 使うアプリ |
|---|---|
| ホストやドメインのルール、フィルタリスト、DNS の変更 | Firewall No Root |
| Google Play からのインストールと更新 | Firewall No Root |
| 曜日と時刻で始まり、終わる通信オフ | NetCage |
| 1 つのアプリを 10 分だけ通信オンにして、自動で元に戻す | NetCage |
| アプリの一覧をリンクで誰かに送る | NetCage |

## ルールはどう対応しますか？ {/* #how-do-my-rules-map-across */}

アプリごとのルールなら、ここで取り上げたどのアプリよりもうまく対応します。

1. Wi-Fi とモバイルの両方をブロックしている場合：NetCage でスイッチを切り替えれば終わりです。
2. どちらか一方をブロックしている場合：アプリを通信オフにしてから、「[通信をオフにする回線](../caging-apps.md#how-do-i-change-one-apps-rule)」を同じように設定してください。
3. ホストとドメインのルール：置き場所がありません。アプリ全体を通信オフにするか、今のアプリを使い続けてください。
4. 変更した DNS サーバー：NetCage は設定しないので、切り替えた後にスマートフォンが何を使っているかを確かめてください。バージョン 1.14.0 からは、[広告を減らす](../fewer-ads-and-no-new-apps.md)で、Android の問い合わせ先を AdGuard DNS にできます。

更新の方法も変わります。Google Play が代わりに更新することはなくなります。NetCage が[新しいバージョンをお知らせ](../app-updates.md)し、APK をご自身で上書きインストールします。

## 最初に読むとよいのは？ {/* #what-should-you-read-first */}

ホストのルールは移せません。NetCage は Firewall No Root から何もインポートしません。代わりに何があるかは、次のページでわかります。

- [アプリの通信をオフにする](../caging-apps.md)：スイッチと、Wi-Fi とモバイルのルール。
- [スケジュールと一時許可](../schedules-and-day-passes.md)：ホストのルールの代わりに NetCage でできること。
- [Cage Pack](../cage-packs.md)：設定をほかの人に渡す方法。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

Firewall No Root の側は、見つかった唯一のページである Google Play のページを、2027年1月2日に読んだものです。

| 機能 | Firewall No Root: App Firewall | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | はい |
| オープンソース | 確認したページに記載なし | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)） | いいえ |

## Firewall No Root の料金は？ {/* #what-does-firewall-no-root-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。現在確認できる掲載ページにはアプリ内購入の表示がありますが、各アイテムの価格は示されていません | [play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall) | 2027年1月2日 |

NetCage は、アプリの中で機能の解除を販売していません。[プラン](../plans-and-family.md)はウェブサイトで購入します。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [Firewall No Root: App Firewall の公式ページ](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/firewall-no-root)
- [すべての比較](./index.md)
