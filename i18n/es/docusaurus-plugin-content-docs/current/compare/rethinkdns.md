---
title: "Si vienes de Rethink DNS + Firewall"
description: "Rethink es resolución DNS, firewall y cliente WireGuard en una app. NetCage reemplaza solo el firewall. Qué pasa con tu DNS y tus túneles si cambias."
sidebar_label: "Desde Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

Rethink te conviene si quieres DNS cifrado, listas de bloqueo y WireGuard en la misma app, y no te molesta configurarlos. NetCage te conviene si solo quieres quitarles internet a ciertas apps y dejar fuera el DNS, los servidores VPN y las listas de bloqueo.

## ¿Qué reemplazaría NetCage de Rethink? {/* #what-would-netcage-replace-in-rethink */}

Una de sus tres partes. Rethink combina un servidor de resolución DNS cifrado, un firewall y conexiones WireGuard; NetCage es solo un firewall por aplicación, y más limitado que el de Rethink. No configura ningún servidor DNS, no se conecta a ningún servidor VPN y no tiene listas de bloqueo. Si usas Rethink por el DNS o por WireGuard, aquí nada ocupa su lugar.

Usar los dos a la vez puede que tampoco funcione. Android permite una VPN a la vez, así que mientras Rethink ocupa ese espacio, NetCage no puede.

## ¿Qué partes de Rethink echarías de menos? {/* #which-parts-of-rethink-would-you-miss */}

- **El DNS cifrado y las listas de bloqueo.** Si elegiste un servidor DNS en Rethink, quédate con Rethink. NetCage no configura ninguno, así que tus apps en línea
  vuelven a usar el que les dé tu red.
- **WireGuard.** NetCage no se conecta a ningún servidor. Quien usa WireGuard y se pasa pierde el túnel.
- **Una regla solo para el segundo plano.** La página de Rethink en F-Droid dice que usa el servicio de accesibilidad de Android para saber qué apps están en segundo
  plano. NetCage no lo mira: a una app sin internet se le rechaza todo, esté o no en pantalla.

Quien sale ganando es quien abrió una vez los ajustes de Rethink, bloqueó tres apps y nunca volvió.

## ¿Qué pasa cuando NetCage toma el relevo? {/* #what-happens-when-netcage-takes-over */}

1. Anota las apps que bloquea Rethink y desconecta cualquier túnel WireGuard que todavía necesites en otro lugar.
2. Acepta la solicitud de VPN de Android en NetCage. Rethink pierde el espacio, y con él se detienen sus tres trabajos, no solo el firewall. Este es el paso que hay que
   pensar primero.
3. Abre un navegador y comprueba que la web sigue cargando. Ahora usas el DNS propio de tu red.
4. [Córtales internet a tus apps](../caging-apps.md#how-do-i-cage-one-app). Sus solicitudes de DNS
   [se rechazan junto con todo lo demás](../limitations.md#what-happens-to-dns), así que no hay nada que ajustar.

Si quieres volver a Rethink, conéctalo otra vez. NetCage indica que otra VPN tomó el control y conserva tu selección.

## ¿Qué páginas responden las preguntas de quien usa Rethink? {/* #which-pages-answer-a-rethink-users-questions */}

Los ajustes de Rethink no se trasladan, así que volverías a elegir tus apps. Empieza por el DNS, porque es la costumbre que más cambia:

- [¿Qué pasa con el DNS?](../limitations.md#what-happens-to-dns): la primera pregunta si sueles elegir tu servidor DNS.
- [Cortar internet a las apps](../caging-apps.md): el interruptor por app, que es todo lo que tiene NetCage.
- [Cómo funciona](../how-it-works.md): por qué el túnel no tiene nada al otro lado.

## ¿Qué declara cada una? {/* #what-does-each-one-state */}

Las respuestas de Rethink se leyeron en F-Droid y Google Play el 20 de diciembre de 2026, y las de NetCage, en su código. Una fila queda sin respuesta del lado de Rethink porque ninguna de las dos páginas dice si necesita root.

| Función | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| Bloquea el internet de una app elegida | Sí ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Sí |
| Sigue bloqueando con la app en segundo plano | Sí ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Sí |
| No necesita root | No se indica en las páginas que revisamos | Sí |
| Código abierto | Sí ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | No |
| Muestra anuncios | No ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | En parte. Solo promociones de las apps del propio desarrollador. Sin red publicitaria. |
| Compras dentro de la app | Sí ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | No |

## ¿Cuánto cuesta Rethink? {/* #what-does-rethink-cost */}

| Plan | Precio | Según la fuente | Fuente | Revisado |
|---|---|---|---|---|
| App | Gratis | Instalación gratuita en Google Play; la ficha accesible hoy indica compras dentro de la app, pero no muestra el precio de cada una. El sitio oficial describe la app para Android como gratuita y de código abierto | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 de diciembre de 2026 |

El sitio web de Rethink también menciona un nivel de pago para su DNS en la nube, que es aparte de la app. NetCage tiene [sus propios planes](https://netcage.aoneahsan.com/pricing), y ninguno cambia lo que hace el firewall.

## ¿Dónde puedo comprobarlo? {/* #where-can-i-check-this */}

- [La página de Rethink: DNS + Firewall + VPN](https://rethinkdns.com/)
- [Rethink en F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Rethink en Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [La comparación en el sitio web de NetCage](https://netcage.aoneahsan.com/compare/rethinkdns)
- [Todas las comparaciones](./index.md)
