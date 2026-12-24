---
title: "FAQ NetCage : VPN, batterie et comptes"
sidebar_label: "FAQ"
description: "Des réponses sur le VPN local de NetCage, les applis qu’il peut lister, les comptes et forfaits, les Cage Packs, la batterie, la notification et le blocage arrêté."
sidebar_position: 12
tags: [faq, troubleshooting]
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"NetCage est-il un bloqueur de publicité ?","acceptedAnswer":{"@type":"Answer","text":"Non. NetCage n’est ni un bloqueur de publicité ni un bloqueur de contenu. Il refuse la route réseau d’une appli entière et ne filtre ni les publicités, ni les traqueurs, ni les domaines, ni les sites, ni les réponses DNS, ni les contenus d’une appli que vous laissez en ligne. Depuis la version 1.12.0, Moins de publicités peut faire interroger AdGuard DNS par Android, un service que nous ne gérons pas et qui refuse les serveurs publicitaires connus."}},{"@type":"Question","name":"Ralentit-il mon téléphone ou use-t-il la batterie ?","acceptedAnswer":{"@type":"Answer","text":"Les applis hors d’un UID Android bloqué n’entrent pas dans le tunnel de NetCage, qui ne traite donc pas leur trafic. Android fait tout de même tourner le service VPN de premier plan tant qu’un blocage est actif : NetCage ne promet donc pas un coût exactement nul pour l’ensemble du téléphone."}},{"@type":"Question","name":"Pourquoi Android dit-il que le VPN n’a pas accès à Internet ?","acceptedAnswer":{"@type":"Answer","text":"Android peut signaler l’absence d’accès à Internet parce que le tunnel local de NetCage n’a aucune route vers un réseau distant. Pour les applis que vous bloquez, c’est la limite voulue. Si le blocage est indiqué comme arrêté ou révoqué, regardez l’état donné par NetCage lui-même."}},{"@type":"Question","name":"Puis-je utiliser un autre VPN en même temps ?","acceptedAnswer":{"@type":"Answer","text":"Non. Android n’autorise qu’un VPN actif à la fois : en connecter un autre remplace donc NetCage, et ses blocages cessent de s’appliquer jusqu’à ce que vous reveniez. NetCage signale l’état révoqué et n’insiste pas contre le VPN que vous avez choisi."}},{"@type":"Question","name":"A-t-il besoin de root ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le moteur pris en charge utilise l’emplacement VPN d’Android, à partir d’Android 8.0. Le moteur root facultatif est expérimental, désactivé par défaut et non vérifié sur un appareil rooté."}},{"@type":"Question","name":"Pourquoi une appli bloquée montre-t-elle encore du contenu ?","acceptedAnswer":{"@type":"Answer","text":"Le blocage arrête les nouvelles connexions Internet ; il n’efface pas le contenu que l’appli a déjà mis en cache. La lecture locale peut continuer, et un lien confié à une appli hors de l’UID Android bloqué passe par la route réseau normale de cette appli."}},{"@type":"Question","name":"Pourquoi une appli manque-t-elle dans la liste ?","acceptedAnswer":{"@type":"Answer","text":"NetCage énumère les applis activées et installées qui demandent l’autorisation INTERNET d’Android. Il s’exclut lui-même, ainsi que les applis désactivées ou archivées et les packages incapables d’utiliser Internet ; les applis système n’apparaissent que si Afficher les applis système est activé."}},{"@type":"Question","name":"NetCage voit-il ma navigation ?","acceptedAnswer":{"@type":"Answer","text":"NetCage lit en mémoire les champs de destination et d’en-tête de transport pour pouvoir adresser un refus local. Il n’inspecte pas le contenu des paquets, ne résout pas les noms d’hôte et ne tient aucun journal DNS, d’URL ou de trafic."}},{"@type":"Question","name":"Ai-je besoin d’un compte ?","acceptedAnswer":{"@type":"Answer","text":"Le pare-feu, l’import et le signalement de Cage Packs fonctionnent sans compte. La sauvegarde en ligne, l’assistance dans l’appli et la publication d’un Cage Pack demandent une connexion Google, car leurs données ont besoin d’un propriétaire."}},{"@type":"Question","name":"Ai-je besoin d’un forfait ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le blocage, les profils, les horaires, les accès temporaires, le widget, le bouton des réglages rapides et le journal des événements fonctionnent sur le téléphone, avec tous les forfaits, avec ou sans compte."}},{"@type":"Question","name":"Qu’est-ce que Demander à NetCage ?","acceptedAnswer":{"@type":"Answer","text":"Demander à NetCage répond à partir de la documentation publique et donne les liens des pages utilisées. Seule votre question est envoyée ; votre téléphone, vos applis et votre compte restent en dehors."}},{"@type":"Question","name":"Bloquer une appli change-t-il l’appli elle-même ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le blocage n’agit que sur le routage réseau. L’appli n’est ni modifiée, ni désactivée, ni vidée, ni désinstallée. Rendre Internet au dernier package bloqué d’un UID Android partagé redonne à cet UID sa route normale."}},{"@type":"Question","name":"Puis-je bloquer les données mobiles mais garder le Wi-Fi ?","acceptedAnswer":{"@type":"Answer","text":"Oui. La ligne Bloquer sur, dans la page d’une appli, a un interrupteur pour chaque réseau. La règle se vérifie par rapport au réseau par défaut du téléphone à cet instant, et non au réseau de chaque socket."}},{"@type":"Question","name":"Le blocage survit-il à un redémarrage ?","acceptedAnswer":{"@type":"Answer","text":"Oui, si Lancer au démarrage est activé, si l’interrupteur général est allumé et si une règle enregistrée ou un horaire est actif. Le réglage VPN permanent d’Android est une autre façon de démarrer le service ; les contrôles d’arrière-plan du fabricant peuvent tout de même gêner."}},{"@type":"Question","name":"Le blocage s’est arrêté tout seul. Pourquoi ?","acceptedAnswer":{"@type":"Answer","text":"Vérifiez si un autre VPN a pris l’emplacement, si Android a arrêté le service de premier plan, et si toutes les applis choisies ont en ce moment Internet ou sont en pause. Réglez la cause indiquée dans NetCage, puis relancez le blocage ; les applis choisies utilisent leur route normale tant que le service VPN est arrêté, à condition que le réglage Bloquer les connexions sans VPN d’Android reste désactivé."}},{"@type":"Question","name":"Que se passe-t-il si je désinstalle une appli que j’avais bloquée ?","acceptedAnswer":{"@type":"Answer","text":"NetCage supprime sa règle et la retire de vos profils et de vos horaires. Mettre à jour une appli ne supprime rien. Une sauvegarde rétablie peut tout de même apporter des règles pour des applis que ce téléphone n’a pas. Vous pouvez les supprimer sous Règles d’applis absentes."}},{"@type":"Question","name":"Pourquoi NetCage a-t-il besoin de voir toutes les applis installées ?","acceptedAnswer":{"@type":"Answer","text":"Un pare-feu par application doit énumérer les applis activées capables d’utiliser Internet, y compris les packages d’arrière-plan et sans icône qu’une recherche ciblée oublie. L’inventaire complet reste sur ce téléphone ; seuls les noms des packages sur lesquels vous agissez peuvent en sortir, par une sauvegarde ou la publication d’un Cage Pack."}},{"@type":"Question","name":"NetCage envoie-t-il le trafic bloqué à un serveur VPN ?","acceptedAnswer":{"@type":"Answer","text":"Non. NetCage renvoie un refus local et ne transmet aucun trafic bloqué. Par ailleurs, il se connecte pour sa propre mesure d’utilisation et ses rapports de plantage, et peut se connecter pour les fonctions facultatives : compte, assistance, sauvegarde, annonces, mises à jour et Cage Packs."}},{"@type":"Question","name":"Que se passe-t-il quand j’importe un Cage Pack ?","acceptedAnswer":{"@type":"Answer","text":"L’import crée un profil modifiable et le laisse désactivé. Vous pouvez regarder les applis correspondantes avant de décider de l’activer."}},{"@type":"Question","name":"Pourquoi Android affiche-t-il une notification VPN permanente ?","acceptedAnswer":{"@type":"Answer","text":"Android exige que le VPN actif tourne comme service de premier plan. Si ce service s’arrête, les applis choisies retrouvent leur route réseau normale jusqu’à ce que vous relanciez le blocage, à condition que le réglage Bloquer les connexions sans VPN d’Android reste désactivé."}}]})}
  </script>
