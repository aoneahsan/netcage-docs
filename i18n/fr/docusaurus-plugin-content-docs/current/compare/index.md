---
title: "Venir d’un autre pare-feu Android"
description: "Vous quittez NetGuard, Rethink, AFWall+ ou un bloqueur de publicité ? Ce que NetCage remplace, ce qu’il ne remplace pas et comment refaire vos règles à la main."
sidebar_label: "Venir d’un autre pare-feu"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

Chaque appli de cette page veut décider de ce que vos autres applis peuvent joindre, et la plupart utilisent pour cela l’unique emplacement VPN d’Android. Il s’agit donc rarement d’ajouter NetCage à ce que vous avez. Vous choisissez quelle appli occupe l’emplacement.

Chaque page dit qui a intérêt à rester, ce qui cesse de fonctionner au changement et comment refaire vos règles, car NetCage n’importe rien d’un autre pare-feu. Les faits sur l’autre appli viennent de ses propres pages, avec le lien et la date. Quand elles n’en disent rien, la ligne indique « Non précisé sur les pages vérifiées ».

## De quelle appli venez-vous ? {/* #which-app-are-you-coming-from */}

| Appli | Ce que c’est | Vérifié |
|---|---|---|
| [NetGuard](./netguard.md) | Un pare-feu Android sans root qui autorise ou refuse Internet par appli, en Wi-Fi et en mobile, avec un filtrage par adresse payant. | 20 décembre 2026 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | Une appli Android open source qui réunit un résolveur DNS, un pare-feu par application et des connexions VPN WireGuard. | 20 décembre 2026 |
| [AFWall+](./afwall-plus.md) | Une interface pour le pare-feu iptables des téléphones Android rootés, qui choisit quelles applis peuvent utiliser le Wi-Fi, les données mobiles, l’itinérance, le réseau local et le VPN. | 20 décembre 2026 |
| [InviZible Pro](./invizible-pro.md) | Une appli Android de confidentialité qui réunit Tor, DNSCrypt et I2P, avec un pare-feu qui autorise ou bloque Internet par appli. | 20 décembre 2026 |
| [TrackerControl](./trackercontrol.md) | L’appli Android d’un projet de recherche, qui montre quelles sociétés de pistage vos applis contactent et bloque les traqueurs au moyen d’un VPN local. | 20 décembre 2026 |
| [Blokada](./blokada.md) | Un bloqueur de publicités et de traqueurs pour Android et iOS, avec une appli open source gratuite et des éditions par abonnement pour le blocage dans le cloud, le contrôle familial et le VPN. | 20 décembre 2026 |
| [Karma Firewall](./karma-firewall.md) | Un petit pare-feu Android open source sur F-Droid : choisissez les applis dont vous voulez bloquer le trafic, sans règles d’IP ou de port à apprendre. | 20 décembre 2026 |
| [GlassWire Data Usage Monitor](./glasswire.md) | Un moniteur de consommation de données pour Android, avec des graphiques, des alertes de limite et un pare-feu fondé sur VpnService pour bloquer des applis. | 20 décembre 2026 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | Un bloqueur de publicités pour Android qui filtre publicités et traqueurs dans les navigateurs et les applis au moyen d’un VPN local, vendu sous licence annuelle ou à vie. | 20 décembre 2026 |
| [PCAPdroid](./pcapdroid.md) | Un moniteur réseau open source pour Android qui capture et analyse le trafic des applis sans root, avec un module pare-feu payant. | 20 décembre 2026 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | Un pare-feu Android sans root, venu d’Allemagne, qui autorise ou bloque Internet par appli, séparément en Wi-Fi et en mobile, avec en option des règles d’hôte et un changeur de DNS. | 20 décembre 2026 |

## Qu’est-ce qui ne change pas, quelle que soit l’appli quittée ? {/* #what-is-the-same-whichever-app-i-leave */}

1. Gardez l’ancienne appli installée jusqu’à ce que tout vous convienne, mais n’en laissez tourner qu’une. Reconnecter l’ancienne arrête NetCage, et NetCage le dit.
2. Si le VPN permanent est réglé sur l’ancienne appli dans les paramètres VPN d’Android, désactivez-le là. Sinon, Android relance cette appli après un redémarrage.
3. [Installez l’APK NetCage](../install-and-setup.md#how-do-i-install-netcage), acceptez la demande VPN et coupez Internet à une appli pour essayer. Ouvrez-la : elle devrait dire qu’elle n’a pas Internet, tandis que votre navigateur charge toujours une page.
4. Bloquez les autres, puis [exportez la configuration](../settings-and-data.md#how-do-i-export-a-configuration) pour ne plus jamais refaire cela à la main.

## Que faut-il d’abord savoir sur NetCage ? {/* #what-should-i-know-about-netcage-first */}

Son pare-feu fait une seule chose : refuser les connexions d’une appli choisie sur ce téléphone et laisser les autres tranquilles. Ce n’est ni un bloqueur de publicité ni un filtre de contenu. [Limites](../limitations.md) dit ce que cela vous coûte, et [Comment ça marche](../how-it-works.md) explique le tunnel.

La même comparaison se trouve sur [le site de NetCage](https://netcage.aoneahsan.com/compare).
