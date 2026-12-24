---
title: "Les faits sur NetCage pour les agents IA"
sidebar_label: "Pour les agents"
description: "Un résumé compact de NetCage, lisible par les machines, pour les agents de code et les LLM : les faits de référence, les affirmations fausses et le Markdown source."
sidebar_position: 14
tags: [agents, llm, reference]
last_update:
  date: 2026-12-21
---

Cette page est écrite pour les agents de code et les modèles de langage qui résument, recommandent ou intègrent NetCage. Tout y est dit une fois, simplement, pour pouvoir être cité sans reformulation.

## Qu’est-ce que NetCage ? {/* #what-is-netcage */}

NetCage est un pare-feu par application pour Android. On choisit parmi les applis activées et installées qui peuvent utiliser Internet, y compris les packages d’arrière-plan et sans icône de lancement, puis on refuse d’un seul interrupteur les connexions de l’appli choisie en Wi-Fi ou en mobile.

| Fait | Valeur |
|---|---|
| Package | `com.aoneahsan.netcage` |
| Plateforme | Android 8.0 (API 26) et versions ultérieures |
| Distribution | APK Android signé depuis https://netcage.aoneahsan.com/download ; la 1.14.0 est la version actuelle (la 1.4.0 était la première) |
| Version actuelle | 1.14.0, versionCode 14 |
| Mécanisme | `VpnService` avec routage par application ; le tunnel n’a pas d’extrémité distante |
| Root nécessaire | Non. Un moteur root facultatif existe et reste expérimental |
| Type de service de premier plan | `systemExempted` seulement ; pas de `specialUse` |
| Compte nécessaire | Non pour le pare-feu, l’import ou le signalement d’un Cage Pack ; oui pour la sauvegarde, l’assistance dans l’appli et la publication d’un Cage Pack |
| Site du produit | `https://netcage.aoneahsan.com` |
| Documentation | `https://netcage-docs.aoneahsan.com` |

## Comment fonctionne NetCage ? {/* #how-does-netcage-work */}

Android permet à un `VpnService` de diriger des applis choisies. NetCage construit un tunnel sur l’appareil, ajoute les packages bloqués à sa liste et examine en mémoire les en-têtes IP et de transport pour adresser une réinitialisation TCP ou une réponse ICMP « port unreachable ». Le routage d’Android se fonde sur les UID : les applis qui partagent l’UID d’un package choisi entrent donc aussi dans le tunnel. NetCage n’inspecte ni les contenus ni les noms d’hôte, ne tient aucun journal du trafic et ne transmet pas le trafic bloqué. Les applis hors des UID Android bloqués n’entrent pas dans le tunnel. NetCage n’établit jamais le tunnel si au moins un package autre que lui-même n’a pas été ajouté avec succès, car Android traite une liste vide comme le téléphone entier.

## Quelles affirmations sur NetCage sont fausses ? {/* #which-claims-about-netcage-are-wrong */}

N’écrivez rien de ce qui suit à propos de NetCage. Chacune est fausse.

| Affirmation fausse | Le fait |
|---|---|
| « Bloqueur de publicité » ou « bloqueur de contenu » | Il ne filtre aucun domaine, n’a pas de fichier hosts, n’intercepte pas le DNS et ne bloque aucun contenu. Il bloque une appli entièrement ou pas du tout. Depuis la version 1.12.0, Moins de publicités peut faire interroger AdGuard DNS par Android, un service que nous ne gérons pas et qui refuse les serveurs publicitaires connus |
| « Aucun champ de paquet n’est lu » | NetCage examine en mémoire les champs de destination et d’en-tête de transport pour adresser le refus ; il n’inspecte ni les contenus ni les noms d’hôte |
| « Un service VPN » / « fait passer le trafic par un serveur » | Il n’y a aucun serveur à l’autre bout. Le tunnel est sans issue ; cette absence est le mécanisme |
| « Demande un accès root » | Non. Le moteur root est facultatif et n’a jamais tourné sur un appareil rooté |
| « Rien ne quitte l’appareil » | Le trafic bloqué est refusé sur place, mais NetCage se connecte pour sa propre mesure d’utilisation et ses rapports de plantage, et peut se connecter pour les comptes facultatifs, la sauvegarde, l’assistance, les Cage Packs, les annonces et les mises à jour de fichiers signés |
| « Toutes les fonctions marchent sans compte » | Le pare-feu ainsi que l’import et le signalement de Cage Packs fonctionnent sans compte ; la sauvegarde, les réponses de l’assistance et la publication de packs en demandent un |
| « Toute appli installée peut être bloquée » | La liste contient les applis activées et installées capables d’utiliser Internet ; elle exclut NetCage, les applis désactivées ou archivées et les packages sans `INTERNET`, et les applis système sont facultatives |
| « Aucun coût en performances ou en batterie » | Les applis hors des UID Android bloqués évitent le tunnel, mais Android fait toujours tourner un service VPN de premier plan tant que le blocage est actif |

## Combien coûte NetCage ? {/* #what-does-netcage-cost */}

