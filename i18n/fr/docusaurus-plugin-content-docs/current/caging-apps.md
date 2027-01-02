---
title: "Bloquer des applis : liste, règles et annulation"
sidebar_label: "Bloquer des applis"
description: "La liste des applis, la recherche, les filtres et les tris, le blocage groupé avec Annuler, les règles par réseau, les icônes, les applis masquées et désinstallées."
sidebar_position: 4
tags: [usage, app-list, icons]
---

Pour couper Internet à une appli, il suffit de l’interrupteur de sa ligne dans la liste. Tout le reste de cette page explique comment trouver vite la bonne appli et en gérer beaucoup à la fois.

## Ce qui figure dans la liste {/* #what-appears-in-the-list */}

NetCage énumère les applis activées et installées qui demandent l’autorisation `INTERNET` d’Android. Cela comprend les applis sans icône de lancement et d’autres packages d’arrière-plan : si un package activé peut se connecter, il a sa place dans la liste.

NetCage écarte :

- **NetCage lui-même.** Il n’est jamais dans la liste et ne peut jamais être bloqué.
- **Les applis système**, sauf si vous activez **Paramètres › Comportement › Afficher les applis système**.
- **Les applis désactivées ou archivées.** Une appli gelée par un outil d’administration ou de développement, ou archivée automatiquement par Play (la fiche et les données restent, l’APK non), ne peut pas s’exécuter : elle n’est donc pas proposée.

C’est pour cela que NetCage demande à voir tous les packages. Une recherche limitée aux applis qui ont une icône oublierait les packages d’arrière-plan qu’un pare-feu par application doit vous laisser choisir. L’inventaire complet des applis installées reste sur ce téléphone ; seuls les noms des packages sur lesquels vous agissez peuvent en sortir, par une sauvegarde ou la publication d’un Cage Pack que vous demandez.

