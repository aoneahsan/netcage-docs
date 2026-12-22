---
title: "Venir d’AdGuard pour Android"
description: "AdGuard filtre les publicités dans les applis ; sa version gratuite se limite aux navigateurs. NetCage ne filtre rien, il coupe une appli. Licence utile ou non ?"
sidebar_label: "D’AdGuard"
sidebar_position: 10
tags: [comparison]
last_update:
  date: 2026-12-20
---

AdGuard sert à filtrer publicités et traqueurs dans des applis que vous continuez d’utiliser, sur plusieurs appareils avec une seule licence. NetCage refuse une appli choisie en entier au lieu de la filtrer, sans certificat à installer ni licence à transporter.

## NetCage filtre-t-il comme AdGuard ? {/* #does-netcage-filter-like-adguard */}

Il ne filtre pas du tout. AdGuard nettoie ce qu’affiche une appli qui reste en ligne ; NetCage refuse les connexions d’une appli choisie et laisse toutes les autres tranquilles, sans listes à mettre à jour. Les publicités d’une appli laissée en ligne restent où elles sont.

Le VPN local d’AdGuard et NetCage veulent le même emplacement, et Android n’autorise qu’un VPN à la fois.

## Vous faut-il un filtre ou un interrupteur ? {/* #do-you-need-a-filter-or-a-switch */}

- **Vous lisez les actualités et regardez des vidéos dans des applis pleines de publicités.** Il vous faut un filtre. La version gratuite d’AdGuard nettoie les navigateurs, mais son site dit qu’elle ne peut pas filtrer les applis.
- **Vous ne voulez plus de publicités sur plusieurs appareils.** Les licences d’AdGuard couvrent 3 ou 9 appareils. NetCage couvre le téléphone Android sur lequel il est installé.
- **Une appli n’a rien à faire en ligne.** Il vous faut un interrupteur. Payer un filtre pour faire taire une appli de lampe torche, c’est plus que n’en demande la tâche.

## Que faire de ma licence et de mes filtres ? {/* #what-should-i-do-about-my-licence-and-filters */}

1. Gardez les informations de licence d’AdGuard en lieu sûr. Si le filtrage vous manque, vous voudrez revenir.
2. Arrêtez la protection dans AdGuard, puis lancez NetCage. Sur un téléphone sans root, AdGuard passe par un VPN local, et c’est l’emplacement dont NetCage a besoin.
3. Coupez Internet aux applis qui doivent être hors ligne. Il n’y a ni liste à laquelle s’abonner ni certificat à installer.
4. Ouvrez les applis laissées en ligne. Leurs publicités sont de retour, car [NetCage ne touche pas à ce qui se trouve dans une appli](../index.md).

Vous savez déjà comment arrive NetCage : comme AdGuard pour Android, c’est un APK venu du site de son éditeur. Comparez son SHA-256 à celui de la page d’accueil de NetCage avant de l’ouvrir.

## Que lire d’abord quand on vient d’AdGuard ? {/* #what-should-an-adguard-user-read-first */}

Aucun de vos filtres AdGuard ne se transfère ; NetCage n’en importe rien. Lisez ces pages pour voir en quoi le travail diffère :

- [Comment ça marche](../how-it-works.md) : refuser une appli, ce qui n’est pas la même chose que la filtrer.
- [Bloquer des applis](../caging-apps.md) : ce que vous faites au lieu de régler des filtres.
- [Limites](../limitations.md) : ce qui reste hors de portée quand on bloque une appli entière.

## Que déclare chacune ? {/* #what-does-each-one-state */}

Une ligne a pu être relevée sur adguard.com le 20 décembre 2026. Le site ne dit pas si AdGuard coupe Internet à une appli choisie, continue de bloquer en arrière-plan, est open source, affiche des publicités ou vend des achats intégrés : cinq lignes sont donc laissées de côté.

| Fonction | AdGuard Ad Blocker for Android | NetCage |
|---|---|---|
| Sans root | Oui ([adguard.com](https://adguard.com/en/adguard-android/overview.html)) | Oui |

## Combien coûte AdGuard ? {/* #what-does-adguard-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Version gratuite | Gratuit | La version gratuite bloque les publicités dans les navigateurs ; le site indique qu’elle ne peut pas filtrer les applis | [adguard.com](https://adguard.com/en/adguard-android/overview.html) | 20 décembre 2026 |
| Licence personnelle | Consulter le prix actuel | Couvre 3 appareils ; des options d’un an et à vie sont proposées. La page accessible n’affichait pas de prix actuel ; consultez la page d’achat pour l’obtenir | [adguard.com](https://adguard.com/en/license.html) | 20 décembre 2026 |
| Licence familiale | Consulter le prix actuel | Couvre 9 appareils ; des options d’un an et à vie sont proposées. La page accessible n’affichait pas de prix actuel ; consultez la page d’achat pour l’obtenir | [adguard.com](https://adguard.com/en/license.html) | 20 décembre 2026 |

NetCage n’a pas de licence par appareil. Le pare-feu est gratuit sur chaque téléphone où vous l’installez, et [Family](../plans-and-family.md#how-does-family-work) concerne des comptes, pas des appareils.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de AdGuard Ad Blocker for Android](https://adguard.com/en/adguard-android/overview.html)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/adguard-android)
- [Toutes les comparaisons](./index.md)