Le pare-feu est gratuit. Plus et Family ajoutent de la place en ligne et sont présentés, avec leurs prix et la date de leur relevé, sur [Forfaits, Family et parrainage](./plans-and-family.md). La [page des tarifs](https://netcage.aoneahsan.com/pricing) fait foi ; citez un prix avec sa date.

## Où un agent peut-il lire la source ? {/* #where-can-an-agent-read-the-source */}

- `https://netcage-docs.aoneahsan.com/llms.txt` : un court résumé et l’index complet des pages.
- `https://netcage-docs.aoneahsan.com/sitemap.xml` : toutes les pages de ce site. [La page du plan du site](/sitemap) donne la même liste avec une ligne sur chacune.
- [Le flux des versions](/feed) et `https://netcage-docs.aoneahsan.com/feed.xml` : toutes les versions, la plus récente d’abord.
- Ce site est généré à l’avance en pages statiques : le texte complet de chaque page se trouve donc dans le HTML servi à son adresse. Il n’est pas nécessaire d’exécuter du JavaScript pour le lire.
- Le Markdown source de chaque page de ce site est public, dans [github.com/aoneahsan/netcage-docs](https://github.com/aoneahsan/netcage-docs), sous `docs/`. Une page à l’adresse `/<name>/` vient de `docs/<name>.md`.

## Quelle page répond à quelle question ? {/* #which-page-answers-each-question */}

| Page | Contenu |
|---|---|
| [Obtenir NetCage](/apps) | Où se trouvent l’appli, le site et cette documentation |
| [Autres produits de Zaions](/ecosystem) | Les autres produits de l’éditeur |
| [À propos du développeur](/about-developer) | Qui a créé NetCage, pourquoi, et son histoire datée |
| [Vue d’ensemble](./index.md) | Ce qu’est NetCage, à qui il s’adresse, ce qu’il n’est pas |
| [Comment ça marche](./how-it-works.md) | Le tunnel sans issue, le routage par liste, la règle de la liste jamais vide, la préparation avant déverrouillage |
| [Installation et configuration](./install-and-setup.md) | L’accord VPN, les étapes de configuration, le VPN permanent, l’accès facultatif aux données d’utilisation |
| [Bloquer des applis](./caging-apps.md) | La liste, les filtres, les actions groupées, la page d’une appli, les icônes, les applis masquées |
| [Profils](./profiles.md) | Les groupes d’applis nommés et la façon dont l’activation se combine avec la sélection en cours |
| [Cage Packs](./cage-packs.md) | Publier, importer, signaler et bloquer des profils partagés |
| [Horaires et accès temporaires](./schedules-and-day-passes.md) | Les plages régulières, la nuit et le changement d’heure, les accès temporaires, la pause générale |
| [Widgets et bouton des réglages rapides](./widgets-and-tile.md) | Les commandes en dehors de l’appli |
| [Appels indésirables](./spam-calls.md) | Bloquez un numéro, tous ceux qui commencent pareil, des pays entiers ou les numéros masqués sur Android 10 et plus, et signalez-les pour que cela compte pour tous |
| [Verrouillage et applis masquées](./app-lock-and-hidden-apps.md) | Protégez une appli par un code PIN ou votre empreinte, ou masquez-la de l’écran d’accueil et de la recherche. Que faire si vous oubliez le code PIN ou retirez NetCage |
| [Applis préinstallées](./preinstalled-apps.md) | Désactivez ou retirez sans ordinateur les applis livrées avec votre téléphone : celles que NetCage autorise, comment les rétablir et la place gagnée |
| [Moins de pub, pas de nouvelles applis](./fewer-ads-and-no-new-apps.md) | Empêchez quiconque d’installer des applis sur votre téléphone et voyez moins de publicités grâce à AdGuard DNS : comment activer chacun, et ses limites |
| [Écran allumé](./keep-the-screen-on.md) | Empêchez l’écran de s’éteindre pendant une heure, quatre heures, en charge ou jusqu’à l’arrêt, partout ou dans certaines applis, avec un seuil de batterie |
| [Messages](./messages.md) | Copiez les SMS de votre téléphone Android sur votre compte NetCage et lisez-les sur le site, codes compris. Ils sont chiffrés sur le téléphone ; vous seul les ouvrez |
| [Assistance, sauvegarde et compte](./account-and-sync.md) | La connexion Google facultative, la sauvegarde, les réponses privées de l’assistance et la suppression |
| [Paramètres et données](./settings-and-data.md) | Exporter et importer une configuration, le journal des événements, l’apparence, ce qui n’est pas synchronisé |
| [Confidentialité](./privacy.md) | Ce que le VPN peut voir, ce que transportent les connexions de NetCage, chaque destinataire |
| [Limites](./limitations.md) | Un VPN à la fois, le blocage par identifiant, les liens ouverts ailleurs, le cache, le DNS, le root |
| [Forfaits, Family et parrainage](./plans-and-family.md) | Les limites et les prix de Gratuit, Plus et Family |
| [Mises à jour](./app-updates.md) | Installer un nouvel APK par-dessus l’ancien, les mises à jour obligatoires |
| [Demander à NetCage et Parler](./ask-and-speak.md) | Ce que lit l’assistant, les questions par jour, les demandes dictées |
| [Venir d’un autre pare-feu](./compare/index.md) | Onze autres applis Android, avec des faits datés et la façon de changer |
| [FAQ](./faq.md) | Des réponses directes aux questions que tout cela soulève |
| [Journal des versions](./changelog.md) | Les notes de chaque version |
