---
title: "Instala y configura NetCage"
sidebar_label: Instalación y configuración
description: Primera apertura, consentimiento de VPN, la tarjeta Termina la configuración, VPN siempre activada, batería, notificaciones y acceso opcional a los datos de uso.
sidebar_position: 3
tags: [setup, permissions, always-on-vpn]
---

NetCage necesita **Android 8.0 o posterior**. No necesita root y no necesita una computadora.

## ¿Cómo instalo NetCage? {/* #how-do-i-install-netcage */}

Descarga el APK firmado para Android del [sitio web de NetCage](https://netcage.aoneahsan.com/download). Antes de abrirlo, compara el SHA-256 del archivo con el valor de la página de inicio. Es posible que Android te pida permitir instalaciones desde el navegador o el gestor de archivos que usaste. NetCage necesita Android 8.0 o posterior.

## ¿Cómo configuro NetCage por primera vez? {/* #how-do-i-set-up-netcage-for-the-first-time */}

Para configurar NetCage, elige una app, lee la explicación sobre la VPN, acepta el consentimiento de VPN de Android y deja
disponible la notificación permanente mientras el corte está activo.

La lista de apps es lo primero que se abre. También es la pantalla principal, donde un aviso titulado
**NetCage cuenta cómo se usa** dice una sola vez que las estadísticas de uso y los informes de fallos están activados desde
la primera apertura. Antes de dar ningún permiso puedes recorrer las apps instaladas y habilitadas que pueden usar internet,
incluidos los paquetes que trabajan en segundo plano y los que no tienen icono en el lanzador. Las apps del sistema solo
aparecen cuando **Mostrar apps del sistema** está activado.

Arriba hay una tarjeta que dice **Empieza con un toque** — *NetCage necesita el espacio de VPN de Android* — con un botón
**Dar permiso**. Al tocarlo se muestra primero la explicación de NetCage:

> NetCage usa el espacio de VPN de Android
>
> Solo las apps de un UID de Android con internet cortado entran en el túnel de NetCage; las apps fuera de esos UID se conectan. NetCage
> examina campos de las cabeceras IP y de transporte para dirigir un rechazo local, sin inspeccionar el contenido ni los
> nombres de host. Ese tráfico no se registra ni se reenvía. Sin el consentimiento de VPN de Android, el corte no puede
> empezar.

Elige **Continuar** y aparece el cuadro de consentimiento de VPN de Android. Ese cuadro es del sistema, no de NetCage; ahí
Android te dice que la app puede supervisar el tráfico de red, que es la advertencia que muestra con cualquier app de VPN.
Elige **Ahora no** y no se pide nada: puedes volver a la tarjeta cuando quieras.

La explicación se muestra una vez. Después de aceptarla, el cuadro de consentimiento se abre directamente.

## ¿Qué falta por configurar? {/* #what-setup-is-still-required */}

Con el permiso de VPN concedido, una tarjeta **Termina la configuración** aparece al principio de la lista mientras falte
algún permiso útil. Solo enumera los pasos que siguen pendientes y ofrece:

- **Todos los pasos**: abre la pantalla de configuración completa.
- **Ahora no**: aparta la tarjeta. Recuerda qué pasos estaban pendientes cuando la cerraste.

La pantalla completa está en **Ajustes › Avanzado › Configuración y permisos** y vuelve a leer cada permiso del sistema cada
vez que la abres. Si cambias algo en los ajustes de Android y regresas, ves el estado real y no una respuesta guardada.

## ¿Qué pasos conviene completar? {/* #which-setup-steps-should-i-complete */}

La pantalla los enumera en este orden. Los pasos que no corresponden a tu versión de Android no se muestran.

### ¿Por qué NetCage necesita permiso de VPN? {/* #why-does-netcage-need-vpn-permission */}

Solo las apps de un UID de Android con internet cortado entran en el túnel de NetCage; las apps fuera de esos UID se conectan. NetCage
examina campos de las cabeceras IP y de transporte para dirigir un rechazo local, sin inspeccionar el contenido ni los nombres
de host. Ese tráfico no se registra ni se reenvía. Sin el consentimiento de VPN de Android, el corte no puede empezar.

Android documenta el consentimiento y las rutas por app en su
[guía de VPN para desarrolladores](https://developer.android.com/develop/connectivity/vpn).

Obligatorio. Sin él no se le puede cortar internet a nada.

### ¿Cómo mantengo activo el corte en segundo plano? {/* #how-do-i-keep-the-cage-active-in-the-background */}

*Dale a NetCage uso de batería sin restricciones para que sea menos probable que Android detenga el corte en segundo plano.*

Muy recomendable. Sin esto, Android puede detener el servicio y el corte se cae sin avisar. **Abrir ajustes de la app** te lleva a la información de NetCage: elige Batería y luego el uso sin restricciones. En Xiaomi, la opción se llama “Sin restricciones”. La exención de Doze, que Android gestiona aparte, es opcional.

### ¿Por qué Android muestra una notificación de VPN permanente? {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android exige que la VPN de NetCage funcione como servicio en primer plano mientras el corte está activo. La versión publicada
declara `systemExempted`, el tipo de servicio en primer plano que corresponde a ese `VpnService` configurado; no declara
`specialUse`. Declarar el tipo no basta por sí solo para que el servicio siga funcionando ni para que su aviso sea visible.

En Android 13 y posteriores, permite las notificaciones para que el aviso de la VPN activa y sus acciones **Pausar 15 min** y
**Detener** sigan a la vista. Cuando pausas el corte, el aviso de pausa ofrece **Reanudar** y **Detener**. Si Android detiene el
servicio en primer plano, todas las apps que elegiste recuperan su ruta de red normal hasta que vuelvas a iniciar el corte,
siempre que el ajuste **Bloquear conexiones sin VPN** de Android siga apagado.

Android describe `systemExempted` y sus condiciones en la
[referencia de tipos de servicio en primer plano](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

### ¿Cómo activo VPN siempre activada? {/* #how-do-i-turn-on-always-on-vpn */}

Este es el mecanismo de permanencia que vale la pena configurar: inicia el corte al encender el teléfono, antes de que se
abran tus apps.

```text
Ajustes › Red › VPN › ⚙ junto a NetCage › VPN siempre activada
```

La pantalla de configuración tiene un botón **Abrir ajustes de VPN** que te lleva ahí.

:::warning[Deja apagado “Bloquear conexiones sin VPN”]
Ese interruptor le ordena a Android descartar todo el tráfico que no pase por la VPN. El túnel de NetCage lleva **solo los UID
de Android con corte**, así que activarlo dejaría sin red a todas las apps fuera de esos UID: justo lo contrario de aquello
para lo que existe NetCage.
:::

Android no le da a ninguna app una manera de leer si VPN siempre activada está encendida, así que NetCage nunca marca este paso
como hecho ni te insiste con él.

## ¿Los horarios necesitan un permiso de alarmas? {/* #do-schedules-need-a-timing-permission */}

No. NetCage no tiene el permiso de alarmas exactas, así que la configuración no incluye ningún paso para eso y no hay nada que
conceder.

Unos minutos antes de que un horario o un pase temporal cambie el corte, una alarma despierta a NetCage y un servicio breve en
primer plano hace el cambio con su propio temporizador. Sin la exención de batería de más arriba, Android puede negarse a
iniciar ese servicio desde el segundo plano. En ese caso hace el cambio una alarma normal, quizá después del minuto que
elegiste.

[Qué pasa en un cambio de horario](./schedules-and-day-passes.md#what-happens-at-a-boundary) recorre toda la secuencia.

## ¿Cómo veo los totales de datos en el teléfono? {/* #how-do-i-show-on-device-data-totals */}

**Ajustes › Avanzado › Permitir el acceso a los datos de uso para ver los totales.**

Con esto aparecen las cifras de **Datos usados** de cada app en la vista de detalle y el orden “Datos usados (7 días)”. Se
concede en los ajustes propios de Android, como permiso especial, así que la app no tiene un cuadro para pedirlo.

El corte nunca depende de ello. Si lo niegas, lo único que cambia es que no ves los totales.

## ¿Cómo hago que el corte empiece con el teléfono? {/* #how-do-i-start-the-cage-with-the-phone */}

**Ajustes › Comportamiento › Inicio automático al encender** recupera el corte después de un reinicio. Junto con VPN siempre
activada, el corte está en marcha antes de que tus apps tengan ocasión de llegar a la red.

## ¿Qué configuro después? {/* #what-should-i-set-up-next */}

- [Cortar internet a las apps](./caging-apps.md): la lista, los filtros, las acciones en grupo y los iconos.
- [Widgets y el botón de Ajustes rápidos](./widgets-and-tile.md): para controlarlo sin abrir la app.
