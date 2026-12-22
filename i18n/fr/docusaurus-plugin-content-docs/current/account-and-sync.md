---
title: "Assistance, sauvegarde et compte"
description: "Connectez-vous à NetCage avec Google, gardez des sauvegardes par versions, rétablissez une configuration et ses icônes, écrivez à l’assistance, supprimez le compte."
sidebar_position: 8
tags: [account, backup, support, deletion]
---

Le pare-feu fonctionne sans compte. La connexion avec Google sert aux fonctions dont les données privées ont besoin d’un propriétaire : la sauvegarde en ligne, les réponses de l’assistance dans l’appli et la publication de Cage Packs. Importer et signaler un Cage Pack ne demandent pas de compte.

## Comment me connecter ? {/* #how-do-i-sign-in */}

Ouvrez **Paramètres ▸ Compte** et choisissez **Continuer avec Google**. Google fournit le nom et l’adresse e-mail pour l’authentification ; Supabase conserve l’identifiant du compte, la fiche de contact et la configuration par versions.

À partir de la version 1.7.0, le compte garde aussi la langue que vous avez choisie. Un autre téléphone et le site s’ouvrent dans cette langue, et les e-mails que NetCage vous envoie y sont écrits.

Pour ajouter un code d’authentification après la connexion Google, lisez [Connexion en deux étapes](./two-step-sign-in.md).

Si les fonctions du compte ne sont pas disponibles dans cette version, le blocage fonctionne quand même. Pour de l’aide sur le compte, passez par la [page de contact](https://netcage.aoneahsan.com/contact) publique.

## Comment fonctionne la sauvegarde ? {/* #how-does-backup-work */}

Quand **Synchroniser cet appareil** est activé, NetCage peut enregistrer une copie par versions des règles, profils, horaires, préférences, applis masquées, applis épinglées, informations sur l’appareil et références d’icônes personnalisées de ce téléphone. Le téléphone reste la référence.

Si ce téléphone et la configuration enregistrée dans le compte diffèrent, NetCage demande laquelle garder : **Garder celle du compte** ou **Garder celle du téléphone**. Il ne remplace l’autre qu’après ce choix. Un échec de synchronisation ne change rien à la configuration de ce téléphone.

Les accès temporaires en cours et la pause générale ne sont pas sauvegardés. Ce sont des échéances liées à l’horloge de ce téléphone.

## Comment rétablir une sauvegarde plus ancienne ? {/* #how-do-i-restore-an-earlier-backup */}

Ouvrez **Paramètres ▸ Compte ▸ Versions de sauvegarde**. Chaque version montre son heure et ses applis bloquées, profils et horaires, la plus récente d’abord. **Restaurer** applique cette version sur ce téléphone. Votre forfait décide du nombre de versions gardées ; la plus ancienne disparaît quand une nouvelle dépasserait la limite.

## Comment les icônes personnalisées sont-elles rétablies ? {/* #how-are-custom-icons-restored */}

Sans connexion à un compte, une icône personnalisée reste sur ce téléphone. Si vous vous connectez, l’image choisie peut être enregistrée avec la sauvegarde. Le rétablissement ne demande que les lignes d’icônes de ce compte, puis compare leurs noms de packages aux applis du téléphone ; il n’envoie pas l’inventaire des applis installées dans cette demande.

La suppression d’une icône enregistrée ne fait rien à moitié. Si le stockage ne peut pas confirmer la suppression, NetCage garde l’icône locale et la référence en ligne pour que vous puissiez réessayer.

## Comment écrire à l’assistance dans l’appli ? {/* #how-do-i-contact-in-app-support */}

Ouvrez **Paramètres ▸ À propos ▸ Obtenir de l’aide**, connectez-vous, choisissez **Signaler un problème** ou **Proposer une fonction**, et envoyez le message. La connexion Google donne un propriétaire à la demande et un endroit privé où revenir à la réponse. Celle-ci apparaît sur le même écran.

La demande enregistre son message et sa catégorie, la version de l’appli, la version d’Android et le modèle du téléphone. Quelques détails limités du dernier échec de synchronisation peuvent figurer dans l’avis envoyé au développeur. NetCage ne joint jamais les noms des applis bloquées.

## Un numéro de téléphone est-il nécessaire ? {/* #is-a-phone-number-required */}

Non. Vous pouvez en saisir un ou choisir **Utiliser le mien** pour ouvrir le sélecteur de numéro de Google. NetCage n’enregistre un numéro que si vous le choisissez et n’a aucune autorisation de lecture du téléphone.

## Comment supprimer le compte ? {/* #how-do-i-delete-the-account */}

Choisissez **Paramètres ▸ Compte ▸ Supprimer le compte**, ou passez par la [page publique de suppression du compte](https://netcage.aoneahsan.com/delete-account).

Le serveur demande d’abord au stockage de supprimer chaque icône personnalisée référencée. Seule une réponse 2xx, ou une réponse 404 qui confirme qu’un objet est déjà absent, permet à la suppression de continuer. Toute autre réponse conserve l’identité, les références d’icônes et les autres lignes du compte, pour que vous puissiez réessayer.

Une suppression menée à bien retire l’identité, la sauvegarde, les lignes de contact et d’assistance, les références d’icônes enregistrées, la fiche d’éditeur et les Cage Packs publiés. Les blocages de ce téléphone ne changent pas. Des copies séparées des messages de contact et d’assistance peuvent rester dans la messagerie jusqu’à ce que le développeur les supprime à la main.

## Que puis-je faire sans me connecter ? {/* #what-can-i-do-while-signed-out */}

Le pare-feu, les profils locaux, les horaires, les accès temporaires, les widgets, l’export, l’import, l’import de Cage Packs et leur signalement continuent de fonctionner. La sauvegarde, les réponses privées de l’assistance et la publication de Cage Packs demandent une connexion.
