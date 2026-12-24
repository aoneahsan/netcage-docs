---
title: "Actualiza el APK de NetCage, paso a paso"
sidebar_label: Actualizaciones
description: "NetCage es un APK, así que ninguna tienda lo actualiza por ti. Cómo instalar una versión sobre otra, por qué Android puede rechazarla y qué cambian los archivos."
sidebar_position: 8.6
tags: [updates, release]
last_update:
  date: 2026-12-20
---

NetCage te avisa cuando sale una versión nueva. La acción Actualizar abre la descarga del APK firmado del sitio web de NetCage.

## ¿Por qué NetCage me pide actualizar? {/* #why-does-netcage-ask-me-to-update */}

Porque una versión fue reemplazada. Con una actualización normal verás “Hay una versión nueva de NetCage. Será obligatoria la próxima vez que abras la app.” Con
una urgente, NetCage muestra “Hay que actualizar esta versión” con el motivo, y se queda en esa pantalla hasta que se actualice.

## ¿Cómo actualizo NetCage? {/* #how-do-i-update-netcage */}

1. Usa la acción Actualizar de la app, o vuelve al [sitio web de NetCage](https://netcage.aoneahsan.com/download).
2. Lee [qué cambió](./changelog.md), si quieres saberlo antes. El [canal de versiones](/feed) tiene la misma lista para un lector de feeds.
3. Compara el SHA-256 del archivo con el valor de la página de inicio del sitio web.
4. Abre el archivo e instálalo sobre la copia que ya tienes. No la desinstales antes: al quitar la app se borran las reglas guardadas en este teléfono.
5. Abre NetCage y comprueba que el encabezado sigue diciendo **Corte activo**. Las apps a las que les cortaste internet están en línea mientras el corte está
   detenido, así que míralo antes de guardar el teléfono.

Guarda una copia de seguridad. Android rechaza un reemplazo cuyo certificado de firma sea distinto del de la copia instalada, así que exporta tu configuración antes de quitar la app anterior e impórtala después de instalar la nueva.

## ¿Por qué Android rechaza la versión nueva? {/* #why-does-android-refuse-the-new-version */}

Casi siempre es por el certificado de firma. Android instala un APK sobre otro solo si los dos se firmaron con la misma clave. NetCage 1.13.0 usa el mismo
certificado que la 1.12.0, así que esa actualización se instala encima sin problema. Una copia que no venga del sitio web de NetCage puede no coincidir, y Android
hace bien en rechazarla.

## ¿Qué cambios llegan sin un APK nuevo? {/* #which-changes-arrive-without-a-new-apk */}

Las correcciones de texto, desde la versión 1.5.0. NetCage descarga archivos firmados con las palabras corregidas cuando lo abres y los usa a partir del siguiente
inicio. Las funciones y los permisos nuevos siempre necesitan un APK nuevo.
[La página de privacidad](./privacy.md#which-providers-can-receive-data) enumera lo que envía esa comprobación.

## ¿Y si no tengo conexión? {/* #what-if-im-offline */}

NetCage sigue funcionando. No se bloquea nada porque una comprobación no haya llegado al servidor; una actualización de la que NetCage ya te avisó sigue aplicándose
la próxima vez que lo abras.

## ¿El sitio web se actualiza igual? {/* #does-the-website-update-the-same-way */}

Sí, y casi siempre sin preguntar: una pestaña abierta pasa a la versión nueva en el siguiente cambio de página. Si una versión fue reemplazada, el sitio te pide
actualizar; al hacerlo se vuelve a cargar la página.

Relacionado: [Registro de cambios](./changelog.md) · [Ajustes y datos](./settings-and-data.md)
