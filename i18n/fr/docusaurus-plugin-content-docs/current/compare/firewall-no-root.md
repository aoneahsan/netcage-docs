---
title: "Venir de Firewall No Root"
description: "Firewall No Root et NetCage coupent des applis par réseau, sans root. L’un ajoute règles d’hôtes et DNS, l’autre horaires et packs partagés. Comment choisir."
sidebar_label: "De Firewall No Root"
sidebar_position: 12
tags: [comparison]
last_update:
  date: 2027-01-02
---

Firewall No Root est le bon choix si vous voulez des règles par hôte et par domaine, des listes de filtres et un changement de DNS à côté de l’interrupteur par appli, et il est sur Google Play dès maintenant. NetCage, c’est l’interrupteur et presque rien d’autre à gérer : pas de listes à mettre à jour. Quand une personne de votre entourage veut votre configuration, vous partagez un Cage Pack.

## Qu’est-ce qui diffère au-delà de l’interrupteur ? {/* #whats-different-beyond-the-switch */}

Les ajouts vont dans des directions différentes. Les deux vous donnent un interrupteur par appli en Wi-Fi et en mobile, sans root. Firewall No Root ajoute des règles par hôte et par domaine et des listes de filtres, que NetCage n’a pas, ainsi qu’un changement de DNS. NetCage ajoute des profils, des horaires avec accès temporaires et des Cage Packs.

Si Firewall No Root occupe l’emplacement VPN d’Android, NetCage ne peut pas l’occuper aussi ; il n’y en a qu’un.

## L’interrupteur est le même. Que voulez-vous d’autre ? {/* #the-switch-is-the-same-what-else-do-you-want */}

Ces deux applis sont les plus proches de cette section : ce sont donc les ajouts qui décident.

| Si vous voulez | Prenez |
|---|---|
| Des règles pour un hôte ou un domaine, des listes de filtres, un changement de DNS | Firewall No Root |
| Installer et mettre à jour depuis Google Play | Firewall No Root |
| Des blocages qui commencent et finissent selon le jour et l’heure | NetCage |
| Laisser sortir une appli dix minutes et la voir rebloquée toute seule | NetCage |
| Envoyer votre liste d’applis à quelqu’un sous forme de lien | NetCage |

## Comment mes règles se transposent-elles ? {/* #how-do-my-rules-map-across */}

Mieux qu’avec toute autre appli d’ici, tant que ce sont des règles par appli.

1. Bloquée en Wi-Fi et en mobile : touchez l’interrupteur dans NetCage, et c’est fait.
2. Bloquée sur l’un des deux : coupez Internet à l’appli, puis réglez [Bloquer sur](../caging-apps.md#how-do-i-change-one-apps-rule) de la même façon.
3. Règles par hôte et par domaine : il n’y a pas d’endroit où les mettre. Bloquez l’appli entière, ou restez où vous êtes.
4. Serveur DNS changé : NetCage n’en définit aucun. Vérifiez donc ce qu’utilise votre téléphone après le changement. Depuis la version 1.14.0, [Moins de publicités](../fewer-ads-and-no-new-apps.md) peut faire interroger AdGuard DNS par Android.

Les mises à jour changent aussi. Google Play ne les fait plus pour vous. NetCage [vous annonce une nouvelle version](../app-updates.md), et vous installez l’APK par-dessus l’ancien.

## Que lire d’abord ? {/* #what-should-you-read-first */}

Vos règles d’hôtes n’ont nulle part où aller ; NetCage n’importe rien de Firewall No Root. Ces pages montrent ce qu’il propose à la place :

- [Bloquer des applis](../caging-apps.md) : l’interrupteur, et des règles pour le Wi-Fi et le mobile.
- [Horaires et accès temporaires](../schedules-and-day-passes.md) : ce que fait NetCage au lieu de règles par hôte.
- [Cage Packs](../cage-packs.md) : transmettre votre configuration à quelqu’un d’autre.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Le côté de Firewall No Root a été relevé sur sa page Google Play, la seule que nous ayons trouvée, le 2 janvier 2027.

| Fonction | Firewall No Root: App Firewall | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Non précisé sur les pages vérifiées | Oui |
| Sans root | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | Oui |
| Code open source | Non précisé sur les pages vérifiées | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)) | Non |

## Combien coûte Firewall No Root ? {/* #what-does-firewall-no-root-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play ; la fiche accessible actuelle indique des achats intégrés mais n’en affiche pas les prix | [play.google.com](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall) | 2 janvier 2027 |

NetCage ne vend aucun déblocage dans l’appli. [Ses forfaits](../plans-and-family.md) s’achètent sur le site.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de Firewall No Root: App Firewall](https://play.google.com/store/apps/details?id=com.cbinnovations.firewall)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/firewall-no-root)
- [Toutes les comparaisons](./index.md)
