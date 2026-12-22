---
title: "Rethink DNS + Firewall から移る"
description: "Rethink は DNS リゾルバー、ファイアウォール、WireGuard を 1 つにしたアプリです。NetCage が代わりになるのはファイアウォールだけ。DNS とトンネルがどうなるかを説明します。"
sidebar_label: "Rethink から"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

暗号化 DNS、ブロックリスト、WireGuard も同じアプリで使いたく、設定も苦にならないなら、Rethink が向いています。選んだアプリの通信を止めたいだけで、DNS、VPN サーバー、ブロックリストには触れたくないなら、NetCage が向いています。

## NetCage は Rethink の何の代わりになりますか？ {/* #what-would-netcage-replace-in-rethink */}

3 つある役割のうちの 1 つです。Rethink は、暗号化 DNS リゾルバー、ファイアウォール、WireGuard 接続をまとめたものです。NetCage はアプリごとのファイアウォールだけで、その範囲も Rethink より狭くなります。DNS サーバーの設定、VPN サーバーへの接続、ブロックリストはありません。Rethink を DNS や WireGuard のために使っているなら、その代わりになるものはここにはありません。

両方を動かすこともできない場合があります。Android が許す VPN は一度に 1 つなので、Rethink が VPN 機能を使っている間、NetCage は使えません。

## Rethink の何が使えなくなりますか？ {/* #which-parts-of-rethink-would-you-miss */}

- **暗号化 DNS とブロックリスト。** Rethink でリゾルバーを選んでいるなら、Rethink を使い続けてください。NetCage は DNS サーバーを設定しないので、オンラインのアプリは、ネットワークから与えられるものに戻ります。
- **WireGuard。** NetCage はどのサーバーにも接続しません。WireGuard を使っている人が移ると、トンネルを失います。
- **バックグラウンドの間だけのルール。** Rethink の F-Droid のページには、どのアプリがバックグラウンドにあるかを知るために Android のユーザー補助サービスを使うと書かれています。NetCage は見分けません。通信オフのアプリは、画面に出ていてもいなくても拒否されます。

移って得をするのは、Rethink の設定を一度開いて 3 つのアプリをブロックし、その後は開いていない人です。

## NetCage に切り替わるとどうなりますか？ {/* #what-happens-when-netcage-takes-over */}

1. Rethink でブロックしているアプリを書き留め、ほかでまだ必要な WireGuard のトンネルがあれば切断してください。
2. NetCage で、Android の VPN の確認画面を許可してください。Rethink は VPN 機能を失い、ファイアウォールだけでなく 3 つの役割がすべて止まります。先によく考えたいのは、この手順です。
3. ブラウザを開き、ウェブが読み込めるかを確かめてください。ここからは、ネットワーク側の DNS を使っています。
4. [アプリを通信オフにしてください](../caging-apps.md#how-do-i-cage-one-app)。そのアプリの DNS の要求は、[ほかの通信と一緒に拒否される](../limitations.md#what-happens-to-dns)ので、設定するものはありません。

Rethink に戻したくなったら、もう一度接続してください。NetCage は別の VPN に切り替わったことを表示し、選択はそのまま残します。

## Rethink の利用者の疑問に答えるページは？ {/* #which-pages-answer-a-rethink-users-questions */}

Rethink の設定は引き継げないので、アプリは選び直すことになります。習慣が最も大きく変わる DNS から読んでください。

- [DNS はどうなりますか？](../limitations.md#what-happens-to-dns)：リゾルバーを選ぶことに慣れている人の、最初の疑問です。
- [アプリの通信をオフにする](../caging-apps.md)：アプリごとのスイッチ。NetCage にあるのはこれだけです。
- [仕組み](../how-it-works.md)：トンネルの先に何もない理由。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

Rethink の内容は F-Droid と Google Play で、NetCage の内容はコードで、2026年12月20日に確認しました。どちらのページにも root 化が必要かどうかが書かれていないため、Rethink の側に 1 行だけ空白があります。

| 機能 | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | はい（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | はい |
| root 化が不要 | 確認したページに記載なし | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)） | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)） | いいえ |

## Rethink の料金は？ {/* #what-does-rethink-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。現在確認できる掲載ページにはアプリ内購入の表示がありますが、各アイテムの価格は示されていません。公式サイトは、Android アプリを無料かつオープンソースと説明しています | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 2026年12月20日 |

Rethink のウェブサイトには、アプリとは別に、クラウド DNS の有料プランについての記載もあります。NetCage にも[独自のプラン](https://netcage.aoneahsan.com/pricing)がありますが、どのプランでもファイアウォールの働きは変わりません。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [Rethink: DNS + Firewall + VPN の公式ページ](https://rethinkdns.com/)
- [F-Droid の Rethink](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Google Play の Rethink](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/rethinkdns)
- [すべての比較](./index.md)
