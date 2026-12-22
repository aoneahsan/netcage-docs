---
title: "Venir de GlassWire"
description: "GlassWire montre quelle appli utilise vos données. NetCage coupe celle que vous désignez. Trouvez l’appli à bloquer avec l’un, mettez-la hors ligne avec l’autre."
sidebar_label: "De GlassWire"
sidebar_position: 9
tags: [comparison]
last_update:
  date: 2026-12-20
---

GlassWire convient à la question de savoir quelle appli dévore votre forfait de données, le blocage venant ensuite. NetCage commence après cette question : vous savez déjà quelle appli doit être hors ligne, et vous la bloquez d’un interrupteur, sans tableau de consommation sur le chemin.

## Que deviennent vos graphiques de données ? {/* #what-happens-to-your-data-graphs */}

Ils disparaissent. GlassWire met en avant des graphiques et des alertes de limite, et le blocage vient après. Les totaux de données facultatifs de NetCage viennent de la comptabilité d’Android, par identifiant d’utilisateur, et ne forment pas un tableau de consommation.

Le pare-feu de GlassWire repose sur le même VpnService que NetCage : un seul des deux peut donc être actif à la fois.

## Vous cherchez encore, ou vous avez trouvé ? {/* #are-you-still-looking-or-have-you-found-it */}

**Vous cherchez encore :** utilisez GlassWire. Il trace des graphiques, vous avertit à l’approche d’une limite et peut demander votre avis sur une nouvelle connexion avant qu’elle ne commence. NetCage ne fait rien de tout cela. Ce qui s’en approche le plus est de trier la liste par **Installées récemment**, pour examiner vous-même les nouvelles venues.

**Vous avez trouvé :** utilisez NetCage. L’appli qui a mangé votre forfait reçoit un interrupteur, ou une règle pour les données mobiles seulement, pour qu’elle marche encore chez vous en Wi-Fi.

## Comment passer d’un graphique à un blocage ? {/* #how-do-i-get-from-a-graph-to-a-cage */}

1. Laissez GlassWire tourner pendant une semaine ordinaire. Notez ensuite les applis en tête de son graphique de données mobiles.
2. Donnez l’emplacement VPN à NetCage. Le pare-feu de GlassWire utilise la même fonction d’Android : il s’arrête donc.
3. Ouvrez chaque appli notée et désactivez le Wi-Fi sous [Bloquer sur](../caging-apps.md#how-do-i-change-one-apps-rule), en laissant les données mobiles bloquées.
4. Si vous voulez voir le résultat, accordez l’accès aux données d’utilisation. NetCage affiche alors [les totaux Wi-Fi et mobile de chaque appli](../install-and-setup.md#how-do-i-show-on-device-data-totals) pour aujourd’hui, 7 jours et 30 jours, et rien de plus détaillé.

## Que lire quand on vient de GlassWire ? {/* #what-should-a-glasswire-user-read */}

Rien ne s’importe de GlassWire. Quand vous savez quelles applis bloquer, ces pages prennent la suite :

- [Bloquer des applis](../caging-apps.md) : l’interrupteur, et l’endroit où apparaissent les totaux de données.
- [Pourquoi un total de données peut-il couvrir plusieurs applis ?](../limitations.md#why-can-data-totals-cover-several-apps) : ce que ces totaux peuvent vous apprendre.
- [Comment ça marche](../how-it-works.md) : ce que le tunnel fait des paquets d’une appli bloquée.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Relevé sur la page Google Play de GlassWire le 20 décembre 2026. Cette page ne parle ni de root, ni du blocage en arrière-plan, ni du code source : trois lignes de son côté ne disent donc que cela.

| Fonction | GlassWire Data Usage Monitor | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Non précisé sur les pages vérifiées | Oui |
| Sans root | Non précisé sur les pages vérifiées | Oui |
| Code open source | Non précisé sur les pages vérifiées | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Non ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | Non |

## Combien coûte GlassWire ? {/* #what-does-glasswire-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play, sans mention de publicités ni d’achats intégrés ; la fiche indique que l’entreprise tire ses revenus de son logiciel Windows | [play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android) | 20 décembre 2026 |

Aucune des deux ne fait payer le blocage d’une appli. NetCage vit de [Plus et Family](../plans-and-family.md), GlassWire de son produit pour Windows.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de GlassWire Data Usage Monitor](https://www.glasswire.com/glasswire-for-android/)
- [GlassWire sur Google Play](https://play.google.com/store/apps/details?id=com.glasswire.android)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/glasswire)
- [Toutes les comparaisons](./index.md)
