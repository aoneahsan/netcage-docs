---
title: "Configurer NetCage et connaître ses limites"
description: "La première configuration de NetCage, le pare-feu pour Android, les guides les plus lus, garder le blocage actif la nuit et ce que NetCage ne peut pas faire."
slug: /
sidebar_position: 1
sidebar_label: "Vue d’ensemble"
tags: [overview, android, firewall]
last_update:
  date: 2026-12-22
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Quelle version ces pages décrivent-elles ?","acceptedAnswer":{"@type":"Answer","text":"NetCage 1.14.0, sorti le @@DATE_LONG_1_14_0@@. Le journal des versions indique ce que chacune a ajouté : vous pouvez donc savoir si un écran décrit ici est déjà sur votre téléphone."}},{"@type":"Question","name":"NetCage est-il sur Google Play ?","acceptedAnswer":{"@type":"Answer","text":"Non. C’est un APK signé, proposé sur le site de NetCage. Android peut vous demander d’autoriser les installations depuis le navigateur ou le gestionnaire de fichiers utilisé, et NetCage vous prévient lui-même quand une nouvelle version sort."}},{"@type":"Question","name":"Le blocage était arrêté ce matin. Où regarder ?","acceptedAnswer":{"@type":"Answer","text":"Vérifiez trois choses : si un autre VPN a pris l’emplacement, si les réglages de batterie ont arrêté NetCage en arrière-plan, et si toutes les applis choisies ont Internet ou un accès temporaire. Le journal des événements, dans Paramètres, dit laquelle c’était."}},{"@type":"Question","name":"Où mes règles sont-elles conservées ?","acceptedAnswer":{"@type":"Answer","text":"Sur le téléphone. Sans compte, elles ne vont nulle part ailleurs. Vous pouvez les exporter dans un fichier, ou vous connecter avec Google et garder des sauvegardes par versions. Importer un fichier remplace votre configuration ; les deux ne sont pas fusionnées."}},{"@type":"Question","name":"Puis-je essayer avec une appli et tout annuler ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Dès que vous lui rendez Internet, l’appli retrouve sa connexion normale, et rien n’a changé à l’intérieur. Si vous désinstallez NetCage, toutes les applis sont de nouveau en ligne."}},{"@type":"Question","name":"Et si ma question n’a pas de réponse ici ?","acceptedAnswer":{"@type":"Answer","text":"Demander à NetCage, sur l’écran Aide, cherche dans ces pages pour vous. Si elles n’en parlent pas, écrivez-nous depuis Paramètres › À propos › Obtenir de l’aide, ou par la page de contact du site. Une personne de l’équipe répond."}}]})}
  </script>
</head>

NetCage est un pare-feu par application pour Android qui refuse les connexions Wi-Fi et mobiles des applis que vous choisissez, pendant que le reste du téléphone reste en ligne. Ce site est son mode d’emploi.

