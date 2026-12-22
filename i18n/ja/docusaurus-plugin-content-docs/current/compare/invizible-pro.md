---
title: "InviZible Pro から移る"
description: "InviZible Pro は、通信を Tor、DNSCrypt、I2P に通します。NetCage はどこにも通しません。切り替えると Tor を通っていた通信が直接つながるので、先にお読みください。"
sidebar_label: "InviZible Pro から"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

Tor、暗号化 DNS、I2P の経路を使いたく、ファイアウォールはその一部でよいなら、InviZible Pro はそのために作られています。NetCage は、通信をどこにも経由させないためのものです。通信オフのアプリの接続はこのスマートフォンで終わり、ほかはすべて通常の経路を通ります。

## InviZible Pro の経路の機能は NetCage にもありますか？ {/* #does-netcage-do-any-of-invizible-pros-routing */}

1 つもありません。InviZible Pro は、通信を Tor、DNSCrypt、I2P に通します。NetCage は、何もどこにも経由させません。通信オフのアプリの接続はスマートフォンで終わり、ほかのアプリはいつもどおり外に出ます。そのため、NetCage で匿名になることはなく、DNS も暗号化されません。

また、InviZible Pro が Android の VPN 機能を使っている間、NetCage は使えません。Android が許す VPN は一度に 1 つです。

## NetCage ではなく InviZible Pro が必要なのは？ {/* #who-needs-invizible-pro-and-not-netcage */}

どこから接続しているかを隠すために使っている人です。NetCage は Tor、DNSCrypt、I2P の代わりにはなりません。このドキュメントのどの部分も、プライバシーネットワークの説明として読まないでください。

NetCage が向いているのは、その逆の希望です。アプリにそもそも接続させたくない場合です。オフラインで動けば十分なゲームや、インターネットにつながる理由のないキーボードに、Tor を通る経路は要りません。経路そのものが要らないのです。

## 切り替えた瞬間に何が変わりますか？ {/* #what-changes-the-moment-i-switch */}

何かをタップする前にお読みください。スマートフォンで InviZible Pro が Android の VPN として動いている場合、VPN 機能を NetCage に渡すと、それが終わります。通信オンのままのアプリは、1 分前まで Tor を通っていたものも含めて、すべて普段の接続で直接つながります。

1. Tor を通してしか使わないアプリを閉じてください。
2. NetCage に VPN 機能を許可し、オフラインのままにしたいものを通信オフにしてください。
3. Tor 専用のアプリも、どうするか決めるまで通信オフにしてください。直接つながるより、通信オフのほうが安全です。

InviZible Pro は、VPN 機能の代わりに root を使って動くこともできます。その方式で NetCage と並べて試したことはないため、両立するとは言えません。

## InviZible Pro の利用者は何を読めばよいですか？ {/* #what-should-an-invizible-pro-user-read-here */}

InviZible Pro から引き継げるものはないので、アプリは選び直すことになります。経路の違いを頭に置いてお読みください。

- [仕組み](../how-it-works.md)：NetCage を通って外に出る通信がない理由。
- [アプリの通信をオフにする](../caging-apps.md)：スイッチと、アプリをすばやく見つける方法。
- [制限](../limitations.md)：ほかのアプリの通信に対して、NetCage がしないこと。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

2026年12月20日に、InviZible Pro は F-Droid と Google Play で、NetCage はアプリ自身のコードで確認しました。表の対象はファイアウォールだけです。NetCage に経路の機能はないため、その行はありません。

| 機能 | InviZible Pro | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | はい（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | はい（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)） | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | はい（[play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)） | いいえ |

## InviZible Pro の料金は？ {/* #what-does-invizible-pro-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。現在確認できる掲載ページにはアプリ内購入の表示がありますが、各アイテムの価格は示されていません | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 2026年12月20日 |

NetCage は、経路の機能も有料版のファイアウォールも販売していません。[プランで増えるもの](../plans-and-family.md#what-do-plus-and-family-add)は、バックアップ、アイコン、共有パックの枠です。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [InviZible Pro の公式ページ](https://invizible.net/en/)
- [F-Droid の InviZible Pro](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [Google Play の InviZible Pro](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/invizible-pro)
- [すべての比較](./index.md)
