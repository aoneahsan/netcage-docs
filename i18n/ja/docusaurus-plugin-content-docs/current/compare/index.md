---
title: "ほかのファイアウォールから移る"
description: "NetGuard、Rethink、AFWall+、AdGuard など 11 の Android アプリから NetCage に移る場合に、今のままがよい人と、ルールを手作業で移す方法を説明します。"
sidebar_label: "すべての比較"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

このページのアプリはどれも、ほかのアプリの接続先を管理するためのもので、その多くは Android に 1 つしかない VPN 機能を使います。そのため、今の環境に NetCage を足すという話になることはまれです。VPN 機能をどのアプリに任せるかを選ぶことになります。

各ページでは、今のアプリを使い続けたほうがよい人、切り替えると使えなくなるもの、ルールの作り直し方を説明します。NetCage は、ほかのファイアウォールから何もインポートしないからです。相手のアプリについての事実は、そのアプリ自身のページから、リンクと日付付きで載せています。ページに書かれていない項目は「確認したページに記載なし」としています。

## 今お使いのアプリはどれですか？ {/* #which-app-are-you-coming-from */}

| アプリ | どんなアプリか | 確認日 |
|---|---|---|
| [NetGuard](./netguard.md) | root 化が不要な Android ファイアウォール。Wi-Fi とモバイルの通信をアプリごとに許可または拒否し、アドレス別のフィルタリングは有料です。 | 2026年12月20日 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | DNS リゾルバー、アプリごとのファイアウォール、WireGuard の VPN 接続を 1 つにした、オープンソースの Android アプリです。 | 2026年12月20日 |
| [AFWall+](./afwall-plus.md) | root 化した Android スマートフォンの iptables ファイアウォールを操作するアプリ。Wi-Fi、モバイルデータ、ローミング、LAN、VPN を使えるアプリを選べます。 | 2026年12月20日 |
| [InviZible Pro](./invizible-pro.md) | Tor、DNSCrypt、I2P をまとめた Android のプライバシーアプリ。アプリごとに通信を許可またはブロックするファイアウォールも備えています。 | 2026年12月20日 |
| [TrackerControl](./trackercontrol.md) | 研究プロジェクトの Android アプリ。アプリの接続先の追跡企業を表示し、端末内の VPN でトラッカーをブロックします。 | 2026年12月20日 |
| [Blokada](./blokada.md) | Android と iOS の広告とトラッカーのブロッカー。無料のオープンソースアプリと、クラウドでのブロック、家族向けの管理、VPN を備えた定期購入版があります。 | 2026年12月20日 |
| [Karma Firewall](./karma-firewall.md) | F-Droid にある、小さなオープンソースの Android ファイアウォール。通信をブロックしたいアプリを選ぶだけで、IP やポートのルールを覚える必要はありません。 | 2026年12月20日 |
| [GlassWire Data Usage Monitor](./glasswire.md) | Android のデータ使用量モニター。グラフ、データ上限の警告、アプリをブロックする VpnService ベースのファイアウォールを備えています。 | 2026年12月20日 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | Android の広告ブロッカー。端末内の VPN でブラウザとアプリの広告とトラッカーをフィルタリングし、1 年または永久ライセンスで販売しています。 | 2026年12月20日 |
| [PCAPdroid](./pcapdroid.md) | Android のオープンソースのネットワークモニター。root 化なしでアプリの通信を記録して分析し、有料のファイアウォール機能を追加できます。 | 2026年12月20日 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | root 化が不要な、ドイツ製の Android ファイアウォール。Wi-Fi とモバイルを分けて、アプリごとに通信を許可またはブロックします。必要に応じて、ホストのルールと DNS の変更も使えます。 | 2026年12月20日 |

## どのアプリから移っても同じことは？ {/* #what-is-the-same-whichever-app-i-leave */}

1. 納得できるまで、前のアプリはインストールしたままにしてください。ただし、動かすのはどちらか一方だけです。前のアプリをもう一度接続すると NetCage は停止し、NetCage がそう表示します。
2. Android の VPN 設定で、前のアプリに常時接続 VPN が設定されている場合は、そこでオフにしてください。そのままだと、再起動の後に Android がそのアプリをまた開始します。
3. [NetCage の APK をインストール](../install-and-setup.md#how-do-i-install-netcage)し、VPN を許可して、試しに 1 つのアプリを通信オフにしてください。そのアプリを開くと、インターネットに接続できないと表示され、ブラウザではページを読み込めるはずです。
4. 残りのアプリを通信オフにしたら、[設定をエクスポート](../settings-and-data.md#how-do-i-export-a-configuration)してください。この作業を手でやり直さずに済みます。

## NetCage について、先に知っておくとよいことは？ {/* #what-should-i-know-about-netcage-first */}

ファイアウォールがすることは 1 つです。選んだアプリの接続をこのスマートフォン上で拒否し、ほかのアプリには触れません。広告ブロッカーでもコンテンツフィルターでもありません。その代わりに何ができないかは[制限](../limitations.md)に、トンネルの説明は[仕組み](../how-it-works.md)にあります。

同じ比較を [NetCage のウェブサイト](https://netcage.aoneahsan.com/compare)にも載せています。
