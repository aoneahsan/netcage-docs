---
title: "Horaires et accès temporaires"
description: "Des plages régulières qui bloquent un profil ou une appli, des accès temporaires qui la remettent en ligne un court moment, la pause générale et les changements."
sidebar_position: 6.5
tags: [schedules, day-pass, timing]
---

Deux mécanismes font entrer et sortir des applis du blocage par eux-mêmes : les **horaires**, qui se répètent, et les **accès temporaires**, qui ne servent qu’une fois. Une **pause générale** arrête tout pendant un quart d’heure.

## Comment créer un horaire qui se répète ? {/* #how-do-i-create-a-repeating-schedule */}

Un horaire est une plage régulière pendant laquelle une cible est bloquée. Ouvrez la liste depuis le menu (⋮) de la liste des applis › **Horaires**, puis **Nouvel horaire**.

| Champ | Signification |
|---|---|
| **S’applique à** | **Un profil** ou **Une seule appli**, exactement l’un des deux : jamais les deux, jamais aucun |
| **Début**, **Fin** | Des heures de la journée, à l’heure locale du téléphone |
| **Jours** | Les jours de la semaine où la plage commence |
| **Activé** | Coupe un horaire sans le supprimer |

L’éditeur vous dit ce qu’il a compris :

- **De nuit** : l’heure de fin est égale ou antérieure à l’heure de début, donc la plage déborde sur le lendemain.
- **Toute la journée** : le début et la fin sont identiques, donc la plage couvre la journée entière.

La vérification se fait dans le champ : *Choisissez un profil ou une appli*, *Choisissez au moins un jour*.

### Comment les horaires se combinent-ils ? {/* #how-do-schedules-combine */}

Les horaires **s’additionnent et ne s’annulent jamais entre eux**. Deux plages qui se chevauchent sur la même appli la gardent bloquée pendant toute la durée des deux ; aucune des deux ne lui rend Internet.

Un horaire ne touche jamais non plus à votre sélection manuelle. Une appli que vous avez bloquée à la main le reste quand la plage d’un horaire se termine : l’horaire ne fait qu’*ajouter* tant qu’il est ouvert. Une appli amenée par un horaire et qui n’a pas de règle à elle est bloquée sur les deux réseaux, comme par défaut pour un nouveau blocage manuel.

### Comment faire courir un horaire toute la nuit ? {/* #how-do-i-run-a-schedule-overnight */}

Une plage de nuit se rattache au jour où elle **commence**. Une plage du vendredi de 22 h à 6 h est encore l’horaire du vendredi à 2 h le samedi : que le samedi ne fasse pas partie de ses jours ne la termine donc pas plus tôt.

### Que se passe-t-il au changement d’heure ? {/* #what-happens-when-the-clock-changes */}

Les plages sont calculées comme des instants et non comme des heures lues sur une horloge. Les deux jours de l’année où l’heure saute sont donc sans ambiguïté :

- Une plage qui **commence dans une heure sautée** (au printemps) commence dès que l’heure reprend.
- Une plage qui **couvre une heure répétée** (à l’automne) la couvre en entier : son début prend la première occurrence et sa fin la seconde.

## Ce qui se passe au changement {/* #what-happens-at-a-boundary */}

Au début d’une plage, les applis visées rejoignent l’ensemble bloqué ; à la fin, elles le quittent. Dans les deux cas, NetCage recalcule tout l’ensemble et rétablit le tunnel sur place. Le service n’est pas redémarré, et les applis déjà bloquées ne sont pas dérangées.

Peu avant un changement, Android peut afficher une notification silencieuse intitulée **NetCage** qui dit *Touchez pour gérer*. C’est NetCage, déjà réveillé. Il n’a pas l’autorisation des alarmes exactes : une alarme approximative le réveille donc en avance, et chaque réveil tombe plus près que le précédent ; pendant les 10 dernières minutes au plus, un court service de premier plan garde le processeur éveillé et fait le changement avec son propre minuteur.

Ce service ne démarre que si l’accord VPN d’Android existe, et sans l’[exemption de batterie](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) Android peut refuser de le démarrer depuis l’arrière-plan. Dans les deux cas, une alarme ordinaire au moment du changement, ou une tâche WorkManager, prend le relais : le changement peut donc avoir lieu plus tard que la minute choisie. Quel que soit le chemin, il lit l’heure du moment et recalcule tout l’ensemble bloqué au lieu de rejouer une ancienne prévision.

Seule l’échéance la plus proche est armée, et la suivante l’est après chacune : un téléphone qui a beaucoup d’horaires n’a donc toujours qu’une chaîne de réveils à la fois.

Les échéances sont aussi respectées quand le téléphone est encore verrouillé après un redémarrage.

## Comment accorder un accès temporaire ? {/* #how-do-i-grant-a-day-pass */}

Un accès temporaire remet une appli bloquée en ligne pour une durée fixée, après quoi elle est de nouveau bloquée sans que vous ayez rien à faire.

Ouvrez la page de l’appli et utilisez la ligne **Accès temporaire** :

- Durées toutes prêtes : **5 min**, **15 min**, **1 h**.
- **Autre durée** : toute valeur de 1 à 720 minutes.

L’appli doit d’abord être bloquée. Si elle ne l’est pas, les boutons sont inactifs et la ligne le dit : *Coupez d’abord Internet à cette appli : l’accès temporaire interrompt un blocage*.

Tant qu’un accès est en cours, la ligne de l’appli affiche une pastille **Encore … d’accès**, et sa page indique *Encore 12 min d’accès · nouveau blocage à 14:20*, avec **Annuler**, qui met fin à l’accès aussitôt.

**Paramètres › Comportement › Durée d’accès temporaire par défaut** (5, 15, 30 ou 60 minutes ; 15 par défaut) est la valeur avec laquelle s’ouvre la fenêtre **Autre durée**.

Si toutes les applis concernées ont un accès temporaire en même temps, le blocage devient inactif jusqu’à la fin du premier : il ne reste rien à diriger, et une liste d’applis vide n’est jamais mise en place. Voir [Comment ça marche](./how-it-works.md#why-must-the-allow-list-contain-an-app).

## Comment tout mettre en pause pendant 15 minutes ? {/* #how-do-i-pause-every-cage-for-15-minutes */}

La notification du blocage porte une action **Pause 15 min**. Elle suspend le blocage partout pendant quinze minutes ; l’en-tête indique **En pause** et l’heure de reprise, et la notification propose **Reprendre** pour y mettre fin plus tôt.

Une pause laisse chaque sélection, profil et horaire exactement comme il était. Couper l’interrupteur général aussi : c’est la même idée, sans limite de temps.

:::note[Ni les accès temporaires ni la pause ne font partie de votre configuration]
Ce sont des échéances en cours, mesurées sur l’horloge de ce téléphone : elles ne sont donc ni exportées, ni importées, ni enregistrées dans la sauvegarde du compte. Rétablir « accès jusqu’à 14:20 » après cette heure pourrait rendre Internet à une appli sans prévenir.
:::
