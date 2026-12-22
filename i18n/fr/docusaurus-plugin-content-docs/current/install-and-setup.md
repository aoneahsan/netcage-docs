---
title: "Installer et configurer NetCage"
sidebar_label: "Installation et configuration"
description: "Premier lancement, accord VPN, carte Terminer la configuration, VPN permanent, batterie, notifications, accès facultatif aux données d’utilisation et horaires."
sidebar_position: 3
tags: [setup, permissions, always-on-vpn]
---

NetCage demande **Android 8.0 ou une version ultérieure**. Il n’a pas besoin de root, ni d’un ordinateur.

## Comment installer NetCage ? {/* #how-do-i-install-netcage */}

Téléchargez l’APK Android signé depuis le [site de NetCage](https://netcage.aoneahsan.com/download). Avant de l’ouvrir, comparez le SHA-256 du fichier à la valeur de la page d’accueil. Android peut vous demander d’autoriser les installations depuis le navigateur ou le gestionnaire de fichiers que vous avez utilisé. NetCage demande Android 8.0 ou une version ultérieure.

## Comment configurer NetCage pour la première fois ? {/* #how-do-i-set-up-netcage-for-the-first-time */}

Pour configurer NetCage, choisissez une appli, lisez l’explication sur le VPN, donnez l’accord VPN d’Android et gardez la notification du service disponible tant que le blocage est actif.

La liste des applis est le premier écran. C’est aussi l’écran d’accueil, où un avis intitulé **NetCage mesure son utilisation** signale une fois que la mesure d’utilisation et les rapports de plantage sont actifs dès le premier lancement. Avant d’accorder quoi que ce soit, vous pouvez parcourir les applis activées et installées qui peuvent utiliser Internet, y compris celles qui tournent en arrière-plan ou n’ont pas d’icône de lancement. Les applis système n’apparaissent que si **Afficher les applis système** est activé.

En haut se trouve une carte **Commencer en un geste** (*NetCage a besoin de l’emplacement VPN d’Android*) avec un bouton **Accorder l’autorisation**. Le toucher affiche d’abord l’explication de NetCage lui-même :

> NetCage utilise l’emplacement VPN d’Android
>
> Seules les applis d’un UID Android bloqué entrent dans le tunnel de NetCage ; les applis hors de ces UID se connectent. NetCage examine les champs d’en-tête IP et de transport pour adresser un refus local, sans inspecter les contenus ni les noms d’hôte. Ce trafic n’est ni journalisé ni transmis. Sans l’accord VPN d’Android, le blocage ne peut pas démarrer.

Choisissez **Continuer** et la demande d’accord VPN d’Android apparaît. Cette fenêtre est celle du système, pas de NetCage ; c’est là qu’Android vous dit que l’appli peut surveiller le trafic réseau, l’avertissement qu’il affiche pour toutes les applis VPN. Choisissez **Pas maintenant** et rien n’est demandé : vous pouvez revenir à la carte quand vous voulez.

L’explication ne s’affiche qu’une fois. Quand vous l’avez acceptée, la demande d’accord s’ouvre directement.

## Que reste-t-il à configurer ? {/* #what-setup-is-still-required */}

Une fois l’autorisation VPN accordée, une carte **Terminer la configuration** apparaît en haut de la liste tant qu’une autorisation utile manque. Elle n’énumère que les étapes réellement ouvertes et propose :

- **Toutes les étapes** : ouvre l’écran de configuration complet.
- **Pas maintenant** : met la carte en veille. Elle retient quelles étapes étaient ouvertes quand vous l’avez écartée.

L’écran complet est **Paramètres › Avancé › Configuration et autorisations**. Il relit chaque autorisation dans le système à chaque ouverture : si vous changez quelque chose dans les paramètres d’Android puis revenez, vous voyez l’état réel et non une réponse gardée en mémoire.

## Quelles étapes de configuration suivre ? {/* #which-setup-steps-should-i-complete */}

L’écran les présente dans cet ordre. Les étapes qui ne concernent pas votre version d’Android ne sont pas affichées.

### Pourquoi NetCage a-t-il besoin de l’autorisation VPN ? {/* #why-does-netcage-need-vpn-permission */}

Seules les applis d’un UID Android bloqué entrent dans le tunnel de NetCage ; les applis hors de ces UID se connectent. NetCage examine les champs d’en-tête IP et de transport pour adresser un refus local, sans inspecter les contenus ni les noms d’hôte. Ce trafic n’est ni journalisé ni transmis. Sans l’accord VPN d’Android, le blocage ne peut pas démarrer.

Android décrit cet accord et le routage par application dans son [guide VPN pour développeurs](https://developer.android.com/develop/connectivity/vpn).

Obligatoire. Rien ne peut être bloqué sans elle.

### Comment garder le blocage actif en arrière-plan ? {/* #how-do-i-keep-the-cage-active-in-the-background */}

*Autorisez NetCage à utiliser la batterie sans restriction, pour qu’Android risque moins d’arrêter le blocage en arrière-plan.*

Vivement recommandé. Sans cela, Android peut arrêter le service, et le blocage tombe sans rien dire. **Ouvrir les paramètres de l’appli** affiche les infos de NetCage : choisissez Batterie, puis l’utilisation sans restriction. Sur Xiaomi, l’option s’appelle « Aucune restriction ». L’exemption Doze d’Android, distincte, est facultative.

### Pourquoi Android affiche-t-il une notification VPN permanente ? {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android exige que le VPN de NetCage tourne comme service de premier plan tant que le blocage est actif. L’appli déclare `systemExempted`, le type de service de premier plan prévu pour ce `VpnService` configuré ; elle ne déclare pas `specialUse`. La déclaration du type ne suffit pas, à elle seule, à garder le service en marche ni à rendre son avis visible.

À partir d’Android 13, autorisez les notifications pour que l’avis du VPN actif et ses actions **Pause 15 min** et **Arrêter** restent visibles. Après une mise en pause, l’avis propose **Reprendre** et **Arrêter**. Si Android arrête le service de premier plan, chaque appli choisie retrouve sa route réseau normale jusqu’à ce que vous relanciez le blocage, à condition que le réglage **Bloquer les connexions sans VPN** d’Android reste désactivé.

Android présente `systemExempted` et ses conditions dans la [référence des types de services de premier plan](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

### Comment activer le VPN permanent ? {/* #how-do-i-turn-on-always-on-vpn */}

C’est le mécanisme de persistance qui vaut la peine d’être configuré : il rétablit le blocage au démarrage, avant le lancement de vos applis.

```text
Paramètres › Réseau › VPN › ⚙ à côté de NetCage › VPN permanent
```

L’écran de configuration a un bouton **Ouvrir les paramètres VPN** qui vous y emmène.

:::warning[Laissez « Bloquer les connexions sans VPN » désactivé]
Cet interrupteur dit à Android de rejeter tout trafic qui ne passe pas par le VPN. Le tunnel de NetCage ne transporte **que les UID Android bloqués** : l’activer couperait donc toutes les applis hors de ces UID, l’exact contraire de ce à quoi sert NetCage.
:::

Android n’offre à une appli aucun moyen de lire si le VPN permanent est activé. NetCage ne marque donc jamais cette étape comme terminée et ne vous relance jamais à son sujet.

## Les horaires demandent-ils une autorisation d’alarme ? {/* #do-schedules-need-a-timing-permission */}

Non. NetCage n’a pas l’autorisation des alarmes exactes : la configuration n’a donc aucune étape à ce sujet, et il n’y a rien à accorder.

Quelques minutes avant qu’un horaire ou un accès temporaire ne change le blocage, une alarme réveille NetCage et un court service de premier plan fait le changement avec son propre minuteur. Sans l’exemption de batterie ci-dessus, Android peut refuser de démarrer ce service depuis l’arrière-plan. Une alarme ordinaire fait alors le changement à sa place, peut-être plus tard que la minute choisie.

[Ce qui se passe au changement](./schedules-and-day-passes.md#what-happens-at-a-boundary) déroule toute la suite.

## Comment afficher les totaux de données du téléphone ? {/* #how-do-i-show-on-device-data-totals */}

**Paramètres › Avancé › Accorder l’accès aux données d’utilisation pour les totaux.**

Cela débloque les chiffres **Données utilisées** de chaque appli sur sa page, et le tri « Données utilisées (7 jours) ». L’accès s’accorde dans les paramètres d’Android : il n’y a donc pas de fenêtre pour cela dans l’appli.

Le blocage n’en dépend jamais. Le refuser ne change rien, sauf que les totaux ne s’affichent pas.

## Comment démarrer le blocage avec le téléphone ? {/* #how-do-i-start-the-cage-with-the-phone */}

**Paramètres › Comportement › Lancer au démarrage** rétablit le blocage après un redémarrage. Avec le VPN permanent en plus, le blocage est en place avant que vos applis n’aient l’occasion d’atteindre le réseau.

## Que configurer ensuite ? {/* #what-should-i-set-up-next */}

- [Bloquer des applis](./caging-apps.md) : la liste, les filtres, les actions groupées et les icônes.
- [Widgets et bouton des réglages rapides](./widgets-and-tile.md) : tout piloter sans ouvrir l’appli.
