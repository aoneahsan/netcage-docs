---
title: Widgets y el botón de Ajustes rápidos
description: Controla el corte sin abrir la app, con un botón de Ajustes rápidos para el interruptor general y un widget de inicio con un interruptor para cada app que fijes.
sidebar_position: 7
tags: [widgets, quick-settings, usage]
---

Hay dos controles que funcionan sin abrir NetCage: un **botón de Ajustes rápidos**, en el panel de notificaciones, y un
**widget de la pantalla de inicio**.

## ¿Cómo uso el interruptor general desde Ajustes rápidos? {/* #how-do-i-control-the-master-switch-from-quick-settings */}

El botón es el interruptor general. Al tocarlo se enciende o se apaga el corte entero, y su subtítulo dice en qué estado está: cuántas apps
están sin internet cuando el corte está activo, o por qué no lo está.

Refleja el estado **verificado** y no un ajuste recordado. Es normal que Android dibuje un botón en un proceso creado segundos antes, con la app
cerrada desde hace rato, así que el botón le pregunta al motor qué está funcionando de verdad antes de mostrarse. Por eso nunca ofrece “encender”
un corte que ya está activo ni da por bueno un túnel que perdió el permiso.

Dos casos se comportan de forma especial:

- **Falta el permiso de VPN.** El consentimiento necesita una pantalla visible y un botón no lo es, así que abre NetCage en lugar de no hacer nada
  sin avisar.
- **Ninguna app sin internet.** No hay nada que establecer, así que el botón se queda inactivo.

El subtítulo se muestra en Android 10 y posteriores; en Android 8 y 9 el botón muestra solo su nombre y su estado.

### ¿Cómo añado el botón de Ajustes rápidos? {/* #how-do-i-add-the-quick-settings-tile */}

En **Android 13 y posteriores**, **Ajustes › Avanzado › Añade el botón de NetCage desde el cuadro de Android** le pide a Android que te ofrezca el
botón directamente.

En versiones anteriores a Android 13 el botón también existe: abre el panel, edita los botones y arrastra **NetCage** desde los disponibles.

## ¿Cómo controlo apps desde la pantalla de inicio? {/* #how-do-i-control-apps-from-the-home-screen */}

Añádelo como cualquier otro: mantén pulsada la pantalla de inicio › Widgets › NetCage.

Hay un solo widget con dos diseños realmente distintos, según el tamaño que le des:

- **Pequeño**: el control general y el número de apps sin internet, y nada más. Cualquier otra cosa se vería cortada a ese tamaño, y una fila
  cortada es peor que una que no está.
- **Mediano**: la fila general y un interruptor directo para cada app que fijaste. Muestra tres como máximo; a partir de ahí el widget dice
  **+N apps más**.

Cuando no hay ningún corte dice *Ninguna app sin internet*. Si falta el permiso de VPN dice *Abre NetCage para permitir la VPN*. Cuando no hay apps
fijadas, el widget mediano dice *Fija apps desde la página de cada una*.

Igual que el botón, el widget lee el estado real del motor y no una marca guardada, así que un widget reconstruido en un proceso nuevo muestra lo que
está funcionando de verdad.

### ¿Cómo fijo apps en el widget? {/* #how-do-i-pin-apps-to-the-widget */}

Abre la vista de detalle de una app y usa **Fijar en el widget**; **Quitar del widget** la retira. Una fila fijada en el widget corta o devuelve
internet a esa app directamente, sin abrir NetCage.

Las apps fijadas forman parte de la configuración, así que se exportan y se importan con ella. Si activas la copia de seguridad de la cuenta, también
se guardan con esa configuración por versiones para recuperarlas en otro teléfono.

## Mientras termina una importación {/* #while-an-import-is-being-finished */}

Si se interrumpió la importación de una configuración, los dos controles dicen **Terminando una importación** y no responden hasta que acaba. Mientras las
dos mitades de una configuración no coinciden, un toque no puede hacer nada seguro, así que ninguno ofrece un control que no podría cumplir.
