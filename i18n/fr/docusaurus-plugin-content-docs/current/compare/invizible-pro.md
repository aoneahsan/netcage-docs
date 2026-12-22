---
title: "Venir d’InviZible Pro"
description: "InviZible Pro fait passer le trafic par Tor, DNSCrypt et I2P. NetCage ne route rien. À lire avant de changer : votre trafic Tor passera en direct."
sidebar_label: "D’InviZible Pro"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

Si vous voulez Tor, le DNS chiffré et le routage I2P, avec un pare-feu parmi le reste, InviZible Pro est fait pour cela. NetCage sert à n’envoyer votre trafic nulle part : les connexions bloquées se terminent sur ce téléphone, et tout le reste suit son chemin normal.

## NetCage fait-il une partie du routage d’InviZible Pro ? {/* #does-netcage-do-any-of-invizible-pros-routing */}

Aucune. InviZible Pro envoie le trafic par Tor, DNSCrypt et I2P ; NetCage n’envoie rien nulle part. La connexion d’une appli bloquée se termine sur le téléphone, et toutes les autres applis sortent comme d’habitude : NetCage ne vous donne donc ni anonymat ni DNS chiffré.

Et si InviZible Pro utilise l’emplacement VPN d’Android, NetCage ne peut pas le prendre aussi ; Android n’autorise qu’un VPN à la fois.

## Qui a besoin d’InviZible Pro et non de NetCage ? {/* #who-needs-invizible-pro-and-not-netcage */}

Toute personne qui s’en sert pour cacher d’où elle se connecte. NetCage ne peut remplacer ni Tor, ni DNSCrypt, ni I2P, et rien dans cette documentation ne doit être lu comme la description d’un réseau de protection de la vie privée.

NetCage répond au souhait inverse : une appli qui ne devrait pas se connecter du tout. Un jeu qui n’a besoin de tourner que hors ligne, ou un clavier qui n’a aucune raison d’aller sur Internet, n’a pas besoin d’une route par Tor. Il n’a besoin d’aucune route.

## Qu’est-ce qui change au moment du passage ? {/* #what-changes-the-moment-i-switch */}

Lisez ceci avant de toucher quoi que ce soit. Si InviZible Pro tourne comme VPN d’Android sur votre téléphone, laisser NetCage prendre cet emplacement y met fin. Toutes les applis que vous ne bloquez pas se connectent alors directement, par votre connexion ordinaire, y compris celles qui passaient par Tor une minute plus tôt.

1. Fermez les applis que vous n’utilisez que par Tor.
2. Donnez l’emplacement VPN à NetCage et bloquez tout ce qui doit rester hors ligne.
3. Bloquez aussi les applis réservées à Tor, jusqu’à ce que vous ayez décidé quoi en faire. Une appli bloquée est plus sûre qu’une connexion directe.

InviZible Pro peut aussi fonctionner avec root au lieu de l’emplacement VPN. Nous n’avons pas essayé NetCage à côté de lui dans ce mode : nous ne pouvons donc pas vous dire qu’ils s’entendent.

## Que lire ici quand on vient d’InviZible Pro ? {/* #what-should-an-invizible-pro-user-read-here */}

Rien ne se transfère d’InviZible Pro : vous choisiriez donc vos applis de nouveau. Lisez ces pages en gardant la question du routage en tête :

- [Comment ça marche](../how-it-works.md) : pourquoi aucun trafic ne sort par NetCage.
- [Bloquer des applis](../caging-apps.md) : l’interrupteur, et comment trouver vite une appli.
- [Limites](../limitations.md) : ce que NetCage ne fera pas pour le trafic de vos autres applis.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Relevé le 20 décembre 2026 : F-Droid et Google Play pour InviZible Pro, le code de l’appli pour NetCage. Le tableau ne couvre que le pare-feu ; le routage n’a pas de ligne, car NetCage n’en fait pas.

| Fonction | InviZible Pro | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Non précisé sur les pages vérifiées | Oui |
| Sans root | Oui ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Oui |
| Code open source | Oui ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Oui ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Non |

## Combien coûte InviZible Pro ? {/* #what-does-invizible-pro-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play ; la fiche accessible actuelle indique des achats intégrés mais n’en affiche pas les prix | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 20 décembre 2026 |

NetCage ne vend ni routage ni pare-feu premium ; [ce qu’ajoutent ses forfaits](../plans-and-family.md#what-do-plus-and-family-add), c’est de la place pour les sauvegardes, les icônes et les packs partagés.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de InviZible Pro](https://invizible.net/en/)
- [InviZible Pro sur F-Droid](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [InviZible Pro sur Google Play](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/invizible-pro)
- [Toutes les comparaisons](./index.md)