Android explique la différence entre une recherche ciblée et une visibilité plus large dans ses [conseils sur la visibilité des packages](https://developer.android.com/training/package-visibility).

## Comment couper Internet à une appli ? {/* #how-do-i-cage-one-app */}

Touchez l’interrupteur de la ligne. La ligne reçoit un badge **Internet bloqué**, et l’en-tête de l’écran passe à **Blocage actif**, avec le nombre d’applis bloquées.

Couper l’interrupteur général laisse vos sélections exactement comme elles sont : il cesse d’appliquer le blocage, il n’efface rien.

## Comment trouver la bonne appli ? {/* #how-do-i-find-the-right-app */}

**Rechercher une appli** cherche dans le nom de l’appli.

**Les filtres** se trouvent au-dessus de la liste. Un filtre n’est proposé que si la liste contient quelque chose qui lui correspond : vous n’en touchez donc jamais un qui ne renvoie rien.

| Groupe | Filtres |
|---|---|
| Portée | Toutes · Internet bloqué · Internet autorisé · Utilisateur · Système |
| Réseau | Wi-Fi seulement · Mobile seulement |
| Catégorie | Navigateurs · Jeux · Réseaux sociaux · Médias · Achats · Finance · Actualités · Cartes · Productivité |

**Internet bloqué** signifie *réellement bloqué en ce moment*, à la main ou par un horaire. Depuis la version 1.14.0, cela reste vrai quand l’interrupteur général est coupé : vos choix ne disparaissent pas de la liste.

**Trier par** se trouve dans le menu (⋮) en haut à droite : le nom, les applis bloquées d’abord, les applis installées récemment, les données utilisées sur 7 jours, les applis bloquées récemment. Le tri par données n’est proposé que si l’accès aux données d’utilisation est accordé ; voir [Installation et configuration](./install-and-setup.md#how-do-i-show-on-device-data-totals).

## Comment bloquer ou débloquer plusieurs applis ? {/* #how-do-i-cage-or-release-several-apps */}

Quand un filtre ou une recherche a réduit la liste à deux applis ou plus, une barre apparaît en bas avec **Couper Internet (N)** et **Rendre Internet (N)**. Les deux agissent sur **tout ce qui est affiché** : le filtre et la recherche en décident ensemble. Chaque bouton n’apparaît que s’il sert à quelque chose : **Couper Internet** quand au moins une appli affichée a Internet, **Rendre Internet** quand au moins une est bloquée.

La barre n’apparaît volontairement pas sur la liste sans filtre : impossible, donc, de couper Internet à tout le téléphone par erreur.

Pour « bloquer tous les navigateurs », touchez **Navigateurs**, puis **Couper Internet**. La confirmation indique *Sélection mise à jour* et propose **Annuler**, qui rétablit exactement la sélection d’avant.

## Comment changer la règle d’une appli ? {/* #how-do-i-change-one-apps-rule */}

Toucher une ligne ouvre la page de l’appli.

| Commande | Ce qu’elle fait |
|---|---|
| **Bloquer sur** : Wi-Fi, données mobiles | Limite la règle à un seul réseau. Une appli bloquée en mobile seulement garde le Wi-Fi |
| **Accès temporaire** | Remet cette appli en ligne un court moment : voir [Horaires et accès temporaires](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) |
| **Note** | Pourquoi vous l’avez bloquée. Elle est à vous ; rien ne la lit |
| **Données utilisées** | Total, Wi-Fi et mobile, aujourd’hui, sur 7 jours ou sur 30 jours. Demande l’accès aux données d’utilisation |
| **Épingler au widget** | Ajoute au widget de l’écran d’accueil un interrupteur direct pour cette appli |
| **Choisir une icône personnalisée** | Choisit une image pour cette appli |
| **Masquer de la liste** | La retire de la liste sans supprimer sa règle |
| **Ouvrir les infos de l’appli**, **Lancer l’appli**, **Désinstaller** | Passent la main aux écrans d’Android |

La page montre aussi la version de l’appli, son UID, les dates d’installation et de mise à jour, et la boutique qui l’a installée.

### Pourquoi certaines applis sont-elles bloquées ensemble ? {/* #why-are-some-apps-caged-together */}

Certaines applis sont installées sous un même identifiant d’utilisateur. Android bloque par identifiant : ces applis sont donc bloquées ensemble, et rien ne permet de les séparer. Dans ce cas, la page de l’appli nomme les autres, pour que vous voyiez exactement ce qui est touché.

Il en va de même des chiffres **Données utilisées** : Android compte par identifiant d’utilisateur, donc quand des applis en partagent un, les totaux les couvrent toutes. La page de l’appli le dit sur place.

## Comment choisir une icône personnalisée ? {/* #how-do-i-choose-a-custom-app-icon */}

**Paramètres › Apparence › Icônes des applis** propose deux choix :

- **Icônes des applis installées** : la vraie icône de lancement de l’appli.
- **Génériques par catégorie** : un symbole neutre par catégorie, pour une liste plus calme.

Quel que soit ce réglage, toute appli peut recevoir une **icône personnalisée** depuis sa page. L’image se choisit dans le sélecteur de photos d’Android, qui ne remet à NetCage que celle que vous avez choisie : l’appli n’a aucune autorisation de stockage ni d’accès aux médias et ne peut rien voir d’autre. **Supprimer l’icône personnalisée** remet l’icône d’origine.

Sans connexion à un compte, une icône personnalisée reste sur ce téléphone. Si vous vous connectez, l’image choisie peut être enregistrée avec votre sauvegarde, pour qu’un autre téléphone la rétablisse. Cette copie est une image privée de 192 × 192 pixels, sans lien public. Elle ne se synchronise que si elle pèse 32 Ko (32 768 octets) ou moins ; au-delà, elle reste sur ce téléphone, et NetCage vous le dit au moment où vous la choisissez. Le rétablissement des icônes demande les lignes d’icônes de la personne connectée, puis compare leurs noms de packages aux applis de ce téléphone ; il n’envoie pas, dans cette demande, l’inventaire complet des applis installées. La suppression d’une icône enregistrée ne fait rien à moitié : si la demande échoue, NetCage garde sa référence et vous laisse réessayer. Voir [Assistance, sauvegarde et compte](./account-and-sync.md).

## Comment masquer une appli ou la faire revenir ? {/* #how-do-i-hide-or-restore-an-app */}

**Masquer de la liste** est fait pour les applis auxquelles vous ne voulez plus jamais penser. L’appli disparaît de la liste ; sa règle ne change pas.

On les retrouve sous **Paramètres › Données › Applis masquées (N)**, où **Afficher** en fait revenir une. La ligne n’apparaît que si quelque chose est masqué.

## Que devient une règle quand une appli est désinstallée ? {/* #what-happens-to-a-rule-when-an-app-is-uninstalled */}

Sa règle part avec elle. NetCage supprime la règle, retire l’appli de vos profils et de vos horaires et l’enlève du widget. Mettre à jour une appli ne supprime rien.

Une sauvegarde faite sur un autre téléphone peut tout de même apporter des règles pour des applis que celui-ci n’a pas. NetCage les garde, car la même sauvegarde peut servir à l’autre téléphone. Supprimez-en une ici, et elle disparaît aussi de la sauvegarde suivante.

Ces règles sont réunies sous **Paramètres › Données › Règles d’applis absentes (N)**, qui ouvre un écran **Règles d’applis absentes** où un bouton **Supprimer** enlève chacune d’elles. La ligne n’apparaît que s’il existe de telles règles.
