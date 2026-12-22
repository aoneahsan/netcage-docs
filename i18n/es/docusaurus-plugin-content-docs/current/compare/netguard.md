---
title: "Si vienes de NetGuard"
description: "NetGuard filtra por dirección y guarda un registro de tráfico; NetCage solo apaga la app entera. A quién le conviene quedarse y cómo trasladar tus reglas a mano."
sidebar_label: "Desde NetGuard"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

NetGuard es el que conviene conservar si quieres un firewall de código abierto que ya está en Google Play y F-Droid, con filtrado opcional por dirección y registros de tráfico. NetCage es más limitado: un interruptor por app y nada que ajustar. Las conexiones de una app sin internet se rechazan en este teléfono, en primer y segundo plano, y el resto del teléfono sigue en línea.

## ¿Dónde llega más lejos NetGuard? {/* #where-does-netguard-go-further */}

Dentro de una app. Los dos deciden el acceso a internet app por app sin root, pero las funciones de pago de NetGuard añaden filtrado por dirección, y puede guardar registros de tráfico. NetCage no tiene reglas por dirección ni registro de tráfico: a una app sin internet se le rechaza todo, y una app con internet no se toca.

Android le da su espacio de VPN a una sola app a la vez. Si lo tiene NetGuard en tu teléfono, NetCage no puede funcionar a su lado.

## ¿A quién le conviene quedarse con NetGuard? {/* #who-should-stay-with-netguard */}

- **Dejas que una app llegue a unas direcciones y a otras no.** Esa regla no tiene equivalente aquí. En NetCage la app está en línea o no tiene
  internet.
- **Lees el registro de tráfico.** El [registro de eventos](../settings-and-data.md#how-do-i-read-the-event-log) de NetCage anota lo que hizo el
  corte, como un horario que empieza, y nunca a qué intentó llegar una app.
- **Quieres leer el código o actualizar desde una tienda.** NetGuard está en F-Droid y Google Play. NetCage es de código cerrado y se distribuye como un APK de
  su propio sitio web.

Cambia si tu configuración de NetGuard es una lista de apps bloqueadas y nada más. Entonces lo que añade NetCage, como los
[perfiles](../profiles.md) y los [horarios](../schedules-and-day-passes.md), es el motivo para molestarse.

## ¿Cómo traslado mis reglas de NetGuard? {/* #how-do-i-carry-my-netguard-rules-over */}

1. En NetGuard, anota qué apps bloqueaste solo en Wi-Fi y cuáles solo en datos móviles. Volverás a configurarlas a mano.
2. [Instala NetCage](../install-and-setup.md#how-do-i-install-netcage) y acepta la solicitud de VPN de Android. Android le da el espacio a NetCage, y NetGuard deja
   de filtrar en ese momento.
3. Córtales internet a las mismas apps. Un corte nuevo bloquea las dos redes, así que abre las que anotaste y cambia
   [Cortar internet en](../caging-apps.md#how-do-i-change-one-apps-rule).
4. NetGuard puede dejar pasar una app mientras la pantalla está encendida. NetCage no tiene esa excepción. Un
   [pase temporal](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) de unos minutos es lo más parecido.

## ¿Qué páginas de aquí corresponden a NetGuard? {/* #which-pages-here-map-to-netguard */}

NetCage no importa ningún ajuste de NetGuard, así que vuelves a elegir tus apps. Estas tres páginas cubren lo que cambia:

- [Cómo funciona](../how-it-works.md): el túnel sumidero, la parte más cercana a lo que ya conoces de NetGuard.
- [Cortar internet a las apps](../caging-apps.md): la lista y el interruptor, con reglas para Wi-Fi y datos móviles al lado, igual que en NetGuard.
- [Limitaciones](../limitations.md): lo que pierdes al no tener reglas por dirección.

## ¿Qué declara cada una? {/* #what-does-each-one-state */}

La columna de NetGuard se leyó en su propio sitio, F-Droid y Google Play el 20 de diciembre de 2026. La de NetCage sale de su código.

| Función | NetGuard | NetCage |
|---|---|---|
| Bloquea el internet de una app elegida | Sí ([netguard.me](https://netguard.me/)) | Sí |
| Sigue bloqueando con la app en segundo plano | Sí ([netguard.me](https://netguard.me/)) | Sí |
| No necesita root | Sí ([netguard.me](https://netguard.me/)) | Sí |
| Código abierto | Sí ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | No |
| Muestra anuncios | No ([netguard.me](https://netguard.me/)) | En parte. Solo promociones de las apps del propio desarrollador. Sin red publicitaria. |
| Compras dentro de la app | Sí ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | No |

## ¿Cuánto cuesta NetGuard? {/* #what-does-netguard-cost */}

| Plan | Precio | Según la fuente | Fuente | Revisado |
|---|---|---|---|---|
| App | Gratis | Instalación gratuita en Google Play; la ficha accesible hoy indica compras dentro de la app, pero no muestra el precio de cada una | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 de diciembre de 2026 |
| Funciones pro fuera de Google Play | 0.10 € una sola vez | Una donación única de 0.10 EUR o más desbloquea las funciones pro una vez; 7 EUR o más las desbloquea en todos tus dispositivos | [netguard.me](https://netguard.me/) | 20 de diciembre de 2026 |

El firewall de NetCage también es gratuito. Sus [planes de pago](../plans-and-family.md#what-do-plus-and-family-add) son para el historial de copias y otro espacio en línea.

## ¿Dónde puedo comprobarlo? {/* #where-can-i-check-this */}

- [La página de NetGuard](https://netguard.me/)
- [NetGuard en F-Droid](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [NetGuard en Google Play](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [La comparación en el sitio web de NetCage](https://netcage.aoneahsan.com/compare/netguard)
- [Todas las comparaciones](./index.md)
