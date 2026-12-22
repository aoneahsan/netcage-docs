---
title: Horarios y pases temporales
description: Franjas que se repiten para cortar internet a un perfil o a una app, pases temporales que la dejan volver un rato, la pausa general y qué pasa en cada cambio.
sidebar_position: 6.5
tags: [schedules, day-pass, timing]
---

Dos mecanismos cortan y devuelven internet por su cuenta: los **horarios**, que se repiten, y los **pases temporales**, que son de
una sola vez. Una **pausa general** lo detiene todo durante un cuarto de hora.

## ¿Cómo creo un horario que se repite? {/* #how-do-i-create-a-repeating-schedule */}

Un horario es una franja que se repite y durante la cual su objetivo está sin internet. Abre la lista desde el menú de más opciones
(⋮) de la lista de apps ▸ **Horarios** y luego **Nuevo horario**.

| Campo | Significado |
|---|---|
| **Se aplica a** | Exactamente una opción, **Un perfil** o **Una sola app**: nunca las dos, nunca ninguna |
| **Inicio**, **Fin** | Horas del día, en la hora local del dispositivo |
| **Días** | En qué días de la semana empieza la franja |
| **Activado** | Apaga un horario sin eliminarlo |

El editor te dice lo que entendió:

- **Pasa la medianoche**: la hora de fin es igual o anterior a la de inicio, así que la franja sigue hasta el día siguiente.
- **Dura todo el día**: inicio y fin coinciden, así que la franja cubre el día completo.

La comprobación se hace en cada campo: *Elige un perfil o una app*, *Elige al menos un día*.

### ¿Cómo se combinan los horarios? {/* #how-do-schedules-combine */}

Los horarios **se suman y nunca se anulan entre sí**. Dos franjas que se cruzan sobre la misma app la mantienen sin internet mientras
dure cualquiera de las dos; ninguna se lo devuelve.

Un horario tampoco toca nunca tu selección manual. Una app a la que le cortaste internet a mano sigue así cuando termina la franja de
un horario: el horario solo *añade* mientras está en marcha. Una app que llega por un horario y no tiene regla propia se considera
bloqueada en las dos redes, lo mismo que recibe un corte manual nuevo.

### ¿Cómo pongo un horario durante la noche? {/* #how-do-i-run-a-schedule-overnight */}

Una franja nocturna pertenece al día en que **empieza**. Una franja del viernes de 22:00 a 06:00 sigue siendo el horario del viernes a
las 02:00 del sábado, así que no se cierra antes porque el sábado no esté entre sus días.

### ¿Qué pasa cuando cambia la hora? {/* #what-happens-when-the-clock-changes */}

Las franjas se evalúan como instantes, no comparando la hora del reloj, así que los dos días del año en que el reloj da un salto se
resuelven sin ambigüedad:

- Una franja que **empieza dentro de una hora que se salta** (al adelantar el reloj) empieza en cuanto la hora continúa.
- Una franja que **abarca una hora que se repite** (al atrasar el reloj) la cubre entera: su inicio usa la primera vez y su fin, la
  segunda.

## Qué pasa en un cambio de horario {/* #what-happens-at-a-boundary */}

Al empezar la franja, sus apps se quedan sin internet; al terminar, lo recuperan. En los dos casos, NetCage vuelve a calcular el conjunto
entero y restablece el túnel en el mismo lugar. El servicio no se reinicia, y a las apps que ya estaban sin internet no les pasa nada.

Poco antes de un cambio, Android puede mostrar una notificación silenciosa titulada **NetCage** que dice *Toca para gestionar*. Es NetCage,
que ya está despierto. No tiene el permiso de alarmas exactas, así que una alarma aproximada lo despierta antes, y cada despertar cae más
cerca que el anterior; durante los últimos 10 minutos como máximo, un servicio breve en primer plano mantiene despierto el procesador y
hace el cambio con su propio temporizador.

Ese servicio solo se inicia cuando ya existe el consentimiento de VPN de Android, y sin la
[exención de batería](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) Android puede negarse a iniciarlo desde el
segundo plano. En cualquiera de esos casos lo respalda una alarma normal en el momento del cambio, o una tarea de WorkManager, así que el
cambio puede llegar después del minuto elegido. Sea cual sea la vía, lee la hora actual y vuelve a calcular todo el conjunto de apps sin
internet en lugar de repetir una previsión antigua.

Solo se programa el plazo más próximo, y se vuelve a programar después de cada uno, así que un teléfono con muchos horarios sigue teniendo
una sola cadena de despertares a la vez.

Los plazos también se respetan mientras el teléfono sigue bloqueado después de un reinicio.

## ¿Cómo doy un pase temporal? {/* #how-do-i-grant-a-day-pass */}

Un pase temporal deja que una app sin internet vuelva a conectarse durante un tiempo fijo, y después el corte vuelve sin que tengas que
hacer nada más.

Abre la vista de detalle de la app y usa la fila **Pase temporal**:

- Duraciones listas: **5 min**, **15 min**, **1 h**.
- **Otra duración**: cualquier valor de 1 a 720 minutos.

Antes, la app tiene que estar sin internet. Si no lo está, los botones aparecen desactivados y la fila lo dice:
*Primero corta internet a esta app: un pase interrumpe el corte*.

Mientras hay un pase en marcha, la fila de la app muestra una etiqueta **Con internet por…**, y la vista de detalle dice
*Con internet por 12 min · vuelve el corte: 14:20*, con un **Cancelar** que termina el pase al momento.

**Ajustes ▸ Comportamiento ▸ Duración predeterminada del pase temporal** (5, 15, 30 o 60 minutos; 15 si no la cambias) es el valor con el
que se abre el cuadro de **Otra duración**.

Si todas las apps a las que les corresponde el corte tienen un pase a la vez, el corte queda inactivo hasta que vence el primero: no queda
nada que enviar por el túnel, y nunca se establece uno con la lista vacía. Mira
[Cómo funciona](./how-it-works.md#why-must-the-allow-list-contain-an-app).

## ¿Cómo pongo en pausa todos los cortes 15 minutos? {/* #how-do-i-pause-every-cage-for-15-minutes */}

La notificación del corte incluye la acción **Pausar 15 min**. Suspende el corte en todas partes durante quince minutos; el encabezado dice
**En pausa** e indica a qué hora se reanuda, y la notificación ofrece **Reanudar** para terminar antes.

Una pausa deja cada selección, perfil y horario exactamente como está. Lo mismo hace apagar el interruptor general, que es la versión sin
límite de la misma idea.

:::note[Ni los pases temporales ni la pausa forman parte de tu configuración]
Los dos son plazos en marcha que se miden con el reloj de este teléfono, así que ninguno se exporta, se importa ni se guarda en la copia de
seguridad de la cuenta. Restaurar “con internet hasta las 14:20” después de esa hora podría devolverle internet a una app sin que lo
esperaras.
:::
