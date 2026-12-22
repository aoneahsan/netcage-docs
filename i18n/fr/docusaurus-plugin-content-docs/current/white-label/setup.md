---
title: "Mettre en place une copie sous licence"
description: "L’ordre de mise en place d’une copie NetCage sous licence, de l’e-mail de licence à la première version publiée, étape par étape, avec qui fait quoi."
sidebar_position: 3
tags: [white-label, setup]
last_update:
  date: 2026-12-20
---

Dans une mise en place, l’essentiel de l’attente tient à des choses que seul l’acheteur possède. Réunissez-les d’abord, et le reste se fait en une fois :

| Ce qu’il nous faut de vous | Pourquoi c’est important |
|---|---|
| Le nom et l’icône de l’appli | Ils apparaissent sur l’écran d’accueil du téléphone, dans les paramètres VPN d’Android et dans la notification permanente |
| Un nom de package, comme `com.yourcompany.firewall` | Android et Google Play identifient l’appli par ce nom. Il ne peut plus changer une fois l’appli publiée. La licence est aussi délivrée pour ce nom, et l’appli l’envoie quand elle vérifie sa licence : joignez-le donc à votre commande |
| Vos couleurs | Elles remplacent le bleu-vert de NetCage dans toute l’appli |
| Un domaine ou sous-domaine que vous contrôlez | Il porte la politique de confidentialité, les liens de l’appli et le fichier de licence |
| Un compte développeur Google Play, si vous voulez une fiche Play | La fiche doit être à vous. Un APK sur votre propre site ne demande aucun compte |

## Dans quel ordre les étapes se suivent-elles ? {/* #what-order-do-the-steps-happen-in */}

1. **La licence.** L’acheteur paie par virement bancaire sur notre compte Wise et nous envoie la référence du virement. Une fois que nous l’avons confirmé, l’acheteur reçoit une clé de licence et un certificat par e-mail.
2. **La marque.** L’acheteur envoie le nom, l’icône, les couleurs et le nom de package de l’appli, ainsi que les détails du compte développeur sous lequel elle sera publiée.
3. **Le domaine.** Nous relions le domaine de l’acheteur. Il sert la politique de confidentialité, le fichier qu’Android lit pour ouvrir les liens de NetCage dans l’appli (`/.well-known/assetlinks.json`) et le fichier de licence décrit dans [Vérifier une licence](./verify-a-licence.md).
4. **La version.** Nous créons et signons l’appli au nom de l’acheteur, puis la soumettons pour sa fiche Google Play, sous réserve de l’examen de Google, ou publions un APK signé sur son site.
5. **Les mises à jour.** Chaque nouvelle version de NetCage est refaite au nom de l’acheteur pendant les six mois compris dans la licence, puis aussi longtemps que court un renouvellement. Voir [Mises à jour et renouvellements](./updates-and-renewals.md).

## Comment savoir que la mise en place est terminée ? {/* #how-do-i-know-the-setup-is-finished */}

Essayez sur un téléphone qui n’a jamais eu NetCage.

- Installez la copie, coupez Internet à un navigateur et essayez de charger une page. Le navigateur devrait dire aussitôt qu’il n’a pas Internet, tandis que les autres applis continuent.
- Redémarrez le téléphone avec **Lancer au démarrage** activé, et vérifiez que le navigateur est toujours bloqué.
- Touchez un de vos propres liens. Il devrait s’ouvrir dans l’appli et non dans un navigateur. Sinon, le fichier `assetlinks.json` est le premier endroit où regarder.
- [Vérifiez la licence par domaine](./verify-a-licence.md#by-domain). La réponse devrait nommer votre entreprise.
