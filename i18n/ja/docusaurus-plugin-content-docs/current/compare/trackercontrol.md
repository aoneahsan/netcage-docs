---
title: "TrackerControl から移る"
description: "TrackerControl は、オンラインのままのアプリの中でトラッカーをブロックします。NetCage はアプリ全体をオフラインにします。スマートフォン単位の選択になる理由を説明します。"
sidebar_label: "TrackerControl から"
sidebar_position: 6
tags: [comparison]
last_update:
  date: 2026-12-20
---

TrackerControl は、アプリがどの企業と通信しているかを見て、アプリをオンラインにしたままトラッカーをブロックするためのものです。NetCage は、代わりにアプリ全体をオフラインにするためのものです。オンラインのままのアプリの中はフィルタリングしません。

## 何が見えなくなりますか？ {/* #what-would-you-stop-seeing */}

TrackerControl が見せてくれるもののすべてです。TrackerControl は、アプリの通信の中を見て、接続先の企業の名前を示します。NetCage は、ホスト名を解決せず、アプリがどこに接続しようとしたかも記録しません。アプリは、通信オフでオフラインになるか、そのままかのどちらかです。

TrackerControl も端末内の VPN として動くので、2 つは Android に 1 つしかない VPN 機能を取り合うことになります。

## そのアプリを、これからもオンラインで使いますか？ {/* #do-you-still-want-to-use-the-app-online */}

TrackerControl の一覧にあるアプリの 1 つ 1 つについて、考えてみてください。

- **使うけれど、トラッカーは困る。** TrackerControl はそのためのもので、通信オフにするとアプリが使えなくなります。インターネットのない買い物アプリには、何も表示されません。
- **使わない。もともとインターネットは不要だった。** 通信オフにしてください。見直す企業の一覧も、最新に保つものもありません。

2 つの方法を混ぜて使うことはできません。どちらのアプリにも 1 つしかない VPN 機能が必要なので、選んだほうがスマートフォン全体を受け持ちます。一覧の多くが「使う」なら、今のままにしてください。

## 把握していたことを失わずに移るには？ {/* #how-do-i-change-over-without-losing-track */}

1. 最後にもう一度 TrackerControl を見て、接続先が気になったアプリを書き留めてください。NetCage がその一覧を見せることは決してありません。
2. NetCage をインストールし、VPN 機能を使わせてください。スマートフォンのすべてのアプリで、トラッカーのブロックが終わります。
3. 書き留めたアプリを通信オフにしてください。旅行アプリのように、ときどきオンラインで使いたいものは、[一時許可](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass)を使えば、自動で通信オフに戻ります。
4. 古い内容は表示され続けると考えてください。通信オフのアプリも、[以前にダウンロードしたもの](../limitations.md#why-does-cached-content-remain)を表示することがあります。

## 違いを説明しているページは？ {/* #which-pages-explain-the-difference */}

移すトラッカーの一覧はありません。NetCage は TrackerControl から何もインポートしないので、アプリ単位で選び直すことになります。次の順番でお読みください。

- [仕組み](../how-it-works.md)：トンネルが読むもの。これまでに慣れているよりも、ずっと少ないはずです。
- [アプリの通信をオフにする](../caging-apps.md)：アプリを選び、その通り道を閉じる方法。
- [制限](../limitations.md)：通信オフのアプリが、以前に取得した内容を表示できる理由。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

TrackerControl の側は、公式サイト、F-Droid、Google Play を 2026年12月20日に読んだものです。どのページにもトラッカーのブロックの説明はありますが、アプリ全体を切るスイッチの記載はなく、2 つの行にそう書いているのはそのためです。

| 機能 | TrackerControl | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | 確認したページに記載なし | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | はい（[trackercontrol.org](https://trackercontrol.org/)） | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)） | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)） | いいえ |

## TrackerControl の料金は？ {/* #what-does-trackercontrol-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | F-Droid には、今後もずっと無料でオープンソースであると書かれています。Google Play 版は TrackerControl Slim で、無料インストール、広告とアプリ内購入の表示はありません | [f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/) | 2026年12月20日 |

NetCage のファイアウォールも無料です。ただしオープンソースではなく、開発者自身のアプリの宣伝を表示します。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [TrackerControl の公式ページ](https://trackercontrol.org/)
- [F-Droid の TrackerControl](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)
- [Google Play の TrackerControl](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/trackercontrol)
- [すべての比較](./index.md)