</head>

## NetCage est-il un bloqueur de publicité ? {/* #is-netcage-an-ad-blocker */}

Non. NetCage n’est ni un bloqueur de publicité ni un bloqueur de contenu. Il refuse la route réseau d’une appli entière et ne filtre ni les publicités, ni les traqueurs, ni les domaines, ni les sites, ni les réponses DNS, ni les contenus d’une appli que vous laissez en ligne. Depuis la version 1.12.0, **Moins de publicités** peut faire interroger AdGuard DNS par Android, un service que nous ne gérons pas et qui refuse les serveurs publicitaires connus.

## Ralentit-il mon téléphone ou use-t-il la batterie ? {/* #does-it-slow-my-phone-down-or-use-battery */}

Les applis hors d’un UID Android bloqué n’entrent pas dans le tunnel de NetCage, qui ne traite donc pas leur trafic. Android fait tout de même tourner le service VPN de premier plan tant qu’un blocage est actif : NetCage ne promet donc pas un coût exactement nul pour l’ensemble du téléphone.

## Pourquoi Android dit-il que le VPN n’a pas accès à Internet ? {/* #why-does-android-say-vpn-has-no-internet-access */}

Android peut signaler l’absence d’accès à Internet parce que le tunnel local de NetCage n’a aucune route vers un réseau distant. Pour les applis que vous bloquez, c’est la limite voulue. Si le blocage est indiqué comme arrêté ou révoqué, regardez l’état donné par NetCage lui-même.

