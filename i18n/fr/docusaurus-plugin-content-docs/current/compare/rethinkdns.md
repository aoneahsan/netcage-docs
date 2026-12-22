---
title: "Venir de Rethink DNS + Firewall"
description: "Rethink réunit résolveur DNS, pare-feu et client WireGuard. NetCage ne remplace que le pare-feu. Ce que deviennent votre DNS et vos tunnels si vous changez."
sidebar_label: "De Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

Rethink vous convient si vous voulez le DNS chiffré, des listes de blocage et WireGuard dans la même appli, et que les configurer ne vous dérange pas. NetCage vous convient si vous voulez seulement couper Internet à des applis choisies, sans toucher au DNS, aux serveurs VPN ni aux listes de blocage.

## Que remplacerait NetCage dans Rethink ? {/* #what-would-netcage-replace-in-rethink */}

Une de ses trois parties. Rethink associe un résolveur DNS chiffré, un pare-feu et des connexions WireGuard ; NetCage n’est qu’un pare-feu par application, et plus limité que celui de Rethink. Il ne définit aucun serveur DNS, ne se connecte à aucun serveur VPN et n’a pas de listes de blocage. Si vous utilisez Rethink pour le DNS ou WireGuard, rien ici ne prend la relève.

Utiliser les deux peut ne pas marcher non plus. Android n’autorise qu’un VPN à la fois : tant que Rethink occupe l’emplacement, NetCage ne peut pas l’avoir.

## Quelles parties de Rethink vous manqueraient ? {/* #which-parts-of-rethink-would-you-miss */}

- **Le DNS chiffré et les listes de blocage.** Si vous avez choisi un résolveur dans Rethink, gardez Rethink. NetCage ne définit aucun serveur DNS : vos applis en ligne reviennent donc à ce que donne votre réseau.
- **WireGuard.** NetCage ne se connecte à aucun serveur. Qui utilise WireGuard perd le tunnel en changeant.
- **Une règle pour l’arrière-plan seulement.** La page F-Droid de Rethink dit qu’il utilise le service d’accessibilité d’Android pour savoir quelles applis sont en arrière-plan. NetCage ne regarde pas : une appli bloquée est refusée, qu’elle soit à l’écran ou non.

La personne qui y gagne est celle qui a ouvert une fois les réglages de Rethink, a bloqué trois applis et n’y est jamais revenue.

## Que se passe-t-il quand NetCage prend la place ? {/* #what-happens-when-netcage-takes-over */}

1. Notez les applis que Rethink bloque, puis déconnectez tout tunnel WireGuard dont vous avez encore besoin ailleurs.
2. Acceptez la demande VPN d’Android dans NetCage. Rethink perd l’emplacement et, avec lui, ses trois fonctions s’arrêtent, pas seulement le pare-feu. C’est l’étape à laquelle réfléchir d’abord.
3. Ouvrez un navigateur et vérifiez que les pages se chargent toujours. Vous utilisez maintenant le DNS de votre réseau.
4. [Bloquez vos applis](../caging-apps.md#how-do-i-cage-one-app). Leurs requêtes DNS sont [refusées avec tout le reste](../limitations.md#what-happens-to-dns) : il n’y a donc rien à régler.

Si vous voulez retrouver Rethink, reconnectez-le. NetCage signale qu’un autre VPN a pris la place et garde votre sélection.

## Quelles pages répondent aux questions d’une personne qui utilise Rethink ? {/* #which-pages-answer-a-rethink-users-questions */}

Les réglages de Rethink ne se transfèrent pas : vous choisiriez donc vos applis de nouveau. Commencez par le DNS, car c’est l’habitude qui change le plus :

- [Que devient le DNS ?](../limitations.md#what-happens-to-dns) : la première question quand on a l’habitude de choisir un résolveur.
- [Bloquer des applis](../caging-apps.md) : l’interrupteur par appli, et c’est tout ce que NetCage propose.
- [Comment ça marche](../how-it-works.md) : pourquoi le tunnel n’a rien à l’autre bout.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Les réponses de Rethink ont été relevées sur F-Droid et Google Play le 20 décembre 2026, et celles de NetCage dans son code. Une ligne reste sans réponse du côté de Rethink, car aucune des deux pages ne dit s’il a besoin de root.

| Fonction | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Oui ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Oui |
| Sans root | Non précisé sur les pages vérifiées | Oui |
| Code open source | Oui ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Non |

## Combien coûte Rethink ? {/* #what-does-rethink-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play ; la fiche accessible actuelle indique des achats intégrés mais n’en affiche pas les prix. Le site officiel présente l’appli Android comme gratuite et open source | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 décembre 2026 |

Le site de Rethink mentionne aussi une offre payante pour son DNS en ligne, distincte de l’appli. NetCage a [ses propres forfaits](https://netcage.aoneahsan.com/pricing), et aucun ne change ce que fait le pare-feu.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de Rethink: DNS + Firewall + VPN](https://rethinkdns.com/)
- [Rethink sur F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Rethink sur Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/rethinkdns)
- [Toutes les comparaisons](./index.md)
