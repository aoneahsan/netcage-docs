---
title: "Cage Packs : partager et importer des applis"
sidebar_label: "Cage Packs"
description: "Publiez, importez, signalez et bloquez des profils NetCage partagés, les Cage Packs, sans révéler le compte de l’éditeur, et pourquoi un pack devient indisponible."
sidebar_position: 6
tags: [cage-packs, profiles, sharing, moderation]
---

Un Cage Pack est un profil modifiable que l’on peut partager : un nom, un emoji et une liste de packages Android. L’import crée un profil et le laisse désactivé. Regardez d’abord les applis, puis décidez de l’activer ou non.

## Comment publier un Cage Pack ? {/* #how-do-i-publish-a-cage-pack */}

Connectez-vous, ouvrez **Profils**, choisissez un profil et sélectionnez **Publier un Cage Pack**. Vérifiez ce qui devient public, acceptez les conditions des Cage Packs en vigueur, puis choisissez **Publier**.

Toute personne qui a le lien peut lire le nom du pack, son emoji et la liste des packages Android. Ouvrir le lien renvoie aussi un identifiant d’éditeur opaque, pour qu’un autre téléphone puisse reconnaître et bloquer les packs du même éditeur. Il ne renvoie ni votre identité Google ni votre identifiant Supabase.

Ne publiez ni haine, ni harcèlement, ni contenu sexuel ou violent, ni instructions illégales, ni usurpation d’identité, ni promotion de logiciels malveillants, ni liens trompeurs. Un signalement peut retirer un pack des nouveaux imports pendant son examen.

## Comment voir ou supprimer les packs que j’ai publiés ? {/* #how-do-i-see-or-delete-the-packs-i-published */}

Ouvrez **Paramètres › Compte › Vos Cage Packs** : chaque pack montre ses applis, combien de fois il a été importé et son lien. **Supprimer** coupe son lien pour de bon, et personne ne peut plus l’importer. Les copies déjà importées, votre propre profil et les signalements éventuels sur le pack restent tels quels. Un pack examiné après un signalement ne peut pas être importé avant la fin de l’examen.

## Comment importer un Cage Pack ? {/* #how-do-i-import-a-cage-pack */}

Ouvrez le lien dans NetCage. L’import ne demande pas de compte. L’aperçu montre les applis installées sur ce téléphone et compte les noms de packages qui ne le sont pas. NetCage ignore les packages absents.

Choisissez **Importer** pour créer un profil modifiable. Il reste désactivé jusqu’à ce que vous l’examiniez et choisissiez de l’activer.

## Comment signaler un Cage Pack ? {/* #how-do-i-report-a-cage-pack */}

Choisissez **Signaler** dans l’aperçu de l’import, sélectionnez un motif, ajoutez des détails si vous le souhaitez et envoyez. Signaler ne demande pas de compte. Le premier signalement valable empêche les nouveaux imports pendant que le développeur examine le pack. L’import reste désactivé sur l’installation qui a signalé.

NetCage envoie le code du pack, le motif, les détails facultatifs et un jeton aléatoire propre à cette installation. Le service de signalement enregistre une empreinte du jeton, dérivée par HMAC, pour écarter les doublons et limiter le nombre de signalements.

## Comment bloquer un éditeur ? {/* #how-do-i-block-a-publisher */}

Choisissez **Bloquer** dans l’aperçu de l’import. L’import est désactivé pour ce pack, et ce téléphone refuse les futurs packs qui portent le même identifiant d’éditeur opaque. L’identifiant reste sur ce téléphone ; le blocage n’envoie pas votre choix à l’éditeur.

**Annuler** est proposé aussitôt. Plus tard, ouvrez **Paramètres › Données › Éditeurs bloqués** et choisissez **Débloquer**. Lever le blocage local ne fait pas revenir un pack que son auteur a retiré ou que la modération a rendu indisponible.

## Pourquoi un Cage Pack est-il indisponible ? {/* #why-is-a-cage-pack-unavailable */}

Son éditeur l’a peut-être retiré, un signalement l’a peut-être mis en examen, le développeur l’a peut-être retiré après examen, ou l’éditeur a peut-être supprimé son compte. Un éditeur suspendu ne peut pas publier de nouveau en supprimant puis en recréant sa fiche d’éditeur.

## Ai-je besoin d’un compte ? {/* #do-i-need-an-account */}

Publier demande un compte connecté, pour que le pack ait un propriétaire. L’import, le signalement et le blocage local d’un éditeur fonctionnent sans connexion à un compte.

Avant de publier, lisez les [conditions des Cage Packs](https://netcage.aoneahsan.com/terms), qui font foi, et l’[explication complète sur la confidentialité](./privacy.md).
