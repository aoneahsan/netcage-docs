---
title: "Corta internet a las apps: lista y reglas"
sidebar_label: Cortar internet a las apps
description: "La lista de apps, la búsqueda, los filtros y el orden, el corte en grupo, las reglas por red, los iconos, las apps ocultas y las reglas de apps que quitaste."
sidebar_position: 4
tags: [usage, app-list, icons]
---

Cortarle internet a una app es mover un interruptor en su fila de la lista. Todo lo demás de esta página trata de encontrar
rápido la app correcta y de manejar muchas a la vez.

## Qué aparece en la lista {/* #what-appears-in-the-list */}

NetCage muestra las apps instaladas y habilitadas que piden el permiso `INTERNET` de Android. Eso incluye las que no tienen
icono en el lanzador y otros paquetes que trabajan en segundo plano: si un paquete habilitado puede conectarse, tiene que estar
en la lista.

NetCage deja fuera:

- **NetCage.** Nunca aparece en la lista y no se le puede cortar internet.
- **Las apps del sistema**, salvo que actives **Ajustes › Comportamiento › Mostrar apps del sistema**.
- **Las apps desactivadas y archivadas.** Una app congelada con una herramienta de administración del dispositivo o de
  desarrollo, o una que Play archivó automáticamente (quedan el registro y los datos, pero no el APK), no puede funcionar, así
  que no se ofrece para cortarle internet.

Por eso NetCage pide visibilidad completa de los paquetes. Una consulta limitada a las apps con icono omitiría los paquetes en
segundo plano y sin lanzador que un firewall por aplicación tiene que dejarte elegir. La lista completa de lo instalado se
queda en este teléfono; solo pueden salir los nombres de los paquetes sobre los que actúas, mediante una copia de seguridad o
la publicación de un Cage Pack que tú decides.

