---
title: "PCAPdroid から移る"
description: "PCAPdroid は、アプリの通信を記録して復号します。NetCage は何も記録せず、拒否するだけです。一方で調べ、もう一方でブロックする使い方を説明します。"
sidebar_label: "PCAPdroid から"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

PCAPdroid は、パケットを見るための道具です。通信を記録し、TLS を復号し、PCAP ファイルを書き出せます。アプリのブロックは、有料の追加機能です。NetCage は、何かを調べたいわけではない人のためのものです。拒否を返すために必要なヘッダーだけを読み、通信を決して記録しません。

## PCAPdroid と比べて、NetCage は何を見ますか？ {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

ほとんど何も見ません。拒否を返す宛先を知るために必要なヘッダーの項目だけを、メモリ上で読みます。通信の記録も、ログも、書き出しもありません。アプリが何をしているかを知るために PCAPdroid を開いているなら、NetCage ではわかりません。

Android の VPN 機能は 1 つです。PCAPdroid が使っている間、NetCage は止まったままです。

## 調べている途中ですか、終わりましたか？ {/* #are-you-investigating-or-finished */}

PCAPdroid は、「このアプリは何を、どこへ送っているのか」に答えます。パケットを記録し、TLS を復号し、PCAP ファイルを書き出します。有料のファイアウォールでは、アプリ、ドメイン、IP アドレスごとにブロックできます。開発者、テスター、知りたいことがある人は、使い続けてください。

NetCage は、何にも答えません。調べ終わって十分にわかり、世話の焼ける道具をこれ以上増やさずにアプリの通信を切りたい、というときのためのものです。

## 順番に両方を使えますか？ {/* #can-i-use-both-one-after-the-other */}

はい。それが理にかなった使い方です。どちらも VPN のしくみを使うので、交代で動かします。

1. どのアプリが問題かわかるまで、PCAPdroid で記録してください。後で必要になるなら、ファイルを書き出しておいてください。
2. 記録を止めてから NetCage で遮断を開始し、[そのアプリを通信オフにしてください](../caging-apps.md#how-do-i-cage-one-app)。
3. もう一度記録したいときは、遮断が切れることを知っておいてください。PCAPdroid を開始すると VPN 機能が切り替わり、[NetCage は停止してそう表示します](../limitations.md#why-can-only-one-vpn-run)。元に戻すまで、通信オフのアプリはオンラインになります。

3 つ目の手順のために、できない実験が 1 つあります。通信オフのアプリが拒否される様子を、同じスマートフォンの PCAPdroid から見ることはできません。アプリが代わりに受け取るものは、NetCage の[トンネルの説明](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection)に書いてあります。TCP リセットか、ICMP ポート到達不能の応答です。

## PCAPdroid の利用者に大切なページは？ {/* #which-pages-matter-to-a-pcapdroid-user */}

記録の設定は引き継げません。NetCage は PCAPdroid から何もインポートしません。まず正確な答えがほしいはずです。

- [仕組み](../how-it-works.md)：トンネルがヘッダーのどの項目を読むかの正確な説明。
- [制限](../limitations.md)：システムの通信と、共有されたユーザー ID の場合。
- [アプリの通信をオフにする](../caging-apps.md)：スイッチそのもの。

## それぞれ何と書いていますか？ {/* #what-does-each-one-state */}

PCAPdroid の列は、GitHub、F-Droid、Google Play を 2026年12月20日に読んだものです。アプリのブロックが有料機能なので、最初の行は「一部」としています。

| 機能 | PCAPdroid | NetCage |
|---|---|---|
| 選んだ 1 つのアプリの通信をブロック | 一部（[github.com](https://github.com/emanuele-f/PCAPdroid)） | はい |
| アプリがバックグラウンドにある間もブロックを継続 | 確認したページに記載なし | はい |
| root 化が不要 | はい（[github.com](https://github.com/emanuele-f/PCAPdroid)） | はい |
| オープンソース | はい（[f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)） | いいえ |
| 広告を表示 | いいえ（[play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)） | 一部。開発者自身のアプリの宣伝だけで、広告ネットワークはありません |
| アプリ内購入 | はい（[play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)） | いいえ |

## PCAPdroid の料金は？ {/* #what-does-pcapdroid-cost */}

| プラン | 料金 | 記載内容 | 出典 | 確認日 |
|---|---|---|---|---|
| アプリ | 無料 | Google Play で無料インストール。現在確認できる掲載ページにはアプリ内購入の表示がありますが、各アイテムの価格は示されていません。ファイアウォールは有料機能とされています | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 2026年12月20日 |

NetCage では逆になります。ブロックが無料の部分で、[有料の部分](../plans-and-family.md)はオンラインの保存枠です。

## どこで確かめられますか？ {/* #where-can-i-check-this */}

- [PCAPdroid の公式ページ](https://github.com/emanuele-f/PCAPdroid)
- [F-Droid の PCAPdroid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [Google Play の PCAPdroid](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [NetCage のウェブサイトの比較](https://netcage.aoneahsan.com/compare/pcapdroid)
- [すべての比較](./index.md)
