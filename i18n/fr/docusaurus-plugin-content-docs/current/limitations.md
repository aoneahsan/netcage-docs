---
title: "Les limites de NetCage, et leurs raisons"
sidebar_label: "Limites"
description: "Ce que NetCage ne peut pas faire et pourquoi : un VPN à la fois, blocage par UID Android, liens ouverts ailleurs, contenu en cache, DNS, moteur root expérimental."
sidebar_position: 11
tags: [limitations, troubleshooting]
---

Ce sont des propriétés de la méthode, pas des bugs. La plupart découlent directement de [Comment ça marche](./how-it-works.md), et aucune ne peut être contournée dans NetCage.

## Pourquoi un seul VPN peut-il fonctionner ? {/* #why-can-only-one-vpn-run */}

Android n’autorise qu’un VPN. Tant que NetCage est actif, vous ne pouvez pas en utiliser un autre, et connecter un autre VPN révoque NetCage.

Ce cas est traité et non caché : l’appli indique *Un autre VPN a pris la place. NetCage s’est arrêté. Android n’autorise qu’un seul VPN à la fois.* et ne réessaie pas en boucle.

## Pourquoi certaines applis sont-elles bloquées ensemble ? {/* #why-are-some-apps-caged-together */}

Le routage par application d’Android se fonde sur les identifiants d’utilisateur, pas sur les packages. Les applis installées sous un même identifiant sont donc bloquées ensemble, et rien ne permet de les séparer.

Dans ce cas, la page de l’appli nomme les autres, pour que vous voyiez exactement ce qui est touché.

## Pourquoi un lien ouvert ailleurs peut-il encore se connecter ? {/* #why-can-a-handoff-still-connect */}

Si une appli bloquée ouvre un lien dans un navigateur hors de l’UID Android bloqué, c’est ce navigateur qui charge la page, par sa route normale. Il en va de même pour tout ce qui est confié à une autre appli hors de l’UID bloqué.

## Pourquoi le contenu en cache reste-t-il visible ? {/* #why-does-cached-content-remain */}

Couper le réseau n’efface pas ce qu’une appli a déjà téléchargé. Une appli bloquée peut continuer à montrer des articles, des images ou un fil récupérés plus tôt.

## Pourquoi Android dit-il que le VPN n’a pas Internet ? {/* #why-does-android-say-the-vpn-has-no-internet */}

Android teste les réseaux VPN et peut l’indiquer. C’est exact : le tunnel n’a réellement pas Internet, car il n’y a rien à l’autre bout. L’avis est sans conséquence, et rien n’est cassé.

## Que devient le DNS ? {/* #what-happens-to-dns */}

NetCage ne définit aucun serveur DNS. Une appli bloquée peut hériter du résolveur du réseau par défaut, mais son paquet DNS entre dans le même tunnel et reçoit un refus local. NetCage ne lit ni ne journalise le nom d’hôte demandé par l’appli. Depuis la version 1.14.0, **Moins de publicités** peut faire interroger AdGuard DNS par Android, un service que nous ne gérons pas et qui refuse les serveurs publicitaires connus.

## Pourquoi les règles de réseau suivent-elles le réseau par défaut ? {/* #why-do-transport-rules-follow-the-default-network */}

« Bloquer en mobile seulement » se vérifie par rapport au **réseau par défaut du moment** d’Android. Une appli tierce ne peut pas voir quel réseau emprunte chaque socket : la règle est donc aussi précise qu’Android le permet à une appli, et ne porte pas sur chaque connexion.

## Le réseau du système peut-il contourner NetCage ? {/* #can-system-networking-bypass-netcage */}

Certains composants du système peuvent contourner un VPN tiers. Cela ne change rien à ce que fait NetCage : il bloque les applis ordinaires que vous choisissez, pas la plateforme.

## Pourquoi un total de données peut-il couvrir plusieurs applis ? {/* #why-can-data-totals-cover-several-apps */}

Les chiffres **Données utilisées** viennent de la comptabilité d’Android lui-même, tenue par identifiant d’utilisateur. Quand des applis en partagent un, le chiffre les couvre toutes, et la page de l’appli le dit.

L’accès aux données d’utilisation est facultatif ; le refuser ne change rien au blocage : vous ne voyez simplement pas les totaux.

## NetCage copie-t-il les discussions RCS ? {/* #does-netcage-copy-rcs-chats */}

NetCage copie uniquement les SMS. Les discussions RCS de Google Messages ne sont pas copiées.

## Quelles applis NetCage peut-il lister ? {/* #which-apps-can-netcage-list */}

La liste ne montre que les applis qui demandent l’autorisation `INTERNET` d’Android, et seulement celles qui peuvent réellement s’exécuter. Les applis désactivées, celles que Play a archivées automatiquement et NetCage lui-même n’y figurent jamais. Voir [Bloquer des applis](./caging-apps.md#what-appears-in-the-list).

## Pourquoi « Bloquer les connexions sans VPN » doit-il rester désactivé ? {/* #why-should-block-connections-without-vpn-stay-off */}

L’option **Bloquer les connexions sans VPN** d’Android rejetterait tout trafic hors du VPN. Comme le tunnel de NetCage ne transporte que les UID Android bloqués, l’activer coupe toutes les applis hors de ces UID. Laissez-la désactivée : voir [Installation et configuration](./install-and-setup.md#how-do-i-turn-on-always-on-vpn).

## Que faire si le blocage s’arrête ? {/* #what-should-i-do-if-the-cage-stops */}

Vérifiez si un autre VPN a pris l’emplacement, si Android a arrêté le service de premier plan, et si toutes les applis choisies ont en ce moment Internet ou sont en pause. Réglez la cause indiquée dans NetCage, puis relancez le blocage. Tant que son service VPN de premier plan est arrêté, les applis choisies utilisent leur route réseau normale, à condition que le réglage **Bloquer les connexions sans VPN** d’Android reste désactivé.

Les restrictions de batterie et les contrôles d’arrière-plan des fabricants peuvent arrêter le service. Autorisez la notification permanente, pensez à l’exemption de batterie, et utilisez le VPN permanent là où le téléphone le propose.

## Que veut dire le mode root expérimental ? {/* #what-does-experimental-root-mode-mean */}

NetCage contient un second moteur, qui écrit des règles de pare-feu directement sur un appareil rooté au lieu d’occuper l’emplacement VPN. Il est facultatif, sous **Paramètres › Moteur root**, et l’appli l’indique ainsi : *Expérimental : non vérifié sur un appareil rooté*.

Cette mention est à prendre au mot : **il n’a jamais tourné sur un appareil rooté**, car aucun n’était disponible pour le tester. La construction de ses commandes a des tests unitaires, ce qui n’est pas la même chose qu’une vérification. Le moteur VPN reste le choix par défaut pris en charge, et la solution de repli.

Si vous l’activez, deux choses sont à savoir, et l’appli dit les deux :

- NetCage ne demande jamais l’autorisation à `su` avant que vous ne touchiez **Vérifier l’accès root**.
- Les règles root vivent dans le noyau et ne partent pas avec l’appli. Avant de désinstaller, désactivez le mode root ou utilisez **Nettoyer les règles root**. Un redémarrage les efface aussi.
