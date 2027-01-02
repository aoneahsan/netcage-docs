---
title: "Passer d’AFWall+ à un blocage sans root"
description: "AFWall+ demande root et laisse l’emplacement VPN libre. NetCage se passe de root et prend l’emplacement. Quand chaque choix se justifie, et comment quitter iptables."
sidebar_label: "D’AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

AFWall+ est le bon outil sur un téléphone rooté : règles iptables, profils et liens avec Tasker, sans prendre l’emplacement VPN d’Android. NetCage est fait pour un téléphone qui n’est pas rooté. Son moteur pris en charge utilise l’emplacement VPN et ne demande rien de plus.

## Que perd-on en quittant iptables ? {/* #what-do-you-give-up-by-leaving-iptables */}

L’emplacement VPN libre. AFWall+ écrit des règles iptables sur un téléphone rooté et ne touche pas à cet emplacement ; le moteur pris en charge de NetCage l’occupe et n’a pas besoin de root. Avec NetCage actif, vous ne pouvez utiliser aucun autre VPN, et AFWall+ ne vous a jamais demandé ce choix.

NetCage contient bien un moteur root, mais il est facultatif, expérimental et n’a jamais tourné sur un appareil rooté. Ne fondez pas un changement là-dessus.

## Votre téléphone est-il encore rooté ? {/* #is-your-phone-still-rooted */}

Cela décide de presque tout.

- **Rooté, et vous utilisez un VPN :** restez avec AFWall+. Il travaille en dessous de l’emplacement VPN, votre VPN continue donc de tourner. Avec NetCage, il faudrait choisir l’un ou l’autre.
- **Rooté, avec des règles pour l’itinérance, le réseau local ou le trafic VPN :** restez aussi. NetCage connaît deux réseaux, le Wi-Fi et les données mobiles.
- **Plus rooté,** parce que le téléphone est neuf ou qu’une mise à jour a retiré root : AFWall+ ne peut pas y tourner. NetCage le peut, à partir d’Android 8.0.

## Comment passer d’iptables à l’emplacement VPN ? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. Désactivez le pare-feu dans AFWall+ tant que le téléphone a encore root. Avec deux jeux de règles sur une appli, difficile de savoir lequel a refusé une connexion.
2. Déconnectez votre VPN, si vous en utilisez un, et décidez si vous pouvez vous en passer. NetCage a besoin de cet emplacement.
3. Bloquez les applis, puis refaites chaque profil AFWall+ sous forme de [profil NetCage](../profiles.md#how-do-i-create-a-profile).
4. Là où une tâche Tasker changeait de profil AFWall+, utilisez un [horaire](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule). Les horaires ne suivent que le jour et l’heure. NetCage n’a pas de lien avec Tasker.

## Que deviennent vos habitudes d’AFWall+ ? {/* #where-do-your-afwall-habits-land */}

Vos règles restent dans AFWall+, car NetCage n’a pas d’import pour elles. Ces pages montrent ce que vous mettriez à la place :

- [Pourquoi un seul VPN peut-il fonctionner ?](../limitations.md#why-can-only-one-vpn-run) : l’échange que vous feriez pour vous passer de root.
- [Comment ça marche](../how-it-works.md) : ce qui remplace iptables ici.
- [Horaires et accès temporaires](../schedules-and-day-passes.md) : ce qui, dans NetCage, se rapproche le plus des profils d’AFWall+ et de ses liens avec Tasker.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Les réponses d’AFWall+ viennent de ses pages F-Droid et Google Play, relevées le 2 janvier 2027 ; celles de NetCage viennent de son code. La ligne sur root est à lire en premier.

| Fonction | AFWall+ | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Non précisé sur les pages vérifiées | Oui |
| Sans root | Non ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Oui |
| Code open source | Oui ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Non ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Non |

## Combien coûte AFWall+ ? {/* #what-does-afwall-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play, sans mention de publicités ni d’achats intégrés | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 janvier 2027 |
| AFWall+ (Donate) | 9,99 $US une seule fois | L’édition payante sur Google Play aux États-Unis. Le README sur GitHub y renvoie comme clé de déblocage ; elle ajoute l’import des préférences d’AFWall+ et les statistiques du journal | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 janvier 2027 |

Du côté de NetCage, il n’y a pas de clé de déblocage. Toutes les fonctions du pare-feu sont dans l’appli gratuite, et [Plus et Family](../plans-and-family.md) concernent le compte en ligne.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de AFWall+](https://github.com/ukanth/afwall)
- [AFWall+ sur F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [AFWall+ sur Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/afwall-plus)
- [Toutes les comparaisons](./index.md)
