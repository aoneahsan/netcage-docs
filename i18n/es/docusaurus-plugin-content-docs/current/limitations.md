---
title: "Limitaciones de NetCage y sus motivos"
sidebar_label: Limitaciones
description: "Lo que NetCage no puede hacer y por qué: una VPN a la vez, bloqueo por identificador de usuario, enlaces a otras apps, caché, DNS y el motor root experimental."
sidebar_position: 11
tags: [limitations, troubleshooting]
---

Son propiedades del método, no errores. La mayoría se deriva directamente de [cómo funciona](./how-it-works.md), y ninguna se
puede evitar desde NetCage.

## ¿Por qué solo puede funcionar una VPN? {/* #why-can-only-one-vpn-run */}

Android permite una sola VPN. Mientras NetCage está activo no puedes usar otra, y conectar otra VPN le quita el permiso a NetCage.

Ese caso se muestra en vez de ocultarse: la app indica *Otra VPN tomó el control y NetCage se detuvo. Android solo permite una VPN
a la vez.* y no lo reintenta sin parar.

## ¿Por qué algunas apps se cortan juntas? {/* #why-are-some-apps-caged-together */}

Las rutas por app de Android se basan en identificadores de usuario, no en paquetes. Las apps instaladas con un mismo
identificador se quedan sin internet juntas, y no hay forma de separarlas.

Cuando es el caso, la vista de detalle nombra a las demás del grupo para que veas exactamente qué más se ve afectado.

## ¿Por qué un enlace a otra app todavía se conecta? {/* #why-can-a-handoff-still-connect */}

Si una app sin internet abre un enlace en un navegador que está fuera del UID de Android con internet cortado, quien descarga es ese navegador,
por su ruta normal. Lo mismo pasa con todo lo que se entrega a otra app fuera del UID con internet cortado.

## ¿Por qué sigue ahí el contenido en caché? {/* #why-does-cached-content-remain */}

Bloquear la red no borra lo que una app ya descargó. Una app sin internet puede seguir mostrando artículos, imágenes o
publicaciones que cargó antes.

## ¿Por qué dice Android que la VPN no tiene internet? {/* #why-does-android-say-the-vpn-has-no-internet */}

Android prueba las redes VPN y puede indicar esto. Es correcto: el túnel de verdad no tiene internet, porque no hay nada al otro
lado. Es solo un aviso y no hay nada roto.

## ¿Qué pasa con el DNS? {/* #what-happens-to-dns */}

NetCage no configura ningún servidor DNS. Una app sin internet puede heredar el servidor de nombres de la red predeterminada, pero
su paquete de DNS entra en el mismo túnel y recibe un rechazo local. NetCage no lee ni registra el nombre de host que pidió la app. Desde la versión 1.14.0, **Menos anuncios** puede hacer que Android pregunte a AdGuard DNS, un servicio que no gestionamos nosotros y que rechaza los servidores de anuncios conocidos.

## ¿Por qué las reglas siguen la red predeterminada? {/* #why-do-transport-rules-follow-the-default-network */}

“Cortar solo en datos móviles” se evalúa con la **red predeterminada de Android en ese momento**. Una app de terceros no puede ver
qué red usa cada conexión, así que la regla es tan precisa como Android le permite a una app, no conexión por conexión.

## ¿Puede el sistema saltarse NetCage? {/* #can-system-networking-bypass-netcage */}

Algunos componentes del sistema pueden saltarse una VPN de terceros. Eso no afecta a lo que hace NetCage: les corta internet a las
apps normales que tú eliges, no a la plataforma.

## ¿Por qué los totales de datos pueden incluir varias apps? {/* #why-can-data-totals-cover-several-apps */}

Las cifras de **Datos usados** vienen de la cuenta que lleva Android, que es por identificador de usuario. Cuando varias apps
comparten uno, la cifra las incluye a todas, y la vista de detalle lo dice.

El acceso a los datos de uso es opcional; negarlo no cambia nada del corte: simplemente no ves los totales.

## ¿NetCage copia los chats RCS? {/* #does-netcage-copy-rcs-chats */}

NetCage solo copia SMS. Los chats RCS de Google Messages no se copian.

## ¿Qué apps puede mostrar NetCage? {/* #which-apps-can-netcage-list */}

La lista solo muestra apps que piden el permiso `INTERNET` de Android, y solo las que de verdad pueden funcionar. Las apps
desactivadas, las que Play archivó automáticamente y el propio NetCage no aparecen nunca. Mira
[Cortar internet a las apps](./caging-apps.md#what-appears-in-the-list).

## ¿Por qué dejar apagado “Bloquear conexiones sin VPN”? {/* #why-should-block-connections-without-vpn-stay-off */}

La opción **Bloquear conexiones sin VPN** de Android descartaría todo el tráfico fuera de la VPN. Como el túnel de NetCage lleva
solo los UID de Android con internet cortado, activarla deja sin red a todas las apps fuera de esos UID. Déjala apagada; mira
[Instalación y configuración](./install-and-setup.md#how-do-i-turn-on-always-on-vpn).

## ¿Qué hago si se detiene el corte? {/* #what-should-i-do-if-the-cage-stops */}

Comprueba si otra VPN tomó el espacio, si Android detuvo el servicio en primer plano y si todas las apps que elegiste tienen
internet en este momento o están en pausa. Resuelve la causa que muestra NetCage y vuelve a iniciar el corte. Mientras su servicio
de VPN en primer plano está detenido, las apps elegidas usan su ruta de red normal, siempre que el ajuste
**Bloquear conexiones sin VPN** de Android siga apagado.

Las restricciones de batería y los controles de segundo plano del fabricante pueden detener el servicio. Permite la notificación
permanente, considera la exención de batería y usa VPN siempre activada si el teléfono la ofrece.

## ¿Qué significa el modo root experimental? {/* #what-does-experimental-root-mode-mean */}

NetCage incluye otro motor que, en un dispositivo con root, escribe reglas de firewall directamente en lugar de ocupar el espacio
de VPN. Es opcional, está en **Ajustes › Motor root** y la app lo etiqueta como
*Experimental: no se ha verificado en equipos con root*.

Esa etiqueta es literal: **nunca ha funcionado en un equipo con root**, porque no hubo ninguno disponible para probarlo. La
construcción de sus comandos tiene pruebas unitarias, que no es lo mismo que estar verificado. El motor de VPN sigue siendo el
predeterminado con soporte y el de respaldo.

Si decides activarlo, conviene saber dos cosas, y la app dice las dos:

- NetCage nunca le pide permiso a `su` hasta que tocas **Comprobar si hay root**.
- Las reglas root están en el kernel y no se eliminan con la app. Antes de desinstalar, desactiva root o usa
  **Limpiar reglas root**. Un reinicio también las borra.
