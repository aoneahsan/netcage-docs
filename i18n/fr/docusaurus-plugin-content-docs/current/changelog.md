---
title: "Journal des versions de NetCage"
sidebar_label: "Journal des versions"
description: "Ce que chaque version de l’appli Android NetCage a changé, la plus récente d’abord, de la première version publique à l’actuelle, avec les dates depuis la 1.4.0."
sidebar_position: 13
tags: [changelog, releases]
---

La plus récente d’abord. La version 1.14.0, versionCode 14, est la version actuelle, disponible en APK signé sur le [site de NetCage](https://netcage.aoneahsan.com/download). Elle utilise le même certificat de signature que la 1.7.0. Les versions candidates 1.0.0/code 1 et 1.2.0/code 2, destinées à la boutique, ont été compilées puis remplacées avant tout envoi : ces deux codes sont donc consommés. Les versions antérieures, installées à la main, restent notées sous les numéros qu’elles portaient alors.

## 1.14.0 — 2027-01-02 {/* #1140--2027-01-02 */}

- Le blocage revient de lui-même après un redémarrage et à la fin d’un accès temporaire. Dans la 1.7.0, il pouvait rester coupé jusqu’à ce que vous le réactiviez.
- Vos applis bloquées restent affichées comme bloquées quand vous coupez l’interrupteur général : vous voyez que rien n’est perdu.
- « Supprimer tous les blocages » et « Effacer le journal des événements » demandent confirmation, puis vous disent que c’est fait.
- Ouvrir deux fois le même lien vers la page d’une appli fonctionne. Dans la 1.7.0, le second restait en chargement.

### Messages {/* #1140-messages */}

- Copiez vos SMS sur votre compte NetCage et lisez-les sur le site, codes compris. Il vous faut NetCage Messages, une appli à part.
- Chaque message est d’abord verrouillé sur votre téléphone. Vous seul pouvez l’ouvrir.
- Guide : [Messages](./messages.md).

### Appels indésirables {/* #1140-spam-calls */}

- Bloquez les appels indésirables : un numéro, tous ceux qui commencent pareil ou des pays entiers. Vos contacts enregistrés sonnent toujours.
- Signalez un numéro indésirable : si assez de personnes sont d’accord, il peut être bloqué pour tous.
- Nécessite Android 10 ou une version ultérieure.
- Guide : [Appels indésirables](./spam-calls.md).

### Verrouillage et applis masquées {/* #1140-app-lock-and-hidden-apps */}

- Verrouillez une appli avec un code PIN ou votre empreinte.
- Masquez une appli de l’écran d’accueil, de la liste des applis et de la recherche, et retrouvez-la quand vous voulez.
- Masquer une appli nécessite Android 12 ou une version ultérieure.
- Guide : [Verrouillage et applis masquées](./app-lock-and-hidden-apps.md).

### Applis préinstallées {/* #1140-preinstalled-apps */}

- Désactivez ou retirez des applis livrées avec votre téléphone. NetCage ne touche qu’à celles que nous avons vérifiées.
- Retrouvez n’importe laquelle plus tard, depuis la même page.
- Nécessite Android 12 ou une version ultérieure.
- Guide : [Applis préinstallées](./preinstalled-apps.md).

### Moins de pub, pas de nouvelles applis {/* #1140-fewer-ads-and-no-new-apps */}

- Empêchez l’installation de nouvelles applis jusqu’à ce que vous le désactiviez avec votre code PIN.
- Voyez moins de publicités dans les applis et sur les sites, grâce à AdGuard DNS.
- Voir moins de publicités nécessite Android 9 ou une version ultérieure.
- Guide : [Moins de pub, pas de nouvelles applis](./fewer-ads-and-no-new-apps.md).

### Écran allumé {/* #1140-keep-the-screen-on */}

- Gardez l’écran allumé une heure, quatre heures, pendant la charge ou jusqu’à ce que vous le désactiviez.
- Ajoutez sa tuile à vos réglages rapides.
- Guide : [Écran allumé](./keep-the-screen-on.md).

## 1.7.0 — 2026-12-24 {/* #170--2026-12-24 */}

- NetCage parle maintenant dix langues. Choisissez la vôtre dans Paramètres.
- Les pages peuvent maintenant se présenter : touchez l’icône d’itinéraire en haut de la liste des applis, de la page d’une appli, de Profils, Horaires, Paramètres ou Aide.
- Un lien vers la page d’une appli s’ouvre à chaque fois, même pour une appli système que vous avez masquée de la liste.
- La sauvegarde démarre maintenant pour un compte qui n’en a jamais eu, et les dates de votre compte s’affichent correctement sur les anciennes versions d’Android.
- Quitter un forfait Family vous demande d’abord confirmation.

## 1.6.0 — 2026-12-07 {/* #160--2026-12-07 */}

- Choisissez Internet autorisé pour voir les applis sans blocage actif, y compris celles remises en ligne par un accès temporaire.
- Activez dans les Paramètres les rappels d’applis bloquées si vous voulez une notification à leur nom quand vous ouvrez une appli que vous avez bloquée.
- La configuration retient maintenant vos choix d’autorisations et montre où les modifier dans les paramètres d’Android.

## 1.5.0 — 2026-11-23 {/* #150--2026-11-23 */}

Activez la [connexion en deux étapes](./two-step-sign-in.md) sous Paramètres › Compte › Sécurité : un code d’authentification après la connexion Google, plus des codes de secours qui servent chacun une fois. Paramètres › À propos › Obtenir NetCage réunit cette appli, le site et la documentation. Les corrections de texte arrivent désormais sous forme de fichiers signés quand vous ouvrez NetCage et s’appliquent au démarrage suivant ; les nouvelles fonctions et autorisations demandent toujours un nouvel APK.

## 1.4.0 — 2026-11-17 {/* #140 */}

Compte montre maintenant votre forfait, vos versions de sauvegarde (vous pouvez rétablir n’importe laquelle) et les Cage Packs que vous avez publiés (vous pouvez supprimer n’importe lequel). Les invitations Family partent de Paramètres › Compte › Family. Demander à NetCage répond à partir de la documentation sur l’écran Aide. NetCage vous dit quand une nouvelle version est nécessaire, et l’action de mise à jour ouvre le téléchargement de l’APK signé sur le site de NetCage. L’icône de lancement dessine maintenant les barreaux de la cage.

## 1.3.0 {/* #130 */}

**Une version candidate remplacée.** Elle comprend le pare-feu, les profils, les horaires, les accès temporaires, la sauvegarde, l’assistance dans l’appli et les Cage Packs. Avant l’envoi, les Cage Packs ont reçu des conditions de publication versionnées, le signalement, le blocage, le déblocage, la mise en quarantaine immédiate et la suspension d’un éditeur. L’import crée toujours un profil inactif et modifiable.

- Fermer la route Internet d’une appli activée et installée, en Wi-Fi et en mobile
- Utiliser des profils, des horaires, des accès temporaires et une pause générale
- Rétablir votre configuration sur un autre téléphone avec la sauvegarde facultative du compte
- Publier ou importer des Cage Packs modifiables ; les imports restent inactifs
- Écrire à l’assistance dans l’appli et y lire la réponse

Cette version retire le type de service de premier plan `specialUse`, devenu inutile, et garde `systemExempted`, le type prévu par Android pour le service VPN configuré. La mesure d’utilisation et les rapports de plantage sont actifs dès le premier lancement, sans interrupteur pour les couper, et NetCage le dit une fois. Les annonces sont désactivées au départ. Clarity n’enregistre que des écrans approuvés et sans risque ; les paramètres, les listes d’applis, les pages d’applis, l’assistance et la modération des Cage Packs restent exclus.

Plus en détail :

- La liste des applis est le premier écran. La configuration est une carte **Terminer la configuration** que l’on peut écarter, en haut de cette liste, et une fiche explique ce que fait le tunnel, et ce qu’il ne fait pas, avant que la demande d’accord VPN d’Android n’apparaisse.
- Détection des catégories avec des filtres, et blocage ou déblocage en un geste de tout ce qui est affiché, avec annulation.
- Les vraies icônes des applis, des symboles par catégorie à défaut, et une icône personnalisée par appli. Les applis archivées ou désactivées n’encombrent plus la liste, et n’importe quelle appli peut être masquée.
- Connexion Google facultative, avec synchronisation entre appareils des règles, profils, horaires, préférences, applis masquées et icônes personnalisées : un téléphone cassé ou remplacé retrouve donc toute sa configuration en se connectant une fois.
- **L’assistance dans l’appli.** Écrivez depuis l’appli et lisez-y la réponse. Un message porte la version de l’appli, la version d’Android et le modèle de l’appareil, pour qu’un signalement soit exploitable ; jamais les noms des applis bloquées. Un numéro de téléphone facultatif peut être joint depuis le sélecteur de Google ; NetCage n’a aucune autorisation liée au téléphone.
- **Les Cage Packs.** Publiez un profil sous forme de lien ; toute personne qui l’ouvre ajoute le même ensemble en un geste. Publier demande un compte, importer non. Rien ne s’applique à l’arrivée : le lien ouvre un aperçu, et l’import crée un profil inactif et non un blocage en cours.
- Les échecs de synchronisation nomment leur cause. Un refus dit qu’il en est un et que réessayer ne servira à rien, et un échec peut être copié sous forme de bloc de diagnostic.
- Une promotion pour une autre appli du même développeur, dans la liste et sur la page des applis. Elle est incluse dans l’appli : elle ne fait donc aucune requête réseau et ne lit aucun identifiant publicitaire.
- Mesure d’utilisation et rapports de plantage actifs dès le premier lancement, sans interrupteur ; annonces désactivées par défaut, derrière leur propre interrupteur dans **Paramètres › Confidentialité**.

Le moteur root reste facultatif et indiqué comme expérimental. Il n’a jamais tourné sur un appareil rooté.

## 1.2.0 {/* #120 */}

Compilée et signée, puis remplacée avant tout envoi. Sa sauvegarde du compte, son assistance dans l’appli et sa première version des Cage Packs sortent dans la 1.3.0, avec les outils de modération qu’exige une version publique.

## 1.0.0 {/* #100 */}

Compilée et signée pour la boutique, puis remplacée avant d’avoir été envoyée ; jamais publiée. Tout ce qu’elle contenait sort dans la 1.3.0 : aucun appareil n’a donc jamais fait tourner une 1.0.0 publique.

## Versions d’avant Play : installées à la main, jamais publiées {/* #pre-play-builds--sideloaded-only-never-published */}

Elles ont tourné sur l’appareil du développeur avant la remise à zéro des numéros et ont utilisé les numéros 1.0.0, 1.2.0 et 2.0.0. Ce ne sont pas des versions de boutique.

### « 2.0.0 » (installée à la main) {/* #200-sideloaded */}

La version qui a servi de base aux versions candidates suivantes : connexion et synchronisation, filtres par catégorie avec blocage groupé en un geste, vraies icônes des applis, liste épurée et mises à jour dans l’appli.

### « 1.2.0 » (installée à la main) {/* #120-sideloaded */}

Hors ligne uniquement ; sans autorisation `INTERNET` et sans le moindre appel réseau.

- Le calcul des horaires est passé à des instants : les heures sautées et répétées du changement d’heure sont donc traitées correctement.
- Direct Boot rétablit le blocage à partir d’un instantané du stockage protégé de l’appareil, qui contient le mode du moteur.
- Les accès limités dans le temps expirent maintenant même quand le téléphone est encore verrouillé.
- Le moteur root est devenu transactionnel.
- La vérification des imports est devenue propre à chaque version, derrière un contrôle de cohérence qui peut se refermer.

### « 1.0.0 » (installée à la main) {/* #100-sideloaded */}

La première version qui fonctionnait : blocage par application par un `VpnService` sans issue, profils, horaires, accès temporaires, bouton des réglages rapides et widgets de l’écran d’accueil.
