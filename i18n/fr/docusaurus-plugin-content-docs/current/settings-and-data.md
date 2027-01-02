---
title: "Paramètres et données"
description: "Paramètres du blocage et de l’apparence, export et import de votre configuration, journal des événements, applis masquées et données non synchronisées."
sidebar_position: 9
tags: [settings, backup, export, import, event-log, appearance]
---

Tout ce qui figure sur cette page se trouve sous **Paramètres**, accessible par l’icône de la barre supérieure de la liste des applis. Les groupes ci-dessous portent les noms des groupes de l’appli.

## Comment régler le comportement du blocage ? {/* #how-do-i-set-cage-behaviour */}

| Paramètre | Ce qu’il fait |
| --- | --- |
| **Lancer au démarrage** | Rétablit le blocage après un redémarrage. Associez-le au VPN permanent, pour que les applis bloquées n’aient jamais un moment de connexion avant le déverrouillage : voir [Installation et configuration](/install-and-setup). |
| **Afficher le nombre d’applis dans la notification** | Met le nombre d’applis bloquées dans la notification VPN permanente. La notification elle-même est exigée par Android et ne peut pas être masquée. |
| **Durée d’accès temporaire par défaut** | La durée avec laquelle s’ouvre **Autre durée** : 5, 15, 30 ou 60 minutes. |

## Comment choisir l’apparence ? {/* #how-do-i-choose-the-appearance */}

**Thème** (Système, Clair, Sombre), **Couleurs dynamiques** (à partir d’Android 12, l’accent vient de votre fond d’écran), **Noir AMOLED** (un thème sombre d’un noir pur, qui économise l’énergie sur les écrans OLED) et **Retour haptique** (la petite vibration quand un blocage change).

Ces préférences font partie de la configuration. L’export et l’import les emportent, et la sauvegarde facultative du compte peut les rétablir sur un autre téléphone.

**Langue**, à partir de la version 1.7.0, choisit l’une des dix langues de NetCage : anglais, chinois simplifié, hindi, espagnol, arabe, français, portugais du Brésil, russe, japonais et ourdou. Le globe en haut de chaque écran ouvre la même liste. Tant que vous n’avez rien choisi, NetCage suit le téléphone. Les versions précédentes sont en anglais. Ce choix ne figure pas dans un fichier exporté. Avec un compte connecté, il est gardé avec votre compte.

## Comment gérer mes données ? {/* #how-do-i-manage-my-data */}

### Comment exporter une configuration ? {/* #how-do-i-export-a-configuration */}

Écrit toute votre configuration dans un seul fichier JSON : chaque règle et ses réseaux, vos profils et leurs applis, vos horaires, vos applis masquées, vos applis épinglées au widget et vos préférences. Vous choisissez sa destination dans le sélecteur de fichiers du système : Drive, l’appareil, ou tout autre endroit où votre téléphone peut enregistrer.

Le fichier ne contient rien de personnel au-delà de votre propre configuration. Il contient des noms de packages, c’est-à-dire la liste des applis que vous avez bloquées : traitez-le donc comme vous traiteriez cette liste.

### Comment importer une configuration ? {/* #how-do-i-import-a-configuration */}

Lit un fichier écrit par **Exporter la configuration** et **remplace** votre configuration actuelle. Ce n’est pas une fusion : l’import sert à passer sur un nouveau téléphone ou à revenir à une configuration qui marchait.

Deux choses à savoir :

- **Il est vérifié d’abord.** Un fichier issu d’une version plus récente de NetCage, ou rendu invalide par une modification, est refusé en entier. Un import partiel n’arrive jamais.
- **Il peut être interrompu sans risque.** Si l’appli s’arrête en plein import, NetCage le remarque au lancement suivant et termine le travail avant que quoi que ce soit d’autre ne lise vos règles. Vous verrez peut-être un court écran de récupération pendant ce temps ; il disparaît de lui-même.

### Comment lever tous les blocages ? {/* #how-do-i-clear-every-cage */}