## Puis-je utiliser un autre VPN en même temps ? {/* #can-i-use-another-vpn-at-the-same-time */}

Non. Android n’autorise qu’un VPN actif à la fois : en connecter un autre remplace donc NetCage, et ses blocages cessent de s’appliquer jusqu’à ce que vous reveniez. NetCage signale l’état révoqué et n’insiste pas contre le VPN que vous avez choisi.

## A-t-il besoin de root ? {/* #does-it-need-root */}

Non. Le moteur pris en charge utilise l’emplacement VPN d’Android, à partir d’Android 8.0. Le moteur root facultatif est expérimental, désactivé par défaut et non vérifié sur un appareil rooté.

## Pourquoi une appli bloquée montre-t-elle encore du contenu ? {/* #why-can-a-caged-app-still-show-content */}

Le blocage arrête les nouvelles connexions Internet ; il n’efface pas le contenu que l’appli a déjà mis en cache. La lecture locale peut continuer, et un lien confié à une appli hors de l’UID Android bloqué passe par la route réseau normale de cette appli.

## Pourquoi une appli manque-t-elle dans la liste ? {/* #why-is-an-app-missing-from-the-list */}

NetCage énumère les applis activées et installées qui demandent l’autorisation INTERNET d’Android. Il s’exclut lui-même, ainsi que les applis désactivées ou archivées et les packages incapables d’utiliser Internet ; les applis système n’apparaissent que si Afficher les applis système est activé.

## NetCage voit-il ma navigation ? {/* #does-netcage-see-my-browsing */}

NetCage lit en mémoire les champs de destination et d’en-tête de transport pour pouvoir adresser un refus local. Il n’inspecte pas le contenu des paquets, ne résout pas les noms d’hôte et ne tient aucun journal DNS, d’URL ou de trafic.

## Ai-je besoin d’un compte ? {/* #do-i-need-an-account */}

Le pare-feu, l’import et le signalement de Cage Packs fonctionnent sans compte. La sauvegarde en ligne, l’assistance dans l’appli et la publication d’un Cage Pack demandent une connexion Google, car leurs données ont besoin d’un propriétaire.

## Ai-je besoin d’un forfait ? {/* #do-i-need-a-plan */}

