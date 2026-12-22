---
title: "NetGuard から移る"
description: "NetGuard はアドレス別に絞り込み、通信ログを残します。NetCage はアプリ全体の通信を切るだけです。使い続けたほうがよい人と、ルールを手作業で移す方法を説明します。"
sidebar_label: "NetGuard から"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

現在 Google Play と F-Droid で入手でき、必要に応じてアドレス別のフィルタリングと通信ログを使えるオープンソースのファイアウォールがほしいなら、NetGuard を使い続けてください。NetCage はもっと役割が狭く、アプリごとに 1 つのスイッチがあるだけで、細かい調整はありません。通信オフのアプリは、フォアグラウンドでもバックグラウンドでも、このスマートフォン上で拒否されます。ほかはオンラインのままです。

## NetGuard のほうが踏み込めるのはどこですか？ {/* #where-does-netguard-go-further */}

アプリの中です。どちらも root 化なしで、アプリごとに通信の可否を決めます。ただし NetGuard の有料機能ではアドレス別のフィルタリングが加わり、通信ログも残せます。NetCage にはアドレスのルールも通信ログもありません。通信オフのアプリは丸ごと拒否し、通信オンのアプリには触れません。

Android が VPN 機能を渡すのは、一度に 1 つのアプリだけです。スマートフォンで NetGuard が使っている間、NetCage を並べて動かすことはできません。

## NetGuard を使い続けたほうがよいのは？ {/* #who-should-stay-with-netguard */}

- **アプリに、あるアドレスは許可し、ほかは許可しない場合。** このルールにあたるものは、NetCage にはありません。アプリは通信オンか通信オフのどちらかです。
- **通信ログを読む場合。** NetCage の[イベントログ](../settings-and-data.md#how-do-i-read-the-event-log)に残るのは、スケジュールの開始など、遮断が行ったことです。アプリがどこに接続しようとしたかは決して残りません。
- **ソースコードを読みたい、またはストアから更新したい場合。** NetGuard は F-Droid と Google Play にあります。NetCage はソースコードを公開しておらず、専用のウェブサイトから APK で届きます。

NetGuard の設定が、ブロックしたアプリの一覧だけなら、移る価値があります。その場合、[プロファイル](../profiles.md)や[スケジュール](../schedules-and-day-passes.md)など、NetCage で加わるものが移る理由になります。

## NetGuard のルールはどうやって移しますか？ {/* #how-do-i-carry-my-netguard-rules-over */}

1. NetGuard で、Wi-Fi だけ、またはモバイルだけブロックしているアプリを書き留めてください。これは手で設定し直します。
2. [NetCage をインストール](../install-and-setup.md#how-do-i-install-netcage)し、Android の VPN の確認画面で許可してください。Android が VPN 機能を NetCage に渡し、その時点で NetGuard のフィルタリングは止まります。
3. 同じアプリを通信オフにしてください。新しく通信オフにすると両方の回線がブロックされるので、書き留めたアプリを開いて「[通信をオフにする回線](../caging-apps.md#how-do-i-change-one-apps-rule)」を変えてください。
4. NetGuard には、画面がオンの間だけアプリを通す機能があります。NetCage にこの例外はありません。最も近いのは、数分間の[一時許可](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass)です。

## NetGuard に対応するページはどれですか？ {/* #which-pages-here-map-to-netguard */}

NetCage は NetGuard の設定をインポートしないので、アプリは選び直すことになります。変わる点は、次の 3 ページで説明しています。

- [仕組み](../how-it-works.md)：行き先のないトンネル。NetGuard で知っている内容に最も近い部分です。
- [アプリの通信をオフにする](../caging-apps.md)：一覧とスイッチ。NetGuard と同じように、Wi-Fi とモバイルのルールが横にあります。
- [制限](../limitations.md)：アドレスのルールがないことで、できなくなること。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

NetGuard の列は、公式サイト、F-Droid、Google Play を 2026年12月20日に読んだものです。NetCage の列は、コードをもとにしています。

| 機能 | NetGuard | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[netguard.me](https://netguard.me/)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | はい（[netguard.me](https://netguard.me/)） | はい |
| root 化が不要 | はい（[netguard.me](https://netguard.me/)） | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)） | いいえ |
| 広告を表示 | いいえ（[netguard.me](https://netguard.me/)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | はい（[play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)） | いいえ |

## NetGuard の料金は？ {/* #what-does-netguard-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。現在確認できる掲載ページにはアプリ内購入の表示がありますが、各アイテムの価格は示されていません | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 2026年12月20日 |
| Google Play 以外での Pro 機能 | €0.10（1 回払い） | EUR 0.10 以上の 1 回の寄付で Pro 機能を 1 回解除。EUR 7 以上で、所有するすべての端末で解除 | [netguard.me](https://netguard.me/) | 2026年12月20日 |

NetCage のファイアウォールも無料です。[有料プラン](../plans-and-family.md#what-do-plus-and-family-add)は、バックアップの履歴など、オンラインの枠のためのものです。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [NetGuard の公式ページ](https://netguard.me/)
- [F-Droid の NetGuard](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [Google Play の NetGuard](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/netguard)
- [すべての比較](./index.md)
