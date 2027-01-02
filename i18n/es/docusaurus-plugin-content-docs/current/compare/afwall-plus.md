---
title: "De AFWall+ a un corte sin root"
description: "AFWall+ necesita root y deja libre el espacio de VPN. NetCage no necesita root y ocupa ese espacio. Cuándo conviene cada opción y cómo salir de iptables."
sidebar_label: "Desde AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

AFWall+ es la herramienta adecuada en un teléfono con root: reglas de iptables, perfiles e integración con Tasker, sin ocupar el espacio de VPN de Android. NetCage es para un teléfono sin root. Su motor con soporte usa el espacio de VPN y no pide nada más.

## ¿Qué pierdes al dejar iptables? {/* #what-do-you-give-up-by-leaving-iptables */}

El espacio de VPN libre. AFWall+ escribe reglas de iptables en un teléfono con root y no toca ese espacio; el motor con soporte de NetCage lo ocupa y no necesita root. Con NetCage activo no puedes usar ninguna otra VPN, y AFWall+ nunca te pidió elegir.

NetCage sí incluye un motor root, pero es opcional, experimental y nunca ha funcionado en un equipo con root. No planees una mudanza en torno a él.

## ¿Tu teléfono sigue teniendo root? {/* #is-your-phone-still-rooted */}

Eso decide casi todo.

- **Con root y usas una VPN:** quédate con AFWall+. Trabaja por debajo del espacio de VPN, así que tu VPN sigue en marcha. Con NetCage tendrías que
  elegir una de las dos.
- **Con root y con reglas para itinerancia, LAN o tráfico de VPN:** quédate también. NetCage conoce dos redes, Wi-Fi y datos móviles.
- **Ya no tiene root,** porque el teléfono es nuevo o una actualización lo quitó: AFWall+ no puede funcionar ahí. NetCage sí, en Android 8.0 o
  posterior.

## ¿Cómo paso de iptables al espacio de VPN? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. Apaga el firewall dentro de AFWall+ mientras el teléfono todavía tiene root. Con dos juegos de reglas sobre una misma app cuesta saber cuál rechazó
   una conexión.
2. Desconecta tu VPN, si usas una, y decide si puedes vivir sin ella. NetCage necesita ese espacio.
3. Corta internet a las apps y luego rehaz cada perfil de AFWall+ como un [perfil de NetCage](../profiles.md#how-do-i-create-a-profile).
4. Donde una tarea de Tasker cambiaba de perfil en AFWall+, usa un [horario](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule).
   Los horarios van solo por día y hora. NetCage no se integra con Tasker.

## ¿Dónde quedan tus costumbres de AFWall+? {/* #where-do-your-afwall-habits-land */}

Tus reglas se quedan en AFWall+, porque NetCage no tiene con qué importarlas. Estas páginas muestran qué configurarías en su lugar:

- [¿Por qué solo puede funcionar una VPN?](../limitations.md#why-can-only-one-vpn-run): lo que cedes a cambio de no necesitar root.
- [Cómo funciona](../how-it-works.md): lo que sustituye aquí a iptables.
- [Horarios y pases temporales](../schedules-and-day-passes.md): lo más parecido que tiene NetCage a los perfiles de AFWall+ y a Tasker.

## ¿Qué declara cada una? {/* #what-does-each-one-state */}

Las respuestas de AFWall+ salen de sus páginas en F-Droid y Google Play, leídas el 2 de enero de 2027; las de NetCage, de su código. La fila del root es la primera que conviene leer.

| Función | AFWall+ | NetCage |
|---|---|---|
| Bloquea el internet de una app elegida | Sí ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Sí |
| Sigue bloqueando con la app en segundo plano | No se indica en las páginas que revisamos | Sí |
| No necesita root | No ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Sí |
| Código abierto | Sí ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | No |
| Muestra anuncios | No ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | En parte. Solo promociones de las apps del propio desarrollador. Sin red publicitaria. |
| Compras dentro de la app | No ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | No |

## ¿Cuánto cuesta AFWall+? {/* #what-does-afwall-cost */}

| Plan | Precio | Según la fuente | Fuente | Revisado |
|---|---|---|---|---|
| App | Gratis | Instalación gratuita en Google Play, sin indicación de anuncios ni de compras dentro de la app | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 de enero de 2027 |
| AFWall+ (Donate) | 9.99 US$ una sola vez | La edición de pago en Google Play de Estados Unidos. El README de GitHub la enlaza como clave de desbloqueo; añade la importación de preferencias de AFWall+ y estadísticas del registro | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 de enero de 2027 |

Del lado de NetCage no hay clave de desbloqueo. Todas las funciones del firewall están en la app gratuita, y [Plus y Family](../plans-and-family.md) son para la cuenta en línea.

## ¿Dónde puedo comprobarlo? {/* #where-can-i-check-this */}

- [La página de AFWall+](https://github.com/ukanth/afwall)
- [AFWall+ en F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [AFWall+ en Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [La comparación en el sitio web de NetCage](https://netcage.aoneahsan.com/compare/afwall-plus)
- [Todas las comparaciones](./index.md)