**Obtenir l’appli :** [téléchargez l’APK signé](https://netcage.aoneahsan.com/download) pour Android 8.0 ou version ultérieure. Sans root, sans compte. Les [forfaits et tarifs](https://netcage.aoneahsan.com/pricing) sont sur le site, et [Obtenir NetCage](/apps) indique tous les endroits où l’appli est publiée.

Il y a sur votre téléphone une appli qui ne devrait pas être en ligne. Ces pages parlent de la suite : installer NetCage, retirer l’appli du réseau, l’y laisser, et savoir quand quelque chose peut encore passer.

NetCage fonctionne en occupant l’emplacement VPN d’Android, et la plupart des questions qui amènent ici partent de ce seul fait. C’est pour cela qu’Android vous parle d’un VPN alors que vous vouliez seulement bloquer un jeu. C’est pour cela que le téléphone peut dire que le VPN n’a pas accès à Internet, ce qui est vrai et sans conséquence. Et c’est pour cela que le VPN de votre travail et NetCage ne peuvent pas tourner en même temps. [Comment ça marche](./how-it-works.md) explique le tunnel, et [Limites](./limitations.md) dit ce qu’il ne peut pas atteindre.

Le reste dépend surtout de votre téléphone. Les réglages de batterie décident si le blocage sera encore actif demain matin, et un interrupteur d’Android, **Bloquer les connexions sans VPN**, couperait le réseau de toutes les applis que vous n’avez pas bloquées. [Installation et configuration](./install-and-setup.md) prend les deux dans l’ordre où le téléphone les demande.

Vous hésitez encore ? [Le site de NetCage](https://netcage.aoneahsan.com) montre l’appli elle-même. Si vous utilisez déjà un autre pare-feu, lisez d’abord [ce que vous gagneriez et perdriez à changer](./compare/index.md). Certaines personnes ont intérêt à rester où elles sont.

## Ce qu’il faut d’abord à votre téléphone {/* #what-your-phone-needs-first */}

NetCage demande très peu, et rien de ce qu’il demande n’est irréversible.

- **Android 8.0 ou version ultérieure.** Sans root et sans ordinateur. L’APK vient du site : Android vous demandera donc une fois si le navigateur ou le gestionnaire de fichiers utilisé peut installer des applis.
- **L’accord VPN d’Android.** C’est la seule autorisation sans laquelle le blocage ne peut pas fonctionner. Android affiche le même avertissement pour toutes les applis VPN ; NetCage explique d’abord ce qu’il fait de l’emplacement.
- **Les notifications, à partir d’Android 13.** Android exige un avis permanent tant que le blocage est actif. Si les notifications sont autorisées, cet avis propose **Pause 15 min** et **Arrêter** ; sinon, le service figure toujours dans la liste des applis actives d’Android.
- **L’exemption de batterie.** Elle n’est pas obligatoire, mais c’est elle qui garde le blocage actif la nuit sur la plupart des téléphones.
- **L’accès aux données d’utilisation, si vous voulez des totaux.** Il active les chiffres **Données utilisées** de chaque appli et rien d’autre. Le blocage n’en dépend jamais.

Les horaires n’ont besoin d’aucune autorisation d’alarme. NetCage n’a pas l’autorisation des alarmes exactes, il n’y a donc aucune étape pour cela, et le [guide de configuration](./install-and-setup.md#do-schedules-need-a-timing-permission) explique comment il tient l’heure sans elle.

## Commencez ici {/* #start-here */}

1. [Installez l’APK](./install-and-setup.md#how-do-i-install-netcage). Comparez son SHA-256 à la valeur de la page d’accueil du site avant de l’ouvrir.
2. [Donnez à NetCage l’emplacement VPN](./install-and-setup.md#why-does-netcage-need-vpn-permission). NetCage s’explique d’abord, puis Android demande. Rien ne peut être bloqué tant que vous n’avez pas accepté.
3. [Coupez Internet à une appli](./caging-apps.md#how-do-i-cage-one-app) avec l’interrupteur de sa ligne, puis ouvrez-la. Elle devrait dire qu’elle n’a pas Internet.
4. [Exemptez NetCage de l’optimisation de la batterie](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background), pour qu’Android risque moins d’arrêter le blocage pendant votre sommeil.
5. [Activez le VPN permanent](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) si le blocage doit revenir de lui-même après un redémarrage. Laissez désactivé l’interrupteur juste en dessous.

## Guides les plus lus {/* #popular-guides */}

- [Bloquer une appli en données mobiles mais pas en Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule) : une règle par réseau, à régler depuis la page de l’appli.
- [Couper Internet à tous les navigateurs ou à tous les jeux d’un coup](./caging-apps.md#how-do-i-cage-or-release-several-apps) : filtrez la liste, puis coupez Internet à ce qui est affiché, avec possibilité d’annuler.
- [Bloquer selon l’heure](./schedules-and-day-passes.md) : le soir, aux heures de cours ou la nuit, et ce qui se passe au changement d’heure.
- [Laisser sortir une appli dix minutes](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) : un accès temporaire qui se termine tout seul.
- [Enregistrer un groupe d’applis comme profil](./profiles.md) : travail, voyage ou études, activé en une fois.
- [Piloter le blocage depuis le volet des notifications](./widgets-and-tile.md) : le bouton des réglages rapides et le widget de l’écran d’accueil.
- [Appels indésirables](./spam-calls.md) : Bloquez un numéro, tous ceux qui commencent pareil, des pays entiers ou les numéros masqués sur Android 10 et plus, et signalez-les pour que cela compte pour tous.
- [Verrouillage et applis masquées](./app-lock-and-hidden-apps.md) : Protégez une appli par un code PIN ou votre empreinte, ou masquez-la de l’écran d’accueil et de la recherche. Que faire si vous oubliez le code PIN ou retirez NetCage.
- [Applis préinstallées](./preinstalled-apps.md) : Désactivez ou retirez sans ordinateur les applis livrées avec votre téléphone : celles que NetCage autorise, comment les rétablir et la place gagnée.
- [Moins de pub, pas de nouvelles applis](./fewer-ads-and-no-new-apps.md) : Empêchez quiconque d’installer des applis sur votre téléphone et voyez moins de publicités grâce à AdGuard DNS : comment activer chacun, et ses limites.
- [Écran allumé](./keep-the-screen-on.md) : Empêchez l’écran de s’éteindre pendant une heure, quatre heures, en charge ou jusqu’à l’arrêt, partout ou dans certaines applis, avec un seuil de batterie.
- [Messages](./messages.md) : Copiez les SMS de votre téléphone Android sur votre compte NetCage et lisez-les sur le site, codes compris. Ils sont chiffrés sur le téléphone ; vous seul les ouvrez.
- [Envoyer votre configuration à quelqu’un](./cage-packs.md) : un Cage Pack arrive désactivé, pour qu’on puisse le regarder avant de s’en servir.
- [Passer à un nouveau téléphone](./account-and-sync.md#how-does-backup-work) : une sauvegarde facultative avec la connexion Google, ou un fichier que vous transportez vous-même.
- [Installer une mise à jour](./app-updates.md) : aucune boutique ne le fait pour vous, alors voici comment, et pourquoi Android peut refuser un fichier.
- [Voir ce qu’ajoutent Plus et Family](./plans-and-family.md) : limites et prix côte à côte. Le pare-feu est le même dans les trois.
- [Lire ce qui quitte votre téléphone](./privacy.md) : chaque prestataire, ce qu’il reçoit et ce qui le déclenche.

## Quatre idées qui expliquent presque tout NetCage {/* #four-ideas-that-explain-most-of-netcage */}

Presque toutes les surprises qu’on nous signale tiennent à l’une de ces idées. Lisez-les une fois et le reste du mode d’emploi ira plus vite.

### Le blocage est un tunnel qui ne mène nulle part {/* #the-cage-is-a-tunnel-that-goes-nowhere */}

NetCage occupe l’emplacement VPN d’Android et construit un tunnel qui s’arrête sur le téléphone. Android y dirige les applis que vous avez bloquées, et NetCage répond à chaque tentative de connexion par un refus : une réinitialisation TCP ou un « port unreachable » ICMP quand il peut l’adresser, le silence sinon. Rien n’est transmis : il n’y a donc ni serveur, ni test de débit, ni pays à choisir. Les applis non bloquées n’entrent jamais dans le tunnel. Même la requête DNS d’une appli bloquée passe dans ce tunnel et reçoit le même refus ; NetCage ne définit aucun serveur DNS. [Comment ça marche](./how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) donne le détail.

### Android trie les applis par UID, pas par nom {/* #android-sorts-apps-by-uid-not-by-name */}

Android donne à chaque appli un identifiant d’utilisateur, et le routage VPN se fonde sur ces identifiants. La plupart des applis ont le leur. Quelques-unes en partagent un, en général parce que la même entreprise les a créées, et Android ne peut pas les séparer. Bloquez-en une, et celles qui partagent son identifiant sont bloquées avec elle. [Pourquoi certaines applis sont-elles bloquées ensemble ?](./caging-apps.md#why-are-some-apps-caged-together) montre comment les reconnaître.

### Les horaires ne font qu’ajouter {/* #schedules-only-ever-add */}

Vous pouvez couper Internet à une appli à la main, par un profil ou selon un horaire. Tout cela s’additionne. Deux horaires qui se chevauchent gardent l’appli bloquée pendant toute la durée des deux, et la fin d’un horaire ne rend jamais Internet à une appli que vous avez bloquée à la main. Trois choses seulement laissent sortir une appli bloquée : vous lui rendez Internet, un [accès temporaire](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) est en cours, ou vous mettez tout en pause avec **Pause 15 min** ou l’interrupteur général. Une pause laisse chaque sélection exactement comme elle était. [Comment les horaires se combinent-ils ?](./schedules-and-day-passes.md#how-do-schedules-combine) déroule un exemple.

### Une règle de réseau suit le réseau par défaut du téléphone {/* #a-network-rule-follows-the-phones-default-network */}

« Bloquer en mobile seulement » se vérifie par rapport au réseau qu’Android utilise par défaut à cet instant. Une appli ne peut pas voir quel réseau emprunte chaque connexion d’une autre : la règle change donc quand le téléphone passe du Wi-Fi aux données mobiles, et non connexion par connexion. [Limites](./limitations.md#why-do-transport-rules-follow-the-default-network) explique pourquoi.

## Votre première semaine, une étape par jour {/* #your-first-week-a-step-a-day */}

La configuration met le blocage en route. Voici l’ordre dans lequel nous apprendrions le reste : une petite chose par jour, pour que chaque commande ait une journée pour faire ses preuves avant la suivante.

1. **Coupez Internet à une appli et regardez le journal.** Choisissez une appli que vous utilisez peu, ouvrez-la, puis ouvrez le [journal des événements](./settings-and-data.md#how-do-i-read-the-event-log). Vous y verrez le blocage démarrer et l’appli bloquée. Le journal reste sur le téléphone et n’est jamais envoyé.
2. **Séparez une appli par réseau.** Ouvrez la page d’une appli et fermez seulement sa route mobile. Coupez puis rallumez le Wi-Fi et regardez la règle suivre le réseau par défaut.
3. **Créez un profil.** Groupez les applis qui vont ensemble, comme toutes celles dont vous ne voulez pas au travail, et [appliquez-les en une fois](./profiles.md#how-do-i-activate-a-profile).
4. **Donnez un horaire au profil.** Ajoutez les jours et les heures. Peu avant un changement, Android peut afficher une notification silencieuse qui dit *Touchez pour gérer* : c’est NetCage qui se réveille en avance pour que le changement tombe à l’heure. [Ce qui se passe au changement](./schedules-and-day-passes.md#what-happens-at-a-boundary) explique ces réveils.
5. **Accordez un accès temporaire.** Sur la page d’une appli bloquée, choisissez 5 min, 15 min, 1 h ou une durée à vous, jusqu’à 720 minutes. La ligne indique quand le blocage reprend, et **Annuler** y met fin plus tôt.
6. **Gardez l’interrupteur à portée de main.** Ajoutez le [bouton des réglages rapides](./widgets-and-tile.md#how-do-i-add-the-quick-settings-tile) pour l’interrupteur général, ou épinglez quelques applis au widget de l’écran d’accueil.
7. **Gardez une copie.** [Exportez votre configuration](./settings-and-data.md#how-do-i-export-a-configuration) dans un fichier, ou connectez-vous avec Google et laissez la [sauvegarde](./account-and-sync.md#how-does-backup-work) garder des versions pour vous.

## Quand quelque chose ne va pas {/* #when-something-isnt-right */}

Partez de ce que vous voyez. Chaque ligne renvoie à la page qui en parle.

| Ce que vous voyez | La cause habituelle | À lire |
| --- | --- | --- |
| Android dit que le VPN n’a pas accès à Internet | C’est le tunnel qui fait son travail : il n’a volontairement aucun réseau distant | [Limites](./limitations.md#why-does-android-say-the-vpn-has-no-internet) |
| Le blocage était arrêté au matin | Les réglages de batterie ont arrêté le service, ou le téléphone a redémarré sans Lancer au démarrage | [Garder le blocage actif](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) |
| NetCage indique que l’autorisation a été retirée | Un autre VPN a pris l’emplacement | [Un VPN à la fois](./limitations.md#why-can-only-one-vpn-run) |
| Une appli bloquée affiche encore son fil | Elle montre ce qu’elle avait déjà enregistré | [Contenu en cache](./limitations.md#why-does-cached-content-remain) |
| Un lien d’une appli bloquée s’est ouvert quand même | Le navigateur l’a chargé par sa propre route | [Passages de relais](./limitations.md#why-can-a-handoff-still-connect) |
| Deux applis sont hors ligne alors que vous en avez bloqué une | Elles partagent un UID Android | [Bloquées ensemble](./caging-apps.md#why-are-some-apps-caged-together) |
| Une appli n’est pas dans la liste | C’est une appli système, elle est désactivée ou archivée, ou elle ne demande jamais Internet | [Ce qui figure dans la liste](./caging-apps.md#what-appears-in-the-list) |
| Toutes les applis ont perdu leur connexion | **Bloquer les connexions sans VPN**, d’Android, est activé | [Laissez-le désactivé](./limitations.md#why-should-block-connections-without-vpn-stay-off) |
| Android n’installe pas la nouvelle version | Le fichier n’était pas signé avec la clé de NetCage | [Mises à jour](./app-updates.md#why-does-android-refuse-the-new-version) |
| Le lien d’un Cage Pack le dit indisponible | Son éditeur l’a retiré, il est en cours d’examen, ou le compte de l’éditeur n’existe plus | [Cage Packs](./cage-packs.md#why-is-a-cage-pack-unavailable) |
| Vous avez perdu le téléphone qui contient votre application d’authentification | Utilisez un code de secours | [Connexion en deux étapes](./two-step-sign-in.md#what-if-i-lose-my-phone) |

Si rien de tout cela ne correspond, [Limites](./limitations.md#what-should-i-do-if-the-cage-stops) donne les trois vérifications à faire chaque fois que le blocage s’arrête.

## Où se trouve quoi dans l’appli {/* #where-things-live-in-the-app */}

Les noms de menus sont ceux que l’appli affiche. Les paramètres d’Android lui-même varient un peu d’un fabricant à l’autre.

| Pour faire ceci | Ouvrez |
| --- | --- |
| Terminer les autorisations demandées à la configuration | **Paramètres › Avancé › Configuration et autorisations** |
| Afficher les applis système dans la liste | **Paramètres › Comportement › Afficher les applis système** |
| Rétablir le blocage après un redémarrage | **Paramètres › Comportement › Lancer au démarrage** |
| Changer la durée proposée au départ pour un accès temporaire à votre mesure | **Paramètres › Comportement › Durée d’accès temporaire par défaut** |
| Faire revenir une appli masquée | **Paramètres › Données › Applis masquées** |
| Supprimer les règles d’applis que ce téléphone n’a plus | **Paramètres › Données › Règles d’applis absentes** |
| Débloquer l’éditeur d’un Cage Pack | **Paramètres › Données › Éditeurs bloqués** |
| Choisir l’aspect des icônes des applis | **Paramètres › Apparence › Icônes des applis** |
| Se connecter, ou rétablir une sauvegarde plus ancienne | **Paramètres › Compte**, puis **Versions de sauvegarde** |
| Voir les Cage Packs que vous avez publiés | **Paramètres › Compte › Vos Cage Packs** |
| Inviter quelqu’un dans Family | **Paramètres › Compte › Family** |
| Activer la connexion en deux étapes | **Paramètres › Compte › Sécurité** |
| Supprimer le compte en ligne | **Paramètres › Compte › Supprimer le compte** |
| Écrire à l’équipe | **Paramètres › À propos › Obtenir de l’aide** |
| Essayer le moteur root expérimental | **Paramètres › Moteur root** |

L’interrupteur VPN permanent d’Android se trouve dans les paramètres du téléphone, en général sous **Réseau et Internet › VPN**, derrière la roue dentée à côté de NetCage. [Installation et configuration](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) donne le chemin complet.

## Passer à un nouveau téléphone {/* #moving-to-a-new-phone */}

Il y a deux façons d’emporter une configuration, et elles conviennent à des personnes différentes.

**Un fichier que vous transportez vous-même.** Sur l’ancien téléphone, [exportez la configuration](./settings-and-data.md#how-do-i-export-a-configuration). Sur le nouveau, installez NetCage, accordez l’emplacement VPN, puis [importez le fichier](./settings-and-data.md#how-do-i-import-a-configuration). Aucun compte n’intervient. L’import remplace ce que contenait le nouveau téléphone, et il est vérifié d’abord : un fichier issu d’un NetCage plus récent, ou rendu invalide par une modification, est refusé en entier plutôt qu’appliqué à moitié. Si l’appli se ferme en plein milieu, elle termine le travail à sa prochaine ouverture, avant que quoi que ce soit ne lise vos règles.

**La sauvegarde avec la connexion Google.** Activez **Synchroniser cet appareil** et NetCage garde des versions de vos règles, profils, horaires, préférences, applis masquées et épinglées, et références d’icônes personnalisées. Connectez-vous sur le nouveau téléphone : NetCage demande quelle configuration garder, **Garder celle du compte** ou **Garder celle du téléphone**, et ne remplace rien avant votre choix. Les [versions de sauvegarde](./account-and-sync.md#how-do-i-restore-an-earlier-backup) permettent de revenir à une copie plus ancienne.

Dans les deux cas, deux choses restent derrière : un accès temporaire en cours et une pause en cours. Ce sont des échéances liées à l’horloge de l’ancien téléphone, elles ne voyagent donc pas. Et une appli absente du nouveau téléphone garde sa règle sous **Paramètres › Données › Règles d’applis absentes** jusqu’à ce que vous l’installiez ou supprimiez la règle.

## Ce qui reste sur le téléphone {/* #what-stays-on-the-phone */}

Vos règles, vos profils, vos horaires et le journal des événements vivent sur le téléphone. Sans connexion à un compte, rien de tout cela ne va ailleurs, sauf si vous exportez vous-même un fichier. La connexion avec Google ajoute des sauvegardes par versions, les réponses de l’assistance, des icônes personnalisées enregistrées et la possibilité de publier un Cage Pack ; chacune conserve ce qu’il lui faut et rien de plus. Le blocage lui-même ne lit que les champs d’en-tête nécessaires pour construire un refus, ne garde aucune trace de ce qu’une appli bloquée a essayé d’atteindre et ne voit jamais les applis que vous avez laissées en ligne.

Une chose fonctionne avec ou sans compte : la mesure d’utilisation et les rapports de plantage sont actifs dès la première ouverture, et NetCage le dit une fois. Ils ne reçoivent ni noms de packages, ni noms de profils, ni textes de recherche. [Confidentialité](./privacy.md#which-providers-can-receive-data) nomme chaque prestataire et ce qu’il reçoit.

## Les forfaits, en bref {/* #plans-briefly */}

Gratuit, Plus et Family utilisent le même pare-feu. Le blocage, les profils, les horaires, les accès temporaires, le widget, le bouton des réglages rapides et le journal des événements ne demandent ni forfait ni compte. Ce qui change, c’est la place dont votre compte dispose en ligne : le nombre de versions de sauvegarde gardées, d’icônes personnalisées et de Cage Packs publiés, et le nombre de questions à NetCage par jour. [Forfaits, Family et parrainage](./plans-and-family.md) présente les chiffres côte à côte, et la [page des tarifs](https://netcage.aoneahsan.com/pricing) du site est l’endroit où en choisir un.

## Si vous venez d’une autre appli {/* #coming-from-another-app */}

Si un autre pare-feu ou filtre est déjà sur votre téléphone, lisez sa page avant de changer. Chacune dit ce que vous garderiez, ce que vous perdriez et quand il vaut mieux ne pas bouger. N’oubliez pas qu’une seule de ces applis peut occuper l’emplacement VPN à la fois.

- Pare-feu par application : [NetGuard](./compare/netguard.md), [Firewall No Root](./compare/firewall-no-root.md) et [Karma Firewall](./compare/karma-firewall.md).
- Pare-feu qui apportent autre chose en plus : [Rethink](./compare/rethinkdns.md), [InviZible Pro](./compare/invizible-pro.md) et [TrackerControl](./compare/trackercontrol.md).
- Filtres qui agissent à l’intérieur des applis, ce que NetCage ne fait pas : [Blokada](./compare/blokada.md) et [AdGuard](./compare/adguard-android.md).
- Applis faites d’abord pour observer le trafic, le blocage venant ensuite : [GlassWire](./compare/glasswire.md) et [PCAPdroid](./compare/pcapdroid.md).
- Un pare-feu root : [AFWall+](./compare/afwall-plus.md), qui laisse l’emplacement VPN libre.

## Dix langues {/* #ten-languages */}

Le globe en haut de ces pages ouvre la même page en anglais, chinois simplifié, hindi, espagnol, arabe, français, portugais du Brésil, russe, japonais ou ourdou. Le [site de NetCage](https://netcage.aoneahsan.com) propose les dix mêmes. L’appli Android aussi, à partir de la version 1.7.0 : touchez le globe, ou ouvrez **Paramètres** et choisissez **Langue**. Les versions précédentes de l’appli sont en anglais.

## Garder NetCage à jour {/* #keeping-netcage-up-to-date */}

NetCage ne s’installe pas depuis une boutique, aucune boutique ne le met donc à jour. L’appli vérifie pour vous et vous prévient quand une version plus récente est sortie ; vous téléchargez le nouvel APK sur le site et l’installez par-dessus l’ancien, sans perdre votre configuration. Depuis la 1.5.0, de petites corrections de texte arrivent aussi sous forme de fichiers signés, pris en compte à l’ouverture suivante de NetCage. Tout ce qui ajoute une fonction ou une autorisation passe toujours par un nouvel APK. Comparez le SHA-256 de chaque téléchargement à la valeur de la page d’accueil du site, comme la première fois. [Mises à jour](./app-updates.md) décrit les étapes, et le [journal des versions](./changelog.md) dit ce que chacune a changé.

## Les mots de ces pages {/* #words-these-pages-use */}

| Mot | Ce qu’il veut dire ici |
| --- | --- |
| Internet bloqué | Les nouvelles connexions de l’appli sont refusées, sur les réseaux que nomme sa règle. |
| Internet autorisé | L’appli a retrouvé sa route normale. Rien n’a changé à l’intérieur. |
| Interrupteur général | Démarre ou arrête tout le blocage, dans l’appli ou depuis le bouton des réglages rapides, sans toucher à aucune sélection. |
| Profil | Un groupe d’applis qui porte un nom, appliqué et retiré ensemble. |
| Horaire | Des jours et des heures où un profil ou une appli est bloqué automatiquement. |
| Accès temporaire | Internet pour un temps, pour une appli bloquée, de 1 à 720 minutes. |
| Pause 15 min | L’action de la notification du blocage qui suspend tous les blocages pendant quinze minutes. |
| Cage Pack | Un profil publié sous forme de lien ; il arrive désactivé. |
| UID | L’identifiant d’utilisateur qu’Android donne à une appli. Le routage se fonde sur les UID, d’où les applis bloquées ensemble. |
| Moteur | Ce qui applique un blocage : le moteur VPN par défaut, ou le moteur root expérimental. |
| Journal des événements | La trace, sur le téléphone, de ce qu’a fait le blocage. Elle n’est jamais envoyée. |
| Fichiers de texte | Des mises à jour de texte signées, depuis la 1.5.0, qui changent les mots sans nouvel APK. |

## Obtenir une réponse {/* #getting-an-answer */}

**Demander à NetCage**, sur l’écran Aide de l’appli et sur la page Aide du site, répond à partir de ces pages et donne le lien de celles qui ont servi. Seule votre question est envoyée, jamais les détails de votre téléphone : la réponse peut donc dire comment se comporte un horaire, mais pas pourquoi le vôtre s’est arrêté à trois heures ; cela, le journal des événements le sait. Quand les pages ne traitent pas un sujet, [Demander à NetCage et Parler](./ask-and-speak.md) explique comment joindre une personne, par écrit ou en dictant une demande sur le site. Si vous préférez interroger un assistant que vous utilisez déjà, donnez-lui [la page pour les agents](./for-agents.md), qui expose les faits simplement et dresse la liste des affirmations fausses sur NetCage.

Quand vous écrivez à l’équipe, trois détails évitent un aller-retour : ce que vous attendiez du blocage, ce que montre le journal des événements autour de cette heure, et la marque et la version d’Android de votre téléphone. Inutile de citer les applis que vous avez bloquées. Si votre dernière synchronisation a échoué, l’appli joint d’elle-même les quelques données de diagnostic nécessaires, et les noms des applis bloquées n’en font jamais partie.

## Les premières questions {/* #questions-people-ask-first */}

### Quelle version ces pages décrivent-elles ? {/* #which-version-do-these-pages-describe */}

NetCage 1.14.0, sorti le @@DATE_LONG_1_14_0@@. Le journal des versions indique ce que chacune a ajouté : vous pouvez donc savoir si un écran décrit ici est déjà sur votre téléphone.

### NetCage est-il sur Google Play ? {/* #is-netcage-on-google-play */}

Non. C’est un APK signé, proposé sur le site de NetCage. Android peut vous demander d’autoriser les installations depuis le navigateur ou le gestionnaire de fichiers utilisé, et NetCage vous prévient lui-même quand une nouvelle version sort.

### Le blocage était arrêté ce matin. Où regarder ? {/* #the-cage-was-off-this-morning-where-do-i-look */}

Vérifiez trois choses : si un autre VPN a pris l’emplacement, si les réglages de batterie ont arrêté NetCage en arrière-plan, et si toutes les applis choisies ont Internet ou un accès temporaire. Le journal des événements, dans Paramètres, dit laquelle c’était.

### Où mes règles sont-elles conservées ? {/* #where-are-my-rules-kept */}

Sur le téléphone. Sans compte, elles ne vont nulle part ailleurs. Vous pouvez les exporter dans un fichier, ou vous connecter avec Google et garder des sauvegardes par versions. Importer un fichier remplace votre configuration ; les deux ne sont pas fusionnées.

### Puis-je essayer avec une appli et tout annuler ? {/* #can-i-try-it-on-one-app-and-undo-everything */}

Oui. Dès que vous lui rendez Internet, l’appli retrouve sa connexion normale, et rien n’a changé à l’intérieur. Si vous désinstallez NetCage, toutes les applis sont de nouveau en ligne.

### Et si ma question n’a pas de réponse ici ? {/* #what-if-my-question-isnt-answered-here */}

Demander à NetCage, sur l’écran Aide, cherche dans ces pages pour vous. Si elles n’en parlent pas, écrivez-nous depuis Paramètres › À propos › Obtenir de l’aide, ou par la page de contact du site. Une personne de l’équipe répond.

---

NetCage est créé par [Ahsan Mahmood](https://aoneahsan.com) chez [Zaions](https://zaions.com), et [la page du projet NetCage](https://aoneahsan.com/projects/com.aoneahsan.netcage) raconte son histoire. Pourquoi il l’a créé, dates à l’appui, se lit sur [À propos du développeur](/about-developer). Nous faisons [d’autres choses aussi](/ecosystem). Toutes les pages d’ici sont dans le [plan du site](/sitemap). Cette page a changé pour la dernière fois le <time dateTime="2026-12-22">22 décembre 2026</time>.
