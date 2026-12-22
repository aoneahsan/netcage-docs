---
title: "Comment marche le tunnel VPN local de NetCage"
sidebar_label: "Comment ça marche"
description: "Comment NetCage dirige les applis choisies vers un tunnel VpnService local, ne lit que les en-têtes utiles au refus et n’ouvre jamais un tunnel sans appli."
sidebar_position: 2
tags: [mechanism, vpnservice, architecture]
---

Android ne laisse pas une appli ordinaire retirer à une autre son autorisation `INTERNET`, ni écrire des règles de pare-feu. Ce qu’il *permet*, c’est un `VpnService` avec un **routage par application**, et c’est le levier de NetCage.

## Comment le tunnel local refuse-t-il une connexion ? {/* #how-does-the-local-tunnel-refuse-a-connection */}

NetCage construit un tunnel VPN qui ne mène nulle part :

1. Une adresse privée et une route par défaut (`0.0.0.0/0`, `::/0`).
2. `addAllowedApplication()` pour **les applis bloquées seulement**. Avec une liste non vide, Android ne fait passer que ces applis par le tunnel ; toutes les autres utilisent le réseau comme si aucun VPN n’existait.
3. NetCage refuse chaque connexion sur ce téléphone. Il examine en mémoire les en-têtes IP et de transport pour adresser une réinitialisation TCP ou une réponse ICMP « port unreachable ». Il n’inspecte pas le contenu du paquet, ne résout aucun nom d’hôte, ne tient aucun journal DNS, d’URL ou de trafic, et ne transmet pas le paquet à un serveur VPN.

Android définit le cycle de vie du VPN dans la [référence `VpnService`](https://developer.android.com/reference/android/net/VpnService) et le routage par application dans la [référence `VpnService.Builder`](https://developer.android.com/reference/android/net/VpnService.Builder).

Le trafic d’une appli bloquée se termine donc sur l’appareil, et l’appli l’apprend aussitôt au lieu d’attendre son propre délai. C’est la différence entre une appli qui dit « pas d’Internet » et une appli qui tourne en rond. Le trafic n’est ni ralenti, ni redirigé, ni filtré : il est refusé.

Les applis hors d’un UID Android bloqué n’entrent pas dans le tunnel de NetCage, qui ne traite donc pas leur trafic. L’appli ne promet pas un coût exactement nul pour l’ensemble du téléphone : Android fait toujours tourner le service VPN de premier plan tant qu’au moins une appli a besoin du tunnel.

Comme il n’y a aucun serveur à l’autre bout, le test de connexion d’Android indique que le VPN n’a pas accès à Internet. C’est exact, et sans conséquence : voir [Limites](./limitations.md).

## Pourquoi la liste doit-elle contenir une appli ? {/* #why-must-the-allow-list-contain-an-app */}

**Une liste d’applis vide ne veut pas dire « ne rien bloquer », mais « envoyer tout le téléphone dans le tunnel sans issue ».**

La règle d’Android est simple : sans applis désignées, la route par défaut s’applique à tout. Un tunnel mis en place avec une liste vide mettrait tout l’appareil hors ligne.

NetCage n’arrive donc jamais à `establish()` si au moins un package autre que lui-même n’a pas été **ajouté avec succès**. Compter les réussites plutôt que les demandes est justement ce qui importe : cinq applis bloquées, toutes désinstallées depuis, passeraient une vérification naïve, puis mettraient l’appareil hors ligne.

Quand l’ensemble réel est vide, le service est arrêté à la place : le blocage devient inactif, et l’appli dit pourquoi.

:::note
Le package de NetCage n’est jamais ajouté à la liste, et le tunnel n’utilise jamais `allowBypass()`.
:::

## Comment NetCage choisit-il l’ensemble bloqué ? {/* #how-does-netcage-choose-the-caged-set */}

Une seule fonction pure décide quels packages le tunnel doit prendre. L’ordre de ses étapes est voulu, car chacune donne une raison différente à un résultat vide, et l’appli vous montre cette raison plutôt qu’un écran blanc :

1. **L’interrupteur général**, puis la **pause générale**. Les deux laissent vos sélections intactes au lieu de les effacer.
2. **L’éligibilité** : une appli est concernée si vous l’avez bloquée à la main, ou si un horaire l’amène en ce moment.
3. **Les accès temporaires** : un accès en cours retire de l’ensemble une appli qui y serait autrement.
4. **Le réseau** : une règle ne s’applique que sur les réseaux pour lesquels elle est réglée, par rapport au réseau par défaut de l’appareil à cet instant.
5. **Un filtrage de précaution** : les valeurs vides, les doublons et NetCage lui-même.

Si le résultat est vide à une étape quelconque, le blocage devient inactif. Il n’est jamais confié à `establish()`.

Modifier vos règles ne redémarre pas le service. Le tunnel est rétabli sur place après un court délai : une série de changements rapides provoque donc un seul rétablissement et non une dizaine.

## Que se passe-t-il avant le déverrouillage du téléphone ? {/* #what-happens-before-the-phone-is-unlocked */}

Après un redémarrage, et avant le premier déverrouillage de l’appareil, la base de données de l’appli est illisible : le chiffrement par fichier d’Android n’est pas encore ouvert. NetCage doit pourtant savoir quoi bloquer.

Il prépare ce premier tunnel à partir d’un instantané gardé dans le stockage protégé de l’appareil, et le fait passer par **la même** fonction de décision que ci-dessus. Le chemin avant déverrouillage et le chemin ordinaire ne peuvent donc pas être en désaccord sur ce qui est bloqué.

Le chemin avant déverrouillage ne lance aucun SDK réseau. Les connexions pour le compte, la sauvegarde, l’assistance, la mesure, les annonces, les mises à jour et les Cage Packs attendent qu’Android signale que le téléphone a été déverrouillé.

## Quel moteur utiliser ? {/* #which-engine-should-i-use */}

Le mécanisme pris en charge est le VPN décrit ci-dessus, et c’est le choix par défaut.

Il existe aussi un **moteur root** facultatif, qui écrit directement des règles de pare-feu au lieu d’occuper l’emplacement VPN. L’appli l’indique comme expérimental, car il n’a jamais tourné sur un appareil rooté. Lisez [Limites](./limitations.md#what-does-experimental-root-mode-mean) avant de l’activer.

Au-dessus du moteur, rien ne sait lequel est utilisé. L’ensemble des applis bloquées est calculé de la même façon dans les deux cas.
