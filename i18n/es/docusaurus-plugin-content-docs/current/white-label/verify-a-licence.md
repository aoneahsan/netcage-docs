---
title: "Comprobar una licencia de marca blanca de NetCage"
sidebar_label: "Comprobar una licencia"
description: "Cómo puede comprobar cualquiera una licencia de marca blanca de NetCage, por su clave o por el dominio de la copia, y qué muestra la comprobación sobre ella."
sidebar_position: 5
tags: [white-label, verification]
last_update:
  date: 2026-12-20
---

Cada copia con licencia lleva una clave, y su sitio web sirve un archivo de licencia. Cualquiera puede comprobar una u otro en la [página de comprobación](https://netcage.aoneahsan.com/verify-license). De la comprobación se encarga nuestro servicio de licencias.

## Por clave {/* #by-key */}

Pega la clave. La respuesta es una de estas: válida, emitida y todavía en preparación, revocada, o ninguna licencia con esa clave. Una licencia válida muestra para quién es, sus plataformas, sus dominios, cuándo se emitió y hasta cuándo tiene actualizaciones.

## Por dominio {/* #by-domain */}

Escribe el host del sitio web de la copia, como `app.example.com`. El servicio descarga de ese host el archivo de licencia por HTTPS y comprueba la clave que nombra. La respuesta dice si el dominio tiene licencia, si sirve una licencia que no lo cubre, si sirve un archivo que no nombra ninguna licencia válida, si no sirve ningún
archivo o si no se pudo llegar a él.

## ¿Qué hago con la respuesta? {/* #what-should-i-do-with-the-answer */}

| La comprobación dice | Qué significa para ti |
|---|---|
| Válida | La empresa nombrada tiene licencia para los dominios y plataformas de la lista. Si compras o usas la app por medio de otra persona, pregúntale por qué |
| Emitida y todavía en preparación | La licencia está pagada y la copia aún no ha salido. Una app que parece terminada y da esta respuesta merece una pregunta |
| Revocada | La licencia se terminó, por usarse fuera de sus términos o en un dominio que no cubría |
| Ninguna licencia con esa clave | Revisa primero si hay errores al escribir la clave y luego pídele el certificado a quien te la vendió |
| El dominio no sirve ningún archivo o no se puede llegar a él | No queda probado nada en ningún sentido. El sitio puede estar caído o faltar el archivo. Prueba con la clave |

La comprobación trata de la licencia, no del archivo que hay en tu teléfono. No puede decirte si un APK que descargaste fue alterado. Para eso, compara el SHA-256 del archivo con el valor que da quien lo publica.

## El archivo de licencia {/* #the-licence-file */}

El sitio web de una copia con licencia sirve `/.well-known/netcage-white-label-license.json`:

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

La misma carpeta sirve el certificado de la licencia como `netcage-white-label-license.pdf`. Los dos archivos los añadimos nosotros al publicar la copia; quien compra no los escribe.

## Lo que una comprobación nunca muestra {/* #what-a-check-never-shows */}

Un correo electrónico, un número de teléfono o un precio. Solo lo que es público: el nombre del cliente, los dominios con licencia, las plataformas, el estado y las fechas.