Rend Internet à toutes les applis d’un coup. Cela efface les **règles**, pas vos profils ni vos horaires : un horaire qui bloque quelque chose ce soir le fera donc toujours. À utiliser quand vous voulez reprendre la liste à zéro.

### Comment lire le journal des événements ? {/* #how-do-i-read-the-event-log */}

Une trace locale, en mots simples, de ce que le moteur a fait : Internet bloqué, Internet autorisé, accès temporaire accordé, horaire commencé ou terminé, rétablissement au démarrage, appli désinstallée, erreurs du moteur. Il répond à la question « pourquoi cette appli a-t-elle retrouvé Internet ? » sans devinette.

Le journal n’existe que sur l’appareil. Il n’est jamais synchronisé ni envoyé : ni vers un compte, ni vers les rapports de plantage, ni ailleurs. **Effacer le journal des événements** le vide. Depuis la version 1.14.0, l’appli demande d’abord confirmation.

### Comment faire revenir des applis masquées ou supprimer des règles d’applis absentes ? {/* #how-do-i-restore-hidden-apps-or-remove-missing-app-rules */}

**Applis masquées** énumère tout ce que vous avez masqué dans la liste principale, pour en faire revenir une. **Règles d’applis absentes** énumère les règles venues d’une sauvegarde ou d’une configuration importée, pour des applis que ce téléphone n’a pas. Elles sont gardées et non supprimées, car la même sauvegarde peut servir à un autre téléphone. Les deux sont expliquées dans [Bloquer des applis](/caging-apps).

### Éditeurs de Cage Packs bloqués {/* #blocked-cage-pack-publishers */}

**Éditeurs bloqués** énumère les identifiants d’éditeurs opaques enregistrés sur ce téléphone. **Débloquer** retire ce choix local. Cela ne fait pas revenir un pack que son auteur a retiré ou que la modération a rendu indisponible.

## Comment choisir les réglages avancés ? {/* #how-do-i-choose-advanced-controls */}

Le **moteur root** a sa propre section, juste sous **Avancé**. Il est facultatif et clairement indiqué comme expérimental. Il n’a jamais tourné sur un appareil rooté : voir [Limites](/limitations) pour savoir exactement ce que cela veut dire.

## Comment choisir les réglages de confidentialité ? {/* #how-do-i-choose-privacy-controls */}

**Annonces** est le seul interrupteur de confidentialité des Paramètres, et il est désactivé au départ. La mesure d’utilisation et les rapports de plantage sont actifs dès le premier lancement, sans interrupteur pour les couper.

L’écran d’accueil le dit une fois au premier lancement, avant que vous n’arriviez dans les Paramètres, dans un avis intitulé **NetCage mesure son utilisation**. Il nomme Google Analytics for Firebase, Amplitude, Microsoft Clarity et Sentry, puis explique quels écrans peuvent être enregistrés sans risque. **D’accord** le ferme.

Annonces ne donne l’accord à OneSignal et n’inscrit cette installation qu’une fois l’interrupteur activé. Le désactiver désinscrit l’installation et retire l’accord donné au SDK. Lisez [Confidentialité](./privacy.md) pour connaître exactement les données et les limites de chaque prestataire.

Le pare-feu fonctionne sans compte. La connexion avec Google porte les fonctions qui ont besoin de données privées : la sauvegarde en ligne, les réponses de l’assistance dans l’appli et la publication de Cage Packs. Importer et signaler un Cage Pack restent possibles sans compte. **Supprimer le compte** ne retire les données en ligne qu’après confirmation que chaque icône personnalisée référencée est supprimée ou déjà absente ; un échec du stockage conserve le compte et vous laisse réessayer.

## Où trouver la version et les liens publics ? {/* #where-do-i-find-the-version-and-public-links */}

Sous **À propos** : la version, les liens vers le site et cette documentation, la politique de confidentialité et les conditions, et **Autres produits de Zaions**.
