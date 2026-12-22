---
title: "Vérifier une licence NetCage en marque blanche"
sidebar_label: "Vérifier une licence"
description: "Comment n’importe qui peut vérifier une licence NetCage en marque blanche, par sa clé ou par le domaine d’une copie sous licence, et ce que montre la vérification."
sidebar_position: 5
tags: [white-label, verification]
last_update:
  date: 2026-12-20
---

Chaque copie sous licence porte une clé, et son site fournit un fichier de licence. N’importe qui peut vérifier l’un ou l’autre sur la [page de vérification](https://netcage.aoneahsan.com/verify-license). La vérification est assurée par notre service de licences.

## Par clé {/* #by-key */}

Collez la clé. La réponse est l’une de celles-ci : valide, délivrée et encore en cours de mise en place, révoquée, ou aucune licence avec cette clé. Une licence valide montre à qui elle est destinée, ses plateformes, ses domaines, sa date de délivrance et la date jusqu’à laquelle courent ses mises à jour.

## Par domaine {/* #by-domain */}

Saisissez l’hôte du site de la copie, comme `app.example.com`. Le service récupère le fichier de licence sur cet hôte en HTTPS et vérifie la clé qu’il désigne. La réponse dit si le domaine est sous licence, fournit une licence qui ne le couvre pas, fournit un fichier qui ne désigne aucune licence valide, ne fournit aucun fichier, ou n’a pas pu être joint.

## Que faire de la réponse ? {/* #what-should-i-do-with-the-answer */}

| La vérification dit | Ce que cela veut dire pour vous |
|---|---|
| Valide | L’entreprise nommée a une licence pour les domaines et plateformes indiqués. Si vous achetez ou utilisez l’appli par quelqu’un d’autre, demandez-lui pourquoi |
| Délivrée, encore en cours de mise en place | La licence est payée, et la copie n’est pas encore sortie. Une appli d’allure finie avec cette réponse mérite une question |
| Révoquée | La licence a pris fin, pour un usage hors de ses conditions ou sur un domaine qu’elle ne couvrait pas |
| Aucune licence avec cette clé | Vérifiez d’abord que la clé est bien saisie, puis demandez le certificat au vendeur |
| Le domaine ne fournit aucun fichier, ou ne peut pas être joint | Rien n’est prouvé, ni dans un sens ni dans l’autre. Le site est peut-être en panne ou le fichier absent. Essayez la clé |

La vérification porte sur la licence, pas sur le fichier de votre téléphone. Elle ne peut pas vous dire si un APK téléchargé a été modifié. Pour cela, comparez le SHA-256 du fichier à la valeur donnée par son éditeur.

## Le fichier de licence {/* #the-licence-file */}

Le site d’une copie sous licence fournit `/.well-known/netcage-white-label-license.json` :

```json
{
  "$schema": "netcage-white-label-license",
  "product": "NetCage",
  "publicKey": "NETCAGE-WL-…",
  "client": "The buyer's company",
  "domain": "app.example.com",
  "verifyUrl": "https://netcage.aoneahsan.com/verify-license?key=NETCAGE-WL-…",
  "issuedAt": "…"
}
```

Le même dossier fournit le certificat de licence sous le nom `netcage-white-label-license.pdf`. Nous ajoutons les deux fichiers quand nous déployons la copie ; l’acheteur ne les écrit pas.

## Ce qu’une vérification ne montre jamais {/* #what-a-check-never-shows */}

Une adresse e-mail, un numéro de téléphone ou un prix. Seulement ce qui est public : le nom du client, les domaines sous licence, les plateformes, le statut et les dates.
