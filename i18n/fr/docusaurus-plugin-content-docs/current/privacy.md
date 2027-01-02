---
title: "Confidentialité : ce qui quitte le téléphone"
sidebar_label: "Confidentialité"
description: "Ce que lit le pare-feu local, ce qu’envoient NetCage et ses fonctions facultatives, les prestataires, les durées de conservation et la suppression du compte."
sidebar_position: 10
tags: [privacy, data, telemetry]
---

La version qui fait foi est la politique de confidentialité, sur [netcage.aoneahsan.com/privacy](https://netcage.aoneahsan.com/privacy). Cette page explique les mêmes faits.

## Que lit le pare-feu local ? {/* #what-does-the-local-firewall-read */}

NetCage ne reçoit que les paquets des applis dont vous bloquez l’UID Android. Pour renvoyer un refus, il examine en mémoire l’adresse et le port de destination dans les en-têtes IP et de transport. Il n’inspecte pas le contenu des paquets, ne résout aucun nom d’hôte et ne tient aucun journal DNS, d’URL ou de trafic. Les applis hors d’un UID Android bloqué n’entrent pas dans le tunnel de NetCage.

## Des noms de packages quittent-ils ce téléphone ? {/* #do-package-names-leave-this-phone */}

L’inventaire complet des applis installées reste sur ce téléphone. Sans connexion à un compte, le pare-feu n’envoie pas les applis que vous bloquez. La sauvegarde du compte peut enregistrer les noms des packages sur lesquels vous avez agi, y compris les applis bloquées ou masquées et celles qui ont une icône personnalisée. Publier un Cage Pack rend sa liste de packages lisible par toute personne qui a le lien. La mesure d’utilisation, les rapports de plantage et les annonces ne reçoivent ni noms de packages, ni noms de profils, ni notes, ni textes de recherche. Le rétablissement des icônes personnalisées demande les lignes d’icônes de la personne connectée et fait la comparaison des packages sur le téléphone ; il n’envoie pas, dans cette requête, l’inventaire des applis installées.

## Quelles fonctions demandent un compte ? {/* #which-features-need-an-account */}

Le pare-feu, l’import et le signalement de Cage Packs fonctionnent sans compte. La sauvegarde en ligne, l’assistance dans l’appli et la publication d’un Cage Pack demandent une connexion Google, car chaque donnée enregistrée a besoin d’un propriétaire. Une demande d’assistance peut comprendre le message, la catégorie (problème ou proposition), la version de l’appli, la version d’Android, le modèle du téléphone et un numéro de téléphone facultatif que vous choisissez dans le sélecteur de numéro de Google. NetCage n’a aucune autorisation de lecture du téléphone et ne joint aucun nom de package bloqué.

Chaque connexion ajoute aussi une ligne à Connexions récentes, sous Sécurité : le type de navigateur ou d’appli, son système d’exploitation, l’heure et, si la connexion en deux étapes est active, la façon dont la deuxième étape a été franchie. NetCage les déduit de ce que le navigateur dit de lui-même. La liste ne garde ni adresse IP, ni lieu, ni copie de cette information. Les lignes de plus de 90 jours sont supprimées. Supabase Auth, qui gère la connexion, garde les informations du navigateur et l’adresse IP de chaque session ouverte jusqu’à la fin de celle-ci : quand vous vous déconnectez, utilisez Fermer toutes les autres sessions ou supprimez votre compte.

## Que se passe-t-il quand j’active la connexion en deux étapes ? {/* #what-happens-when-i-turn-on-two-step-sign-in */}

La connexion en deux étapes est facultative. Activez-la sous **Paramètres › Compte › Sécurité** dans l’appli, ou dans l’onglet Sécurité de votre compte sur le site, et Supabase Auth garde la clé de configuration de votre application d’authentification pour pouvoir vérifier chaque code à six chiffres. NetCage crée dix codes de secours à la fois et n’en enregistre que des empreintes à clé : il ne peut donc pas vous montrer une série deux fois. Il note l’heure de chaque essai et de chaque utilisation d’un code de secours, chaque nouvelle série de codes, chaque appareil mémorisé ou oublié et chaque remplacement ou réinitialisation de l’application d’authentification. Aucun code n’entre dans ce journal. Cinq codes faux de suite déclenchent une attente de cinq minutes, et NetCage garde ce compte et l’heure de fin de l’attente.

Dans l’appli Android, **Mémoriser cet appareil pendant 7 jours** n’est pas coché au départ. Cochez la case, et l’appli garde un jeton aléatoire, chiffré avec une clé qui reste dans le magasin de clés d’Android, tandis que le serveur de NetCage garde une empreinte de ce jeton, les noms de l’appli et du système affichés dans Connexions récentes, et ses dates de début et de fin. Se déconnecter, ou choisir **Oublier celui-ci** ou **Tout oublier** dans Sécurité, y met fin plus tôt. **Fermer toutes les autres sessions** met fin à vos autres connexions et laisse les appareils mémorisés tels quels. Sur le site, **Mémoriser ce navigateur pendant 30 jours** fonctionne de la même façon, avec le jeton dans un cookie.

NetCage écrit à l’adresse de votre compte, par le service d’e-mail du développeur lui-même, quand la connexion en deux étapes est activée, quand un code de secours est utilisé et quand l’assistance NetCage la désactive. La connexion en deux étapes reste active. Pour la désactiver, demandez une réinitialisation à l’assistance par la page de contact publique. Le développeur vérifie votre identité avant de retirer votre application d’authentification, vos codes de secours et vos appareils mémorisés et de fermer toutes vos sessions. Le journal d’audit de l’administration garde la référence de votre message et une note sur la façon dont la vérification a été faite. Le personnel du développeur voit seulement si la connexion en deux étapes est active, quand elle a été ajoutée, combien de codes de secours et d’appareils mémorisés restent, et quand un code a été saisi ou une réinitialisation faite pour la dernière fois, jamais un code, une clé ou un jeton.

## Quels prestataires peuvent recevoir des données ? {/* #which-providers-can-receive-data */}

| Prestataire | Ce qu’il peut recevoir | Déclencheur |
|---|---|---|
| Supabase | Données du compte, de contact, de sauvegarde, d’assistance, d’appareil et de Cage Packs | Une connexion ou une action explicite sur le compte |
| Le stockage de fichiers du développeur lui-même | L’image d’icône personnalisée que vous avez choisie | Une connexion et une icône personnalisée |
| Google Analytics for Firebase | Des événements limités sur les écrans et les fonctions, des identifiants d’appli et d’installation, l’identifiant publicitaire et une région approximative | Le premier lancement ; aucun interrupteur |
| Amplitude | Des événements limités, des sessions et un identifiant aléatoire pour cette installation ; ni identifiant publicitaire, ni App Set ID, ni adresse IP, ni champs de localisation | Le premier lancement ; aucun interrupteur |
| Microsoft Clarity | Les interactions dans Configuration, Aide et Autres produits de Zaions (Other apps by developer avant la 1.7.0) ; les écrans sensibles ou inconnus restent masqués et en pause | L’ouverture d’un écran sans risque ; aucun interrupteur |
| Sentry | Le type d’exception, la pile d’appels, des étiquettes limitées, l’appareil, le système et la version de l’appli ; ni message d’événement, ni valeur d’exception, ni fil d’événements, ni données de requête | Le premier lancement ; aucun interrupteur |
| Native Update, le service de mise à jour du développeur lui-même | Un identifiant aléatoire pour cette installation, les versions de l’appli et des fichiers de texte, la plateforme, le nom du package et l’empreinte d’un certificat de signature ; à partir de la 1.7.0, le rapport de mise à jour décrit plus bas | L’ouverture de NetCage 1.5.0 ou version ultérieure ; aucun interrupteur |
| Polar | Le paiement de Plus et Family : l’identifiant de votre compte et votre adresse e-mail, transmis par NetCage ; votre nom, votre pays de facturation et vos informations de paiement, sur ses propres pages | Le choix d’un forfait payant |
| Anthropic | La question que vous écrivez dans Demander à NetCage, ou la transcription d’une demande Parler | Poser une question ou envoyer un enregistrement |
| OpenAI | La même chose, quand Anthropic ne peut pas répondre | Poser une question ou parler avec un compte connecté |
| Groq | L’enregistrement d’une demande Parler, pour la mettre par écrit | L’envoi d’un enregistrement sur le site |
| L’éditeur de votre navigateur | Votre voix, si le navigateur propose la reconnaissance vocale : Google dans Chrome, Apple dans Safari, Microsoft dans Edge | Une demande dictée sur le site |
| OneSignal | L’abonnement aux notifications, les sessions, les interactions avec les notifications, des informations sur l’appareil et l’appli, le pays et l’adresse IP | **Annonces** |

La mesure d’utilisation et les rapports de plantage sont actifs dès le premier lancement, sans interrupteur pour les couper, et NetCage le dit une fois. Les annonces sont désactivées au départ. NetCage n’envoie à ces prestataires ni l’identifiant de votre compte Supabase, ni votre nom, ni votre adresse e-mail, et ne fait aucun appel de connexion ou d’alias à OneSignal.

À partir de la 1.5.0, NetCage demande à Native Update s’il existe des fichiers de texte plus récents chaque fois que vous l’ouvrez ou y revenez. Une vérification ne contient ni informations de compte, ni noms d’applis, ni blocages. Les fichiers plus récents se téléchargent depuis le stockage de fichiers du développeur et ne sont utilisés, au démarrage suivant, que si leur signature correspond à la clé de NetCage. Ils ne changent que des mots ; les nouvelles fonctions et autorisations demandent toujours un nouvel APK.

À partir de la version 1.7.0, NetCage demande aussi à Native Update quelle est la plus ancienne version encore prise en charge, avec un second identifiant aléatoire. Un téléphone resté sur une version antérieure envoie un rapport : la version de l’appli, le modèle du téléphone, la version d’Android, le type de réseau et le journal de ses tentatives de mise à jour, pour que l’équipe voie pourquoi il ne s’est pas mis à jour. Il envoie un dernier message une fois à jour.

Polar gère le paiement de Plus et Family sur le site et en est le vendeur officiel. Pour ouvrir votre paiement, NetCage envoie à Polar l’identifiant de votre compte et votre adresse e-mail, avec le forfait, la période et le nombre de places choisis. Polar recueille votre nom, votre pays de facturation et vos informations de paiement sur ses propres pages. NetCage ne voit jamais un numéro de carte. Polar informe ensuite NetCage de chaque commande et de chaque abonnement : sa référence, le forfait, les places, les montants et la devise, la période couverte, un éventuel remboursement et la date de renouvellement. NetCage garde ces données pour appliquer votre forfait. Supprimer votre compte arrête tout renouvellement à la fin de la période déjà payée.

Le site public mesure les pages vues, des actions limitées et les erreurs avec Google Analytics, Amplitude et Sentry dès votre première visite. Une courte barre le dit une fois. Aucun réglage ne permet de désactiver l’un d’eux. Sur le site, Sentry retire les messages d’erreur, le fil d’événements, les champs de requête et les champs d’utilisateur ; Microsoft Clarity ne se charge jamais sur une page où l’on est connecté et masque tout le texte des formulaires avant l’enregistrement d’une session.

## Que recueille ce site de documentation ? {/* #what-does-this-documentation-site-collect */}

Ce site est distinct de l’appli et du site du produit, et mérite sa propre explication, car on y arrive sans se connecter à quoi que ce soit.

Ce site charge Google Analytics, Amplitude et Microsoft Clarity pour mesurer quelles pages sont lues et où l’on reste bloqué. Une courte barre le dit une fois. Aucun réglage ne permet de désactiver l’un d’eux. Tous trois reçoivent le chemin de la page, des informations limitées sur le navigateur et l’appareil et un identifiant de mesure. Google Analytics et Clarity reçoivent aussi la page d’origine et une région approximative déduite de la connexion, et Clarity enregistre une relecture de votre visite. Chaque prestataire n’est chargé que si son identifiant figure dans la version publiée : un site non configuré n’en charge donc aucun et n’envoie rien.

Ce site n’a ni compte, ni connexion, ni formulaire de contact, et ce que vous tapez dans sa recherche reste dans votre navigateur. Il ne reçoit jamais un identifiant de compte NetCage, une adresse e-mail, un numéro de téléphone ou le nom d’une appli que vous avez bloquée : ces données ne quittent l’appli que par les fonctions décrites ci-dessus.

## Que recueille-t-on pour la sécurité des Cage Packs ? {/* #what-is-collected-for-cage-pack-safety */}

Signaler un Cage Pack ne demande pas de compte. NetCage envoie le code du pack, un motif, des détails facultatifs et un jeton d’installation aléatoire. Le service de signalement enregistre une empreinte de ce jeton, dérivée par HMAC, pour limiter le nombre de signalements et les doublons. Le premier signalement valable rend le pack indisponible pour de nouveaux imports pendant que le développeur l’examine. Bloquer un éditeur est local : l’identifiant opaque de l’éditeur reste sur ce téléphone jusqu’à ce que vous le débloquiez.

## Qu’utilisent les rappels d’applis bloquées ? {/* #what-do-caged-app-reminders-use */}

Les rappels restent désactivés tant que vous n’activez pas « Me prévenir quand j’ouvre une appli bloquée » dans les paramètres et n’autorisez pas l’accès Accessibilité dans ceux d’Android. Android indique alors à NetCage le nom de package de chaque appli que vous ouvrez, et NetCage le compare aux blocages enregistrés sur ce téléphone. NetCage ne lit pas ce qui s’affiche à l’écran. Il ne garde aucune trace des applis que vous ouvrez et n’envoie rien de tout cela. Retirez l’accès Accessibilité et ces vérifications s’arrêtent.

## Que conserve NetCage sur Family et les invitations ? {/* #what-does-netcage-keep-about-family */}

Quand le titulaire d’un forfait Family invite quelqu’un, NetCage enregistre l’adresse saisie et une empreinte du lien d’invitation, puis envoie un e-mail à cette adresse par le service e-mail du développeur. L’e-mail désigne le titulaire par son nom Google ou, à défaut, par son adresse e-mail. Accepter ou annuler une invitation supprime son enregistrement. Une invitation sans réponse expire sous 7 jours, et le nettoyage quotidien suivant la supprime. Le titulaire voit l’adresse e-mail de chaque membre, et chaque membre voit le nom ou l’adresse du titulaire. Personne dans le forfait ne voit les blocages, les sauvegardes ou les messages d’assistance des autres. Votre lien de parrainage contient un code aléatoire, pas votre nom. Quand quelqu’un crée un compte avec ce lien, NetCage enregistre ce rapport entre les deux comptes pour compter votre récompense. Vous voyez combien de personnes se sont inscrites, pas qui elles sont.

## Qu’utilise le blocage d’appels ? {/* #what-does-call-blocking-use */}

NetCage décide sur votre téléphone si un appel sonne, d’après des listes qui y sont gardées. Il n’envoie le numéro de l’appelant nulle part et n’a aucune autorisation pour les contacts ou le journal d’appels. La liste des appels bloqués reste sur ce téléphone. Si vous utilisez la sauvegarde du compte, elle contient vos réglages d’appels et les numéros que vous bloquez ou autorisez, avec les noms que vous leur avez donnés. L’appli télécharge les listes de la communauté par pays, sans dire qui vous a appelé. Signaler un numéro demande un compte : NetCage y conserve le numéro ou ses premiers chiffres, votre réponse, le motif, votre note et les dates. Les signalements sont additionnés et seul le résultat est publié, jamais un signalement ni un total. L’équipe NetCage peut lire les signalements pour les vérifier. Vous pouvez retirer un signalement dans NetCage, et supprimer votre compte les supprime tous.

## Qu’utilisent le verrouillage, le masquage et l’accès Accessibilité ? {/* #what-do-app-lock-hiding-and-accessibility-access-use */}

Votre code PIN est gardé sur ce téléphone sous forme de hachage salé. Android vérifie votre empreinte et dit seulement à NetCage si elle correspond. La liste des applis verrouillées ou masquées reste sur ce téléphone et ne fait pas partie de votre sauvegarde. L’accès Accessibilité indique à NetCage quelle appli ou fenêtre est au premier plan, pour les fonctions qui précisent en avoir besoin. NetCage ne peut pas lire l’écran avec, n’en garde aucune trace et n’envoie rien. La connexion au téléphone utilise le débogage sans fil d’Android. Sa clé reste sur ce téléphone, elle n’exécute que les actions que vous choisissez dans NetCage, et vous pouvez la couper à tout moment.

## Qui voit ce que je recherche quand Moins de publicités est activé ? {/* #who-sees-what-i-look-up-with-fewer-ads-on */}

AdGuard. Quand vous activez Moins de publicités, Android demande à AdGuard DNS l’adresse de chaque site et service que ce téléphone recherche, et AdGuard traite ces noms selon sa propre politique de confidentialité. NetCage ne les reçoit pas. Désactivez-le dans NetCage, ou dans le réglage DNS privé d’Android, et les recherches reprennent la voie habituelle. Pas de nouvelles applis fonctionne uniquement sur ce téléphone : NetCage remarque l’ouverture d’une boutique ou d’un installateur et l’arrivée d’une appli, et n’en envoie rien.

## Que deviennent les SMS que je copie sur mon compte ? {/* #what-happens-to-sms-i-copy-to-my-account */}

Rien n’est copié tant que vous n’installez pas NetCage Messages, une appli à part, ne l’autorisez pas à lire les SMS et n’activez pas la copie dans NetCage. Les accès aux contacts et au téléphone sont facultatifs ; ils servent à nommer l’expéditeur et la SIM. NetCage Messages n’a pas d’autorisation Internet : il ne peut que remettre les messages à NetCage, sur le même téléphone. NetCage y verrouille chaque message, expéditeur et type compris, avec AES-256-GCM avant de l’envoyer. Votre mot de passe des messages et votre clé de secours ne nous parviennent jamais : nous ne pouvons ni lire un message, ni ouvrir les vôtres si vous perdez les deux. La base de données conserve le texte verrouillé, sa longueur, l’heure d’envoi du message et votre compte. Quand le nombre de messages de votre forfait est atteint, les plus anciens sont supprimés d’abord. Vous pouvez supprimer un message ou tous à tout moment, et supprimer votre compte les supprime tous. Les SMS de votre téléphone restent tels quels.

## Quelles autorisations fixent la limite ? {/* #which-permissions-define-the-boundary */}

`QUERY_ALL_PACKAGES` remplit la liste avec les applis activées et installées capables d’accéder à Internet, y compris les packages d’arrière-plan et sans icône de lancement. `FOREGROUND_SERVICE_SYSTEM_EXEMPTED` est le type de service de premier plan prévu et déclaré pour le service VPN configuré ; l’appli ne déclare pas `FOREGROUND_SERVICE_SPECIAL_USE`. L’accès aux données d’utilisation est facultatif et sert aux totaux de données affichés sur l’appareil. NetCage n’a aucune autorisation d’appareil photo, de micro, de localisation, de contacts, de SMS, de journal d’appels, de numéro de téléphone, de médias ou de stockage. Si vous ajoutez NetCage Messages, cette appli séparée demande l’accès aux SMS, et NetCage les copie sur votre compte, verrouillés d’abord sur le téléphone.

Android décrit la limite de la liste dans ses [conseils sur la visibilité des packages](https://developer.android.com/training/package-visibility) et le type de service VPN dans sa [référence `systemExempted`](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

## Comment fonctionne la suppression ? {/* #how-does-deletion-work */}

Supprimez le compte en ligne sous **Paramètres › Compte › Supprimer le compte**, ou passez par la page de suppression publique. Le serveur demande d’abord au stockage du développeur de supprimer chaque icône personnalisée référencée. Seule une réponse 2xx, ou une réponse 404 qui confirme qu’un objet est déjà absent, permet à la suppression de continuer. Toute autre réponse conserve l’identité, les références d’icônes et les autres lignes du compte, pour que vous puissiez réessayer. Une suppression menée à bien retire la sauvegarde du compte, les lignes de contact et d’assistance, la fiche d’éditeur, les Cage Packs publiés et les données attachées à ces packs. Les blocages de ce téléphone ne changent pas.

Les données de mesure des prestataires suivent la durée de conservation de chacun. Les copies, dans la messagerie, des messages de contact du site et des avis d’assistance se trouvent hors de la base de données de NetCage et peuvent y rester jusqu’à ce que le développeur les supprime à la main ; NetCage ne promet aucun délai fixe pour cette messagerie.

## Que ne recueille pas NetCage ? {/* #what-does-netcage-not-collect */}

NetCage ne recueille ni position précise, ni informations financières, ni données de santé ou de forme physique, ni contacts, ni événements d’agenda, ni son, ni vidéo, ni contenu des SMS ou des e-mails de vos comptes de messagerie, ni fichiers et documents, ni historique de navigation. Il n’a aucune autorisation pour ces types de données. Parler se trouve sur le site, pas dans l’appli, et n’enregistre qu’entre **Commencer à parler** et **Arrêter**. Si vous ajoutez NetCage Messages, cette appli séparée demande l’accès aux SMS, et NetCage les copie sur votre compte, verrouillés d’abord sur le téléphone.

La région approximative est un cas à part : Google Analytics for Firebase peut la déduire d’une adresse IP masquée, et Microsoft Clarity peut recevoir le pays ou la région. Une icône personnalisée est aussi une photo que vous choisissez dans le sélecteur d’Android. L’export et l’import utilisent le sélecteur de documents du système sur ce téléphone ; NetCage n’envoie pas le fichier de sauvegarde choisi.

## Combien de temps les données sont-elles gardées ? {/* #how-long-is-data-kept */}

Votre fiche de contact et la configuration sauvegardée restent jusqu’à ce que vous les modifiiez ou supprimiez le compte. Les données d’appareil et d’assistance restent jusqu’à la suppression du compte. La fiche d’éditeur et les Cage Packs publiés restent jusqu’à la suppression du compte, sauf si le développeur retire un pack ou une fiche d’éditeur au titre de la modération.

La suppression du compte ne retire les lignes de la base de données qu’après confirmation que chaque icône personnalisée référencée est supprimée ou déjà absente. Jusque-là, l’identité, les références et les autres lignes du compte restent, pour que vous puissiez réessayer. Une suppression menée à bien comprend les packs publiés et les signalements attachés à ces packs. Après examen, un signalement peut rester avec le dossier de modération tant que son pack existe.

Les lignes de Connexions récentes sont supprimées après 90 jours. Les informations du navigateur et l’adresse IP d’une session disparaissent à la fin de celle-ci. Les données de commande et d’abonnement venues de Polar restent après la suppression du compte, sans le lien vers celui-ci, comme trace de ce qui a été vendu et remboursé. Les données de la connexion en deux étapes restent jusqu’à la suppression du compte. Une réinitialisation par l’assistance retire plus tôt la clé de configuration, les codes de secours et les données des appareils mémorisés. Le journal des événements de sécurité reste. Remplacer votre application d’authentification supprime l’ancienne clé de configuration et met fin à tous les appareils mémorisés, et créer de nouveaux codes de secours remplace l’ancienne série. Les entrées d’audit de l’administration, y compris la note d’une réinitialisation, sont supprimées quand elles ont plus de 365 jours. Native Update utilise ce qu’envoie une vérification pour compter les installations actives et les démarrages ratés, et NetCage ne promet aucun délai de suppression fixe pour cela.

Les données de mesure et de plantage des prestataires suivent la durée de conservation de chacun. Désactiver Annonces arrête toute nouvelle collecte par OneSignal. Les e-mails de contact du site et les copies d’avis des demandes d’assistance de l’appli se trouvent hors de la base de données de NetCage et peuvent rester jusqu’à ce que le développeur les supprime à la main ; NetCage ne promet aucun délai fixe pour cette messagerie. Les paramètres propres à l’appareil, le jeton de signalement, l’identifiant aléatoire des vérifications de texte et le jeton d’un appareil mémorisé disparaissent quand vous effacez les données de l’appli NetCage ou la désinstallez.

## Où les données peuvent-elles être traitées ? {/* #where-can-data-be-processed */}

Supabase fait fonctionner la base de données des comptes et les fonctions du serveur. Les icônes personnalisées, les fichiers de texte, les e-mails de contact du site et ceux de la connexion en deux étapes utilisent le stockage et le service d’e-mail du développeur lui-même, et Native Update, son propre service de mise à jour, répond aux vérifications de texte. Google, Microsoft, Amplitude, Sentry, OneSignal, Anthropic, OpenAI, Groq et Polar peuvent traiter leurs données respectives dans plusieurs pays, selon leurs propres conditions. NetCage ne peut pas promettre que chaque service facultatif relève d’une seule juridiction.

## NetCage s’adresse-t-il aux enfants ? {/* #is-netcage-for-children */}

NetCage est destiné aux personnes de 18 ans et plus. Il ne s’adresse pas aux enfants et ne recueille pas sciemment leurs données. Si vous pensez qu’un enfant a créé un compte, utilisez la page de contact publique pour que le développeur puisse le supprimer avec les données qui s’y rattachent.

## Comment consulter, corriger ou supprimer mes données ? {/* #how-can-i-access-correct-or-delete-my-data */}

Connectez-vous sur le site pour exporter la configuration enregistrée dans votre compte. Corrigez-la dans NetCage et synchronisez de nouveau, ou désactivez les annonces dans les Paramètres.

Supprimez le compte en ligne sous **Paramètres › Compte › Supprimer le compte**. La page de suppression publique mène à la connexion Google et à la confirmation sur la page du compte. Une demande menée à bien retire le compte et ses données en ligne ; un échec du stockage des icônes personnalisées les conserve et renvoie une erreur qui permet de réessayer. Les blocages de votre téléphone ne changent pas. Effacez les données de l’appli ou désinstallez-la pour retirer les données propres à l’appareil. Pour une question ou une réclamation, utilisez la page de contact.