Android explica la diferencia entre consultar apps concretas y tener una visibilidad más amplia en su
[guía de visibilidad de paquetes](https://developer.android.com/training/package-visibility).

## ¿Cómo le corto internet a una app? {/* #how-do-i-cage-one-app */}

Toca el interruptor de su fila. La fila recibe la etiqueta **Sin internet**, y el encabezado de la pantalla pasa a
**Corte activo** con el número de apps bloqueadas.

Apagar el interruptor general deja tus selecciones exactamente como están: deja de aplicarlas, no borra nada.

## ¿Cómo encuentro la app correcta? {/* #how-do-i-find-the-right-app */}

**Buscar apps** busca por el nombre de la app.

Encima de la lista hay **filtros**. Un filtro solo se ofrece cuando en la lista hay algo que le corresponde, así que nunca tocas
uno que no devuelve nada:

| Grupo | Filtros |
|---|---|
| Alcance | Todas · Sin internet · Con internet · Usuario · Sistema |
| Red | Solo en Wi-Fi · Solo en datos |
| Categoría | Navegadores · Juegos · Redes sociales · Multimedia · Compras · Finanzas · Noticias · Mapas · Productividad |

**Sin internet** quiere decir *bloqueada de verdad en este momento*, a mano o por un horario. Desde la versión 1.14.0 sigue siendo así con el interruptor general apagado, y lo que elegiste no desaparece de la lista.

**Ordenar por** está en el menú de más opciones (⋮), arriba a la derecha: Nombre, Sin internet primero, Instaladas hace poco,
Datos usados (7 días), Cortes más recientes. El orden por datos solo se ofrece cuando se permitió el acceso a los datos de uso;
mira [Instalación y configuración](./install-and-setup.md#how-do-i-show-on-device-data-totals).

## ¿Cómo corto o devuelvo internet a varias apps? {/* #how-do-i-cage-or-release-several-apps */}

Cuando un filtro o una búsqueda deja la lista en dos o más apps, abajo aparece una barra con **Cortar internet (N)** y
**Devolver internet (N)**. Las dos actúan sobre **todo lo que se ve en ese momento**, y eso lo deciden juntos el filtro y el
cuadro de búsqueda. Cada botón aparece solo si va a hacer algo: **Cortar internet**, cuando al menos una app visible tiene
internet; **Devolver internet**, cuando al menos una no lo tiene.

La barra no aparece, a propósito, en la lista sin filtrar, así que no hay manera de dejar sin internet el teléfono entero por
error.

Entonces, “cortar internet a todos los navegadores” es: toca **Navegadores**, toca **Cortar internet**. La confirmación dice
*Selección actualizada* y trae un **Deshacer** que recupera exactamente lo que estaba seleccionado antes.

## ¿Cómo cambio la regla de una app? {/* #how-do-i-change-one-apps-rule */}

Al tocar una fila se abre la vista de detalle de la app.

| Control | Qué hace |
|---|---|
| **Cortar internet en** — Wi-Fi, Datos móviles | Limita la regla a una red. Una app con el corte solo en datos móviles sigue teniendo Wi-Fi |
| **Pase temporal** | Deja que esta app vuelva a conectarse un rato; mira [Horarios y pases temporales](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) |
| **Nota** | Por qué le cortaste internet. Es tuya; nada la lee |
| **Datos usados** | Total, Wi-Fi y datos móviles, en Hoy / 7 días / 30 días. Necesita acceso a los datos de uso |
| **Fijar en el widget** | Añade un interruptor directo para esta app al widget de la pantalla de inicio |
| **Poner un icono personalizado** | Elige una imagen para esta app |
| **Ocultar de la lista** | La quita de la lista sin borrar su regla |
| **Abrir información de la app**, **Abrir la app**, **Desinstalar** | Te llevan a las pantallas propias de Android |

También muestra la versión de la app, su UID, las fechas de instalación y actualización, y qué tienda la instaló.

### ¿Por qué algunas apps se cortan juntas? {/* #why-are-some-apps-caged-together */}

Algunas apps se instalan con un mismo identificador de usuario. Android bloquea por identificador, así que esas apps se quedan
sin internet juntas; no hay forma de separarlas. Cuando es el caso, la vista de detalle nombra a las demás del grupo para que
veas exactamente qué más se ve afectado.

Lo mismo vale para las cifras de **Datos usados**: Android lleva la cuenta por identificador de usuario, así que, cuando varias
apps comparten uno, los totales las incluyen a todas. La vista de detalle lo dice ahí mismo.

## ¿Cómo elijo un icono personalizado? {/* #how-do-i-choose-a-custom-app-icon */}

**Ajustes › Apariencia › Iconos de las apps** permite elegir entre:

- **Iconos de las apps instaladas**: el icono real de cada app.
- **Genéricos por categoría**: un símbolo neutro por categoría, para una lista más tranquila.

Aparte de ese ajuste, a cualquier app se le puede poner un **icono personalizado** desde su vista de detalle. La imagen se elige
con el selector de fotos del sistema Android, que le entrega a NetCage solo la imagen que escogiste: la app no tiene permiso de
almacenamiento ni de multimedia y no puede ver nada más. **Quitar icono personalizado** recupera el de antes.

Un icono personalizado se queda en este teléfono mientras no inicies sesión. Si la inicias, la imagen elegida puede guardarse con
tu copia de seguridad para que otro teléfono la recupere. Esa copia es una imagen privada de 192 × 192 píxeles sin enlace público.
Se sincroniza solo si ocupa 32 KB (32,768 bytes) o menos; una más grande se queda en este teléfono, y NetCage te lo dice al
ponerla. Para recuperar iconos, la app pide las filas de iconos de la cuenta con la que se inició sesión y luego compara sus
nombres de paquete con las apps de este teléfono; en esa solicitud no envía la lista completa de apps instaladas. Quitar un icono
subido falla de forma segura: si la solicitud al almacenamiento no sale bien, NetCage conserva la referencia y te deja volver a
intentarlo. Mira [Soporte, copia de seguridad y cuenta](./account-and-sync.md).

## ¿Cómo oculto una app o la recupero? {/* #how-do-i-hide-or-restore-an-app */}

**Ocultar de la lista** es para las apps en las que no quieres volver a pensar. La app desaparece de la lista; su regla no se
toca.

Están en **Ajustes › Datos › Apps ocultas (N)**, donde **Mostrar** recupera cada una. Esa fila solo aparece cuando hay algo
oculto.

## ¿Qué pasa con una regla cuando se desinstala la app? {/* #what-happens-to-a-rule-when-an-app-is-uninstalled */}

La regla se va con ella. NetCage borra la regla, saca la app de tus perfiles y horarios, y la quita del widget. Actualizar una
app no borra nada.

Una copia de seguridad hecha en otro teléfono todavía puede traer reglas de apps que este no tiene. NetCage las conserva, porque
esa misma copia puede servirle al otro teléfono. Si quitas una aquí, tampoco estará en la próxima copia.

Esas reglas se reúnen en **Ajustes › Datos › Reglas de apps que no están en este dispositivo (N)**, que abre una pantalla
**Reglas de apps que faltan** donde cada una se puede **Quitar**. La fila solo aparece cuando existen reglas así.
