---
title: "GlassWire から移る"
description: "GlassWire は、どのアプリがデータを使っているかを示します。NetCage は、指定したアプリの通信を切ります。前者で見つけ、後者でオフラインにする使い方を説明します。"
sidebar_label: "GlassWire から"
sidebar_position: 9
tags: [comparison]
last_update:
  date: 2026-12-20
---

どのアプリがデータ量を使っているかをまず知りたく、ブロックはその次なら、GlassWire が向いています。NetCage は、その疑問が片付いたところから始まります。オフラインにしたいアプリはすでに決まっていて、使用量の画面を挟まずに 1 つのスイッチで通信をオフにします。

## データのグラフはどうなりますか？ {/* #what-happens-to-your-data-graphs */}

なくなります。GlassWire の中心はグラフとデータ上限の警告で、ブロックはその次です。NetCage で任意に表示できるデータの合計は、Android 自身のユーザー ID 単位の集計で、使用量を分析する画面ではありません。

GlassWire のファイアウォールは、NetCage と同じ VpnService で作られています。そのため、同時にオンにできるのはどちらか一方だけです。

## まだ探していますか、もう見つかりましたか？ {/* #are-you-still-looking-or-have-you-found-it */}

**まだ探している場合：** GlassWire を使ってください。グラフを描き、データの上限が近づくと警告し、新しい接続が始まる前に確認することもできます。NetCage には、どれもありません。最も近いのは、一覧を「**インストールが新しい順**」に並べ替えて、新しく入ったアプリを自分で確かめることです。

**もう見つかった場合：** NetCage を使ってください。データを使い切ったアプリに必要なのは、1 つのスイッチか、モバイルデータだけのルールです。後者なら、自宅の Wi-Fi ではそのまま使えます。

## グラフから通信オフまで、どう進めますか？ {/* #how-do-i-get-from-a-graph-to-a-cage */}

1. 普段どおりの 1 週間、GlassWire を動かしておいてください。その後、モバイルデータのグラフで上位のアプリを書き留めてください。
2. NetCage に VPN 機能を渡してください。GlassWire のファイアウォールも同じ Android の機能を使うので、止まります。
3. 書き留めたアプリをそれぞれ開き、「[通信をオフにする回線](../caging-apps.md#how-do-i-change-one-apps-rule)」で Wi-Fi をオフにして、モバイルデータだけをブロックしたままにしてください。
4. 結果を見たい場合は、使用状況へのアクセスを許可してください。NetCage に、今日、7 日間、30 日間の[アプリごとの Wi-Fi とモバイルの合計](../install-and-setup.md#how-do-i-show-on-device-data-totals)が表示されます。それより細かいものはありません。

## GlassWire の利用者は何を読めばよいですか？ {/* #what-should-a-glasswire-user-read */}

GlassWire からインポートできるものはありません。通信オフにするアプリが決まったら、次のページに進んでください。

- [アプリの通信をオフにする](../caging-apps.md)：スイッチと、データの合計が表示される場所。
- [データの合計に複数のアプリが含まれることがあるのはなぜですか？](../limitations.md#why-can-data-totals-cover-several-apps)：合計からどこまでわかるか。
- [仕組み](../how-it-works.md)：通信オフのアプリのパケットを、トンネルがどう扱うか。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

2026年12月20日に、GlassWire の Google Play のページで確認しました。root 化、バックグラウンドでのブロック、ソースコードについては書かれていないため、GlassWire の側の 3 行にはそう書いています。

| 機能 | GlassWire Data Usage Monitor | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | 確認したページに記載なし | はい |
| オープンソース | 確認したページに記載なし | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)） | いいえ |

## GlassWire の料金は？ {/* #what-does-glasswire-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。広告とアプリ内購入の表示はありません。掲載ページには、会社の収入源は Windows 用ソフトウェアだと書かれています | [play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android) | 2026年12月20日 |

どちらも、アプリのブロックは無料です。NetCage の収入は [Plus と Family](../plans-and-family.md) から、GlassWire の収入は Windows の製品から得ています。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [GlassWire Data Usage Monitor の公式ページ](https://www.glasswire.com/glasswire-for-android/)
- [Google Play の GlassWire](https://play.google.com/store/apps/details?id=com.glasswire.android)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/glasswire)
- [すべての比較](./index.md)
