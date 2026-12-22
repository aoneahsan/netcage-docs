---
title: "Widgets et bouton des réglages rapides"
description: "Pilotez le blocage sans ouvrir l’appli : un bouton des réglages rapides pour l’interrupteur général, et un widget avec un interrupteur pour chaque appli épinglée."
sidebar_position: 7
tags: [widgets, quick-settings, usage]
---

Deux commandes fonctionnent sans ouvrir NetCage : un **bouton des réglages rapides** dans le volet des notifications, et un **widget de l’écran d’accueil**.

## Comment commander l’interrupteur général depuis les réglages rapides ? {/* #how-do-i-control-the-master-switch-from-quick-settings */}

Le bouton est l’interrupteur général. Le toucher active ou arrête tout le blocage, et son sous-titre dit où vous en êtes : le nombre d’applis bloquées quand il est actif, ou la raison pour laquelle il ne l’est pas.

Il montre un état **vérifié** et non un réglage gardé en mémoire. Android dessine couramment un bouton dans un processus créé quelques secondes plus tôt, alors que l’appli est arrêtée depuis longtemps : le bouton demande donc au moteur ce qui tourne réellement avant de s’afficher. C’est pour cela qu’il ne propose jamais d’« activer » un blocage déjà en place et n’annonce jamais un succès sur un tunnel révoqué.

Deux cas se comportent autrement :

- **L’autorisation VPN n’est pas encore accordée.** L’accord demande un écran visible, et un bouton n’en est pas un : il ouvre donc NetCage au lieu de ne rien faire en silence.
- **Aucune appli bloquée.** Il n’y a rien à mettre en place, le bouton reste donc inactif.

Le sous-titre s’affiche à partir d’Android 10 ; sur Android 8 et 9, le bouton ne montre que son nom et son état.

### Comment ajouter le bouton des réglages rapides ? {/* #how-do-i-add-the-quick-settings-tile */}

À partir d’**Android 13**, **Paramètres › Avancé › Ajoutez le bouton NetCage depuis le message d’Android** demande à Android de proposer le bouton directement.

Avant Android 13, le bouton existe aussi : ouvrez le volet, modifiez la disposition des boutons et faites glisser **NetCage** depuis les boutons disponibles.

## Comment piloter des applis depuis l’écran d’accueil ? {/* #how-do-i-control-apps-from-the-home-screen */}

Ajoutez le widget comme d’habitude : appui long sur l’écran d’accueil › Widgets › NetCage.

Il y a un seul widget, avec deux présentations vraiment différentes selon la taille que vous lui donnez :

- **Petite** : l’interrupteur général et le nombre d’applis bloquées, rien d’autre. Tout le reste serait coupé à cette taille, et une ligne coupée est pire qu’une ligne absente.
- **Moyenne** : la ligne générale, plus un interrupteur direct pour chaque appli épinglée. Trois au plus sont affichées ; au-delà, le widget indique **+N autres applis**.

Quand rien n’est bloqué, il indique *Aucune appli bloquée*. Quand l’autorisation VPN n’est pas accordée, il indique *Ouvrez NetCage pour autoriser le VPN*. Quand aucune appli n’est épinglée, le widget moyen indique *Épinglez des applis depuis leur page*.

Comme le bouton, le widget lit l’état réel dans le moteur et non une valeur enregistrée : un widget reconstruit dans un nouveau processus montre donc ce qui tourne vraiment.

### Comment épingler des applis au widget ? {/* #how-do-i-pin-apps-to-the-widget */}

Ouvrez la page d’une appli et utilisez **Épingler au widget** ; **Retirer du widget** l’enlève. Sur le widget, la ligne d’une appli épinglée coupe ou rend Internet à cette appli directement, sans ouvrir NetCage.

Les applis épinglées font partie de la configuration : l’export et l’import les comprennent donc. Si vous activez la sauvegarde du compte, elles sont aussi enregistrées avec cette version de la configuration, pour être rétablies sur un autre téléphone.

## Pendant la fin d’un import {/* #while-an-import-is-being-finished */}

Si l’import d’une configuration a été interrompu, les deux commandes affichent **Fin d’un import** et deviennent inactives jusqu’à ce qu’il soit terminé. Aucun geste n’est sûr tant que les deux moitiés d’une configuration ne concordent pas : aucune des deux ne propose donc une commande qu’elle ne pourrait pas honorer.
