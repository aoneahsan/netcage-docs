---
title: "Venir de NetGuard"
description: "NetGuard filtre par adresse et tient un journal du trafic ; NetCage coupe seulement une appli entière. Qui devrait rester, et comment refaire vos règles à la main."
sidebar_label: "De NetGuard"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

NetGuard est celui à garder si vous voulez un pare-feu open source disponible dès maintenant sur Google Play ou F-Droid, avec un filtrage facultatif par adresse et des journaux de trafic. NetCage est plus limité : un interrupteur par appli et rien à régler. Une appli bloquée est refusée sur ce téléphone, au premier plan comme en arrière-plan, et le reste du téléphone reste en ligne.

## Où NetGuard va-t-il plus loin ? {/* #where-does-netguard-go-further */}

À l’intérieur d’une appli. Les deux décident de l’accès à Internet appli par appli et sans root, mais les fonctions payantes de NetGuard ajoutent le filtrage par adresse, et il peut tenir des journaux de trafic. NetCage n’a ni règles par adresse ni journal du trafic : une appli bloquée est refusée en entier, et une appli non bloquée n’est pas touchée.

Android ne donne son emplacement VPN qu’à une appli à la fois. Si NetGuard l’occupe sur votre téléphone, NetCage ne peut pas tourner à côté.

## Qui devrait rester avec NetGuard ? {/* #who-should-stay-with-netguard */}

- **Vous laissez une appli joindre certaines adresses et pas d’autres.** Cette règle n’a pas d’équivalent ici. Dans NetCage, l’appli est en ligne ou elle est bloquée.
- **Vous lisez le journal du trafic.** Le [journal des événements](../settings-and-data.md#how-do-i-read-the-event-log) de NetCage note ce qu’a fait le blocage, comme un horaire qui commence, et jamais ce qu’une appli a essayé de joindre.
- **Vous voulez lire le code, ou mettre à jour depuis une boutique.** NetGuard est sur F-Droid et Google Play. Le code de NetCage est fermé, et l’appli est un APK proposé sur son propre site.

Changez si votre configuration NetGuard est une liste d’applis bloquées et rien d’autre. Ce que NetCage ajoute alors, comme les [profils](../profiles.md) et les [horaires](../schedules-and-day-passes.md), est la raison de s’en donner la peine.

## Comment reprendre mes règles de NetGuard ? {/* #how-do-i-carry-my-netguard-rules-over */}

1. Dans NetGuard, notez les applis bloquées en Wi-Fi seulement et celles bloquées en mobile seulement. Vous les réglerez de nouveau à la main.
2. [Installez NetCage](../install-and-setup.md#how-do-i-install-netcage) et acceptez la demande VPN d’Android. Android donne l’emplacement à NetCage, et NetGuard cesse de filtrer à cet instant.
3. Coupez Internet aux mêmes applis. Un nouveau blocage ferme les deux réseaux : ouvrez donc celles que vous avez notées et changez [Bloquer sur](../caging-apps.md#how-do-i-change-one-apps-rule).
4. NetGuard peut laisser passer une appli tant que l’écran est allumé. NetCage n’a pas cette exception. Un [accès temporaire](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) de quelques minutes est ce qui s’en approche le plus.

## Quelles pages d’ici correspondent à NetGuard ? {/* #which-pages-here-map-to-netguard */}

NetCage n’importe aucun réglage de NetGuard : vous choisissez donc vos applis de nouveau. Ces trois pages couvrent ce qui change :

- [Comment ça marche](../how-it-works.md) : le tunnel sans issue, la partie la plus proche de ce que vous connaissez de NetGuard.
- [Bloquer des applis](../caging-apps.md) : la liste et l’interrupteur, avec à côté des règles Wi-Fi et mobile comme dans NetGuard.
- [Limites](../limitations.md) : ce que vous perdez sans règles par adresse.

## Que déclare chacune ? {/* #what-does-each-one-state */}

La colonne de NetGuard a été relevée sur son propre site, F-Droid et Google Play le 20 décembre 2026. Celle de NetCage vient de son code.

| Fonction | NetGuard | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([netguard.me](https://netguard.me/)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Oui ([netguard.me](https://netguard.me/)) | Oui |
| Sans root | Oui ([netguard.me](https://netguard.me/)) | Oui |
| Code open source | Oui ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | Non |
| Affiche des publicités | Non ([netguard.me](https://netguard.me/)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Oui ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | Non |

## Combien coûte NetGuard ? {/* #what-does-netguard-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play ; la fiche accessible actuelle indique des achats intégrés mais n’en affiche pas les prix | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 décembre 2026 |
| Fonctions pro hors de Google Play | 0.10 € une seule fois | Un don unique de 0,10 EUR ou plus débloque les fonctions pro une fois ; 7 EUR ou plus les débloquent sur tous vos appareils | [netguard.me](https://netguard.me/) | 20 décembre 2026 |

Le pare-feu de NetCage est gratuit aussi. Ses [forfaits payants](../plans-and-family.md#what-do-plus-and-family-add) concernent l’historique des sauvegardes et le reste de la place en ligne.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de NetGuard](https://netguard.me/)
- [NetGuard sur F-Droid](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [NetGuard sur Google Play](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/netguard)
- [Toutes les comparaisons](./index.md)
