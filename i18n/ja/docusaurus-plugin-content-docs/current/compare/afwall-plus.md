---
title: "AFWall+ から、root 化の要らない遮断へ"
description: "AFWall+ には root 化が必要で、VPN 機能は空いたままです。NetCage に root 化は不要ですが、VPN 機能を使います。それぞれが合う場合と、iptables からの移り方を説明します。"
sidebar_label: "AFWall+ から"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

root 化したスマートフォンには、AFWall+ が向いています。Android の VPN 機能を使わずに、iptables のルール、プロファイル、Tasker との連携を使えます。NetCage は、root 化していないスマートフォンのためのものです。サポート対象のエンジンは VPN 機能を使い、それ以上のものは求めません。

## iptables をやめると何を失いますか？ {/* #what-do-you-give-up-by-leaving-iptables */}

空いたままの VPN 機能です。AFWall+ は、root 化したスマートフォンに iptables のルールを書き込み、VPN 機能には触れません。NetCage のサポート対象のエンジンは VPN 機能を使い、root 化は不要です。NetCage の動作中は、ほかの VPN を動かせません。AFWall+ では、その選択を迫られることはありませんでした。

NetCage にも root エンジンはありますが、自分で選んだときだけ使う試験運用版で、root 化した実機で動かしたことは一度もありません。これを前提に移る計画を立てないでください。

## スマートフォンは今も root 化していますか？ {/* #is-your-phone-still-rooted */}

ほとんどはこれで決まります。

- **root 化していて、VPN を使っている：** AFWall+ を使い続けてください。VPN 機能より下の層で働くので、VPN はそのまま動きます。NetCage では、どちらか一方を選ぶことになります。
- **root 化していて、ローミング、LAN、VPN の通信のルールがある：** これも使い続けてください。NetCage が扱う回線は、Wi-Fi とモバイルデータの 2 つです。
- **もう root 化していない**（新しいスマートフォンにした、または更新で root が使えなくなった）：AFWall+ は動きません。NetCage は、Android 8.0 以降なら動きます。

## iptables から VPN 機能へは、どう移りますか？ {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. スマートフォンがまだ root 化されているうちに、AFWall+ の中でファイアウォールをオフにしてください。1 つのアプリに 2 組のルールがあると、どちらが接続を拒否したのかわかりにくくなります。
2. VPN を使っている場合は切断し、なくても困らないかを決めてください。NetCage にはその VPN 機能が必要です。
3. アプリを通信オフにし、AFWall+ のプロファイルを 1 つずつ [NetCage のプロファイル](../profiles.md#how-do-i-create-a-profile)として作り直してください。
4. Tasker のタスクで AFWall+ のプロファイルを切り替えていた場合は、[スケジュール](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule)を使ってください。スケジュールの条件は曜日と時刻だけです。NetCage に Tasker との連携はありません。

## AFWall+ での習慣は、どこに当てはまりますか？ {/* #where-do-your-afwall-habits-land */}

NetCage に AFWall+ のルールのインポート機能はないので、ルールは AFWall+ に残ります。代わりに何を設定するかは、次のページでわかります。

- [VPN を 1 つしか動かせないのはなぜですか？](../limitations.md#why-can-only-one-vpn-run)：root 化が要らないことと引き換えになるもの。
- [仕組み](../how-it-works.md)：ここで iptables の代わりになるもの。
- [スケジュールと一時許可](../schedules-and-day-passes.md)：AFWall+ のプロファイルと Tasker との連携に、NetCage で最も近いもの。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

AFWall+ の内容は、F-Droid と Google Play のページを 2027年1月2日に読んだものです。NetCage の内容は、コードをもとにしています。最初に読むべきなのは、root 化の行です。

| 機能 | AFWall+ | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | いいえ（[f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)） | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)） | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)） | いいえ |

## AFWall+ の料金は？ {/* #what-does-afwall-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。広告とアプリ内購入の表示はありません | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2027年1月2日 |
| AFWall+ (Donate) | US$9.99（1 回払い） | 米国の Google Play にある有料版。GitHub の README では解除キーとしてリンクされています。AFWall+ の設定の読み込みとログの統計が加わります | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2027年1月2日 |

NetCage に解除キーはありません。ファイアウォールの機能はすべて無料のアプリに入っていて、[Plus と Family](../plans-and-family.md) はオンラインのアカウントのためのものです。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [AFWall+ の公式ページ](https://github.com/ukanth/afwall)
- [F-Droid の AFWall+](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [Google Play の AFWall+](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/afwall-plus)
- [すべての比較](./index.md)
