---
title: "Mettre à jour l’APK NetCage, étape par étape"
sidebar_label: "Mises à jour"
description: "NetCage est un APK : aucune boutique ne le met à jour pour vous. Comment installer une nouvelle version, pourquoi Android peut la refuser, et les fichiers de texte."
sidebar_position: 8.6
tags: [updates, release]
last_update:
  date: 2026-12-20
---

NetCage vous prévient quand une nouvelle version est sortie. L’action de mise à jour ouvre le téléchargement de l’APK signé sur le site de NetCage.

## Pourquoi NetCage me demande-t-il une mise à jour ? {/* #why-does-netcage-ask-me-to-update */}

Une version a été remplacée. Pour une mise à jour normale, vous verrez « Une nouvelle version de NetCage sera nécessaire à la prochaine ouverture. » Pour une mise à jour urgente, NetCage affiche « Cette version doit être mise à jour » avec la raison, et reste sur cet écran jusqu’à ce que ce soit fait.

## Comment mettre NetCage à jour ? {/* #how-do-i-update-netcage */}

1. Utilisez l’action de mise à jour dans l’appli, ou revenez sur le [site de NetCage](https://netcage.aoneahsan.com/download).
2. Lisez [ce qui a changé](./changelog.md) si vous voulez le savoir d’abord. Le [flux des versions](/feed) contient la même liste pour un lecteur de flux.
3. Comparez le SHA-256 du fichier à la valeur de la page d’accueil du site.
4. Ouvrez le fichier et installez-le par-dessus votre copie actuelle. Ne désinstallez pas d’abord : supprimer l’appli supprime les règles enregistrées sur ce téléphone.
5. Ouvrez NetCage et vérifiez que l’en-tête indique toujours **Blocage actif**. Tant que le blocage est arrêté, les applis que vous aviez bloquées sont en ligne : regardez donc avant de ranger le téléphone.

Gardez une sauvegarde. Android rejette un remplacement dont le certificat de signature diffère de celui de la copie installée : exportez donc votre configuration avant de supprimer l’ancienne appli, puis importez-la après avoir installé la nouvelle.

## Pourquoi Android refuse-t-il la nouvelle version ? {/* #why-does-android-refuse-the-new-version */}

La raison habituelle est le certificat de signature. Android n’installe un APK par-dessus un autre que si les deux ont été signés avec la même clé. NetCage 1.12.0 utilise le même certificat que la 1.11.0 : cette mise à jour passe donc directement. Une copie venue d’ailleurs que du site de NetCage peut ne pas correspondre, et Android a raison de la refuser.

## Quels changements arrivent sans nouvel APK ? {/* #which-changes-arrive-without-a-new-apk */}

Les corrections de texte, à partir de la version 1.5.0. NetCage récupère des fichiers signés avec les mots corrigés quand vous l’ouvrez et les utilise dès le démarrage suivant. Les nouvelles fonctions et les nouvelles autorisations demandent toujours un nouvel APK. [La page Confidentialité](./privacy.md#which-providers-can-receive-data) indique ce qu’envoie cette vérification.

## Et si je suis hors ligne ? {/* #what-if-im-offline */}

NetCage continue de fonctionner. Rien n’est bloqué parce qu’une vérification n’a pas pu joindre le serveur ; une mise à jour que NetCage vous a déjà annoncée s’applique toujours à la prochaine ouverture.

## Le site se met-il à jour de la même façon ? {/* #does-the-website-update-the-same-way */}

Oui, et le plus souvent sans rien demander : un onglet ouvert passe à la nouvelle version au changement de page suivant. Si une version est remplacée, le site vous demande de mettre à jour ; la mise à jour recharge la page.

À lire aussi : [Journal des versions](./changelog.md) · [Paramètres et données](./settings-and-data.md)
