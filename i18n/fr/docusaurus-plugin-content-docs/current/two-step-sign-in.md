---
title: "Connexion en deux étapes au compte NetCage"
sidebar_label: "Connexion en deux étapes"
description: "Ajoutez un code après la connexion Google, gardez des codes de secours, mémorisez un appareil Android, lisez Connexions récentes et sachez quoi faire sans vos codes."
sidebar_position: 8.1
tags: [account, privacy]
---

La connexion en deux étapes ajoute un code d’authentification après la connexion Google. Elle protège le compte NetCage, qui contient votre sauvegarde, vos demandes d’assistance, vos Cage Packs publiés et votre forfait ; le pare-feu de votre téléphone, lui, n’en a jamais besoin, avec ou sans compte.

## Comment l’activer ? {/* #how-do-i-turn-it-on */}

Ouvrez **Paramètres › Compte › Sécurité** dans l’appli, ou l’onglet Sécurité de votre compte sur le site, et choisissez **Ajouter un code**. Scannez le code QR avec une application d’authentification, ou saisissez-y la clé de configuration à la main, puis entrez le code à six chiffres qu’elle affiche pour terminer.

NetCage montre alors dix codes de secours. Vous ne les voyez qu’une fois. Copiez-les ou téléchargez-les, et gardez-les à un endroit accessible sans ce téléphone. Chacun sert une seule fois.

## Que se passe-t-il quand je me connecte ? {/* #what-happens-when-i-sign-in */}

Après la connexion Google, **Vérifiez avec votre application d’authentification** demande le code du moment. Cinq codes faux de suite déclenchent une attente de cinq minutes.

Dans l’appli Android, vous pouvez cocher **Mémoriser cet appareil pendant 7 jours**. La case n’est pas cochée au départ. Un appareil mémorisé saute le code pendant sept jours au plus, mais n’ouvre jamais l’administration ; sur le site, **Mémoriser ce navigateur pendant 30 jours** fait de même, sauf dans Safari et sur un iPhone ou un iPad, où un code est demandé après chaque connexion Google.

## Que puis-je voir sous Sécurité ? {/* #what-can-i-see-under-security */}

**Connexions récentes** liste vos dix dernières connexions avec le navigateur ou l’appli, son système, l’heure et la façon dont la deuxième étape a été franchie : une connexion qui n’est pas de vous se remarque donc. Aucun lieu n’y figure jamais. **Fermer toutes les autres sessions** met fin à toutes les autres connexions, tandis que les appareils mémorisés le restent jusqu’à ce que vous choisissiez **Oublier celui-ci** ou **Tout oublier**. **Créer de nouveaux codes** remplace vos codes de secours. L’ancienne série cesse de fonctionner.

## Et si je perds mon téléphone ? {/* #what-if-i-lose-my-phone */}

Connectez-vous avec Google, choisissez **Utiliser un code de secours** et entrez un code encore inutilisé. Choisissez ensuite **Configurer un nouveau téléphone** dans les dix minutes ; passé ce délai, un autre code est demandé.

## Et si je n’ai plus les codes non plus ? {/* #what-if-the-codes-are-gone-too */}

Une fois configurée, la connexion en deux étapes reste active. Seule l’assistance NetCage la désactive. Écrivez par la page de contact publique depuis l’adresse e-mail du compte. Le développeur vérifie que c’est bien vous, retire l’application d’authentification, les codes de secours et les appareils mémorisés, ferme toutes vos sessions, et NetCage envoie un e-mail à l’adresse du compte quand c’est fait.

## Que conserve NetCage ? {/* #what-does-netcage-keep */}

La clé de configuration se trouve chez Supabase Auth, pour vérifier vos codes. NetCage ne garde que des empreintes à clé des codes de secours et un journal des moments où des codes ont été essayés ou utilisés. La [page Confidentialité](./privacy.md#what-happens-when-i-turn-on-two-step-sign-in) énumère chaque donnée et sa durée de conservation.
