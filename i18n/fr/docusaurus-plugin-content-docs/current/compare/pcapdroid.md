---
title: "Venir de PCAPdroid"
description: "PCAPdroid capture et déchiffre le trafic des applis. NetCage n’enregistre rien et se contente de refuser. Comment enquêter avec l’un, puis bloquer avec l’autre."
sidebar_label: "De PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

PCAPdroid est l’outil pour voir les paquets : captures, déchiffrement TLS et exports PCAP, avec le blocage d’applis en supplément payant. NetCage est fait pour les personnes qui ne veulent rien inspecter. Il ne lit que l’en-tête nécessaire pour envoyer un refus et n’enregistre jamais votre trafic.

## Que regarde NetCage, comparé à PCAPdroid ? {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

Presque rien. Il ne lit, en mémoire, que les champs d’en-tête nécessaires pour adresser un refus, et n’a ni capture, ni journal, ni export du trafic. Si vous ouvrez PCAPdroid pour comprendre ce que fait une appli, NetCage ne vous le dira pas.

Android a un seul emplacement VPN. Quand PCAPdroid l’occupe, NetCage reste arrêté.

## Vous enquêtez encore, ou c’est fini ? {/* #are-you-investigating-or-finished */}

PCAPdroid répond à « qu’envoie cette appli, et où ? ». Il capture des paquets, déchiffre TLS et exporte des fichiers PCAP, et son pare-feu payant peut bloquer par appli, domaine ou adresse IP. Les personnes qui développent, testent ou aiment comprendre devraient le garder.

NetCage ne répond à rien. Il sert après l’enquête, quand vous en avez assez vu et voulez couper l’appli sans un outil de plus à surveiller.

## Puis-je utiliser les deux, l’un après l’autre ? {/* #can-i-use-both-one-after-the-other */}

Oui, et c’est le bon ordre. Les deux simulent un VPN : ils prennent donc leur tour.

1. Capturez dans PCAPdroid jusqu’à savoir quelle appli pose problème. Exportez le fichier si vous en avez besoin plus tard.
2. Arrêtez la capture, puis lancez le blocage dans NetCage et [coupez Internet à cette appli](../caging-apps.md#how-do-i-cage-one-app).
3. Quand vous voudrez capturer de nouveau, attendez-vous à ce que vos blocages tombent. Lancer PCAPdroid prend l’emplacement, [NetCage s’arrête et le dit](../limitations.md#why-can-only-one-vpn-run), et les applis bloquées sont en ligne jusqu’à votre retour.

Cette troisième étape gâche aussi une expérience : vous ne pouvez pas regarder, depuis PCAPdroid sur le même téléphone, une appli bloquée se faire refuser. L’[explication du tunnel](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) de NetCage dit ce que reçoit l’appli à la place : une réinitialisation TCP ou une réponse ICMP « port unreachable ».

## Quelles pages comptent quand on vient de PCAPdroid ? {/* #which-pages-matter-to-a-pcapdroid-user */}

Aucun réglage de capture ne se transfère ; NetCage n’importe rien de PCAPdroid. Vous voudrez d’abord les réponses précises :

- [Comment ça marche](../how-it-works.md) : quels champs d’en-tête le tunnel lit exactement.
- [Limites](../limitations.md) : les cas du réseau du système et des identifiants partagés.
- [Bloquer des applis](../caging-apps.md) : l’interrupteur lui-même.

## Que déclare chacune ? {/* #what-does-each-one-state */}

La colonne de PCAPdroid a été relevée sur GitHub, F-Droid et Google Play le 20 décembre 2026. La première ligne indique « En partie », car son blocage d’applis est une fonction payante.

| Fonction | PCAPdroid | NetCage |
|---|---|---|
| Bloque Internet pour une appli choisie | En partie ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Oui |
| Continue de bloquer quand l’appli est en arrière-plan | Non précisé sur les pages vérifiées | Oui |
| Sans root | Oui ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Oui |
| Code open source | Oui ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | Non |
| Affiche des publicités | Non ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | En partie. Des promotions pour les propres applis du développeur seulement. Aucune régie publicitaire. |
| Achats intégrés | Oui ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Non |

## Combien coûte PCAPdroid ? {/* #what-does-pcapdroid-cost */}

| Forfait | Prix | Selon la source | Source | Vérifié |
|---|---|---|---|---|
| Appli | Gratuit | Installation gratuite sur Google Play ; la fiche accessible actuelle indique des achats intégrés mais n’en affiche pas les prix. Le pare-feu y figure comme fonction payante | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 décembre 2026 |

Dans NetCage, c’est l’inverse : le blocage est la partie gratuite, et [la partie payante](../plans-and-family.md) est la place en ligne.

## Où puis-je le vérifier ? {/* #where-can-i-check-this */}

- [La page de PCAPdroid](https://github.com/emanuele-f/PCAPdroid)
- [PCAPdroid sur F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [PCAPdroid sur Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [La comparaison sur le site de NetCage](https://netcage.aoneahsan.com/compare/pcapdroid)
- [Toutes les comparaisons](./index.md)