Non. Le blocage, les profils, les horaires, les accès temporaires, le widget, le bouton des réglages rapides et le journal des événements fonctionnent sur le téléphone, avec tous les forfaits, avec ou sans compte.  [Forfaits, Family et parrainage](./plans-and-family.md) présente ce qu’ajoutent Plus et Family.

## Qu’est-ce que Demander à NetCage ? {/* #what-is-ask-netcage */}

Demander à NetCage répond à partir de la documentation publique et donne les liens des pages utilisées. Seule votre question est envoyée ; votre téléphone, vos applis et votre compte restent en dehors.  Voir [Demander à NetCage et Parler](./ask-and-speak.md).

## Bloquer une appli change-t-il l’appli elle-même ? {/* #does-caging-an-app-change-the-app-itself */}

Non. Le blocage n’agit que sur le routage réseau. L’appli n’est ni modifiée, ni désactivée, ni vidée, ni désinstallée. Rendre Internet au dernier package bloqué d’un UID Android partagé redonne à cet UID sa route normale.

## Puis-je bloquer les données mobiles mais garder le Wi-Fi ? {/* #can-i-block-mobile-data-but-allow-wi-fi */}

Oui. La ligne Bloquer sur, dans la page d’une appli, a un interrupteur pour chaque réseau. La règle se vérifie par rapport au réseau par défaut du téléphone à cet instant, et non au réseau de chaque socket.

## Le blocage survit-il à un redémarrage ? {/* #will-the-cage-survive-a-reboot */}

Oui, si Lancer au démarrage est activé, si l’interrupteur général est allumé et si une règle enregistrée ou un horaire est actif. Le réglage VPN permanent d’Android est une autre façon de démarrer le service ; les contrôles d’arrière-plan du fabricant peuvent tout de même gêner.

## Le blocage s’est arrêté tout seul. Pourquoi ? {/* #the-cage-stopped-by-itself-why */}

Vérifiez si un autre VPN a pris l’emplacement, si Android a arrêté le service de premier plan, et si toutes les applis choisies ont en ce moment Internet ou sont en pause. Réglez la cause indiquée dans NetCage, puis relancez le blocage ; les applis choisies utilisent leur route normale tant que le service VPN est arrêté, à condition que le réglage Bloquer les connexions sans VPN d’Android reste désactivé.

## Que se passe-t-il si je désinstalle une appli que j’avais bloquée ? {/* #what-happens-when-i-uninstall-an-app-i-had-caged */}

NetCage supprime sa règle et la retire de vos profils et de vos horaires. Mettre à jour une appli ne supprime rien. Une sauvegarde rétablie peut tout de même apporter des règles pour des applis que ce téléphone n’a pas. Vous pouvez les supprimer sous Règles d’applis absentes.

## Pourquoi NetCage a-t-il besoin de voir toutes les applis installées ? {/* #why-does-netcage-need-full-installed-app-access */}

Un pare-feu par application doit énumérer les applis activées capables d’utiliser Internet, y compris les packages d’arrière-plan et sans icône qu’une recherche ciblée oublie. L’inventaire complet reste sur ce téléphone ; seuls les noms des packages sur lesquels vous agissez peuvent en sortir, par une sauvegarde ou la publication d’un Cage Pack.

## NetCage envoie-t-il le trafic bloqué à un serveur VPN ? {/* #does-netcage-send-caged-traffic-to-a-vpn-server */}

Non. NetCage renvoie un refus local et ne transmet aucun trafic bloqué. Par ailleurs, il se connecte pour sa propre mesure d’utilisation et ses rapports de plantage, et peut se connecter pour les fonctions facultatives : compte, assistance, sauvegarde, annonces, mises à jour et Cage Packs.

## Que se passe-t-il quand j’importe un Cage Pack ? {/* #what-happens-when-i-import-a-cage-pack */}

L’import crée un profil modifiable et le laisse désactivé. Vous pouvez regarder les applis correspondantes avant de décider de l’activer.

## Pourquoi Android affiche-t-il une notification VPN permanente ? {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android exige que le VPN actif tourne comme service de premier plan. Si ce service s’arrête, les applis choisies retrouvent leur route réseau normale jusqu’à ce que vous relanciez le blocage, à condition que le réglage Bloquer les connexions sans VPN d’Android reste désactivé.
