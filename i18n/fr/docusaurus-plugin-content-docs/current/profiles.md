---
title: "Profils : bloquer un groupe d’applis d’un coup"
sidebar_label: "Profils"
description: "Réunissez des applis dans un ensemble nommé (travail, voyage, études) et coupez-leur Internet en une action, en remplaçant votre sélection ou en l’ajoutant."
sidebar_position: 5
tags: [profiles, usage]
---

Un profil est un groupe d’applis qui porte un nom, avec un emoji facultatif. C’est une sélection enregistrée, pas un mode : en créer un ne change rien en soi, et en activer un est une seule action que vous pouvez annuler.

Ouvrez-le depuis le menu (⋮) de la liste des applis › **Profils**.

## Comment créer un profil ? {/* #how-do-i-create-a-profile */}

**Nouveau profil** demande un nom et, si vous voulez, un emoji pris dans une petite palette. **Enregistrer la sélection actuelle** crée un profil à partir de tout ce qui est bloqué en ce moment, ce qui est en général le plus simple : coupez Internet aux applis voulues, puis enregistrez le résultat sous *Soirée* ou *Concentration*.

Un profil a besoin d’un nom et d’au moins une appli. Les deux sont vérifiés dans le champ même : vous le savez donc avant de toucher le bouton d’enregistrement.

- *Donnez un nom au profil*
- *Vous avez déjà un profil avec ce nom*
- *Choisissez au moins une appli*

## Comment modifier un profil ? {/* #how-do-i-edit-a-profile */}

Le menu de chaque profil propose :

| Action | Ce qu’elle fait |
|---|---|
| **Modifier les applis** | Ouvre la liste des applis du profil, avec un champ de recherche |
| **Renommer** | Change le nom |
| **Dupliquer** | Le copie, pour qu’une variante ne vous coûte pas l’original |
| **Supprimer** | Supprime le profil |

Modifier les applis d’un profil ne change pas ce qui est bloqué en ce moment. Activez-le de nouveau pour appliquer le nouvel ensemble.

## Comment activer un profil ? {/* #how-do-i-activate-a-profile */}

L’activation demande comment le combiner avec ce qui est déjà bloqué :

- **Remplacer la sélection** : votre sélection manuelle devient exactement les applis de ce profil. C’est le choix par défaut.
- **Ajouter à la sélection** : les applis du profil s’ajoutent à celles déjà bloquées ; aucune ne retrouve Internet.

La confirmation nomme le profil (*Soirée activé*) et propose **Annuler**, qui rétablit la sélection exactement comme avant.

:::note[L’activation ne touche que votre sélection manuelle]
Les horaires ajoutent leurs applis de leur côté. Activer un profil ne peut jamais annuler un horaire en silence, et un horaire ne peut jamais remplacer la sélection que vous avez faite à la main.
:::

## Comment utiliser un profil dans un horaire ? {/* #how-do-i-use-a-profile-in-a-schedule */}

Un [horaire](./schedules-and-day-passes.md) peut viser un profil plutôt qu’une seule appli. C’est la façon habituelle de « bloquer le profil *Concentration* en semaine de 9 h à 17 h » : modifiez les applis du profil, et tous les horaires qui le visent suivent.

### Partager un profil sous forme de Cage Pack {/* #share-a-profile-as-a-cage-pack */}

Avec un compte connecté, vous pouvez publier un profil comme Cage Pack après avoir accepté les conditions de publication en vigueur. Le lien montre le nom du pack, son emoji et la liste des packages Android, plus un identifiant d’éditeur opaque qui sert au blocage ; il ne montre pas l’identité Google ou Supabase de l’éditeur.

L’import ne demande pas de compte. Il crée un profil modifiable et le laisse désactivé : la personne qui le reçoit regarde donc les applis correspondantes avant de décider de l’activer. Le signalement et le blocage d’un éditeur sont expliqués sur la page [Cage Packs](./cage-packs.md).

## Comment rétablir un profil depuis une sauvegarde ? {/* #how-do-i-restore-a-profile-from-backup */}

Un profil garde une identité indépendante de l’appareil à travers l’export, l’import et la sauvegarde facultative du compte. Un horaire se rapporte à cette identité et non au nom du profil : renommer un profil ne le sépare donc pas de son horaire. Voir [Assistance, sauvegarde et compte](./account-and-sync.md).
