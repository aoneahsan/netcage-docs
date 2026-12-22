---
title: "Perfiles: corta internet a un grupo de apps"
sidebar_label: Perfiles
description: Agrupa apps en un conjunto con nombre (trabajo, viaje, estudio) y córtales internet con una sola acción, reemplazando tu selección actual o sumándolas a ella.
sidebar_position: 5
tags: [profiles, usage]
---

Un perfil es un grupo de apps con nombre y, si quieres, un emoji. Es una selección guardada, no un modo: crear uno no cambia nada por sí
solo, y activarlo es una sola acción que puedes deshacer.

Se abre desde el menú de más opciones (⋮) de la lista de apps › **Perfiles**.

## ¿Cómo creo un perfil? {/* #how-do-i-create-a-profile */}

**Nuevo perfil** pide un nombre y, de manera opcional, un emoji de una paleta pequeña. **Guardar la selección actual** crea un perfil con lo
que está sin internet en ese momento, y suele ser el camino más fácil: córtales internet a las apps que quieras y guarda el resultado como
*Tarde* o *Concentración*.

Un perfil necesita un nombre y al menos una app. Las dos cosas se comprueban en el propio campo, así que lo sabes antes de tocar guardar:

- *Ponle un nombre al perfil*
- *Ya tienes un perfil con ese nombre*
- *Elige al menos una app*

## ¿Cómo edito un perfil? {/* #how-do-i-edit-a-profile */}

El menú de cada perfil ofrece:

| Acción | Qué hace |
|---|---|
| **Editar apps** | Abre la lista de apps del perfil, con un cuadro de búsqueda |
| **Cambiar nombre** | Cambia el nombre |
| **Duplicar** | Lo copia, para que una variante no te cueste el original |
| **Eliminar** | Quita el perfil |

Editar las apps de un perfil no cambia lo que está sin internet en ese momento. Actívalo otra vez para aplicar el conjunto nuevo.

## ¿Cómo activo un perfil? {/* #how-do-i-activate-a-profile */}

Al activarlo, te pregunta cómo combinarlo con lo que ya está sin internet:

- **Reemplazar la selección**: tu selección manual pasa a ser exactamente la de este perfil. Es la opción predeterminada.
- **Sumar a la selección**: las apps del perfil se añaden a las que ya están sin internet; no se le devuelve a ninguna.

La confirmación nombra el perfil, *Perfil activado: Tarde*, y ofrece **Deshacer**, que recupera la selección exactamente como estaba.

:::note[Activar un perfil solo toca tu selección manual]
Los horarios aportan sus apps por separado. Activar un perfil nunca puede cancelar un horario sin avisar, y un horario nunca puede reemplazar
la selección que hiciste a mano.
:::

## ¿Cómo uso un perfil en un horario? {/* #how-do-i-use-a-profile-in-a-schedule */}

Un [horario](./schedules-and-day-passes.md) puede aplicarse a un perfil en vez de a una sola app. Es la manera habitual de conseguir algo como
“cortar internet al perfil *Concentración* de lunes a viernes, de 09:00 a 17:00”: edita las apps del perfil y todos los horarios que lo usan se
ponen al día.

### Compartir un perfil como Cage Pack {/* #share-a-profile-as-a-cage-pack */}

Con la sesión iniciada, se puede publicar un perfil como Cage Pack después de aceptar las condiciones de publicación vigentes. El enlace muestra
el nombre del pack, el emoji y la lista de paquetes de Android, además de un ID opaco del publicador que sirve para bloquear; no revela la
identidad de Google ni de Supabase de quien lo publicó.

Para importar no hace falta cuenta. Se crea un perfil que se puede editar y que queda apagado, así que quien lo recibe revisa las apps que
coinciden antes de decidir si lo activa. La denuncia y el bloqueo de publicadores se explican en [Cage Packs](./cage-packs.md).

## ¿Cómo recupero un perfil de una copia de seguridad? {/* #how-do-i-restore-a-profile-from-backup */}

Los perfiles conservan una identidad que no depende del dispositivo al exportar, al importar y en la copia de seguridad opcional de la cuenta. Un
horario apunta a esa identidad y no al nombre del perfil, así que cambiarle el nombre no lo separa de su horario. Mira
[Soporte, copia de seguridad y cuenta](./account-and-sync.md).
