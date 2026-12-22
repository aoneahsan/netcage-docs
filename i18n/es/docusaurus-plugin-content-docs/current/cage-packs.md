---
title: "Cage Packs: comparte e importa grupos de apps"
sidebar_label: Cage Packs
description: "Publica, importa, denuncia y bloquea perfiles compartidos de NetCage, llamados Cage Packs, sin revelar la cuenta de quien publica, y por qué un pack deja de estar."
sidebar_position: 6
tags: [cage-packs, profiles, sharing, moderation]
---

Un Cage Pack es un perfil que se puede compartir y editar, con un nombre, un emoji y una lista de paquetes de Android. Al importarlo se crea un perfil
que queda apagado. Revisa primero las apps y luego decide si lo activas.

## ¿Cómo publico un Cage Pack? {/* #how-do-i-publish-a-cage-pack */}

Inicia sesión, abre **Perfiles**, elige un perfil y selecciona **Publicar Cage Pack**. Revisa qué se hace público, acepta las condiciones vigentes de los
Cage Packs y elige **Publicar**.

Cualquiera con el enlace puede leer el nombre del pack, el emoji y la lista de paquetes de Android. Al abrir el enlace también se entrega un ID opaco del
publicador, para que otro teléfono pueda reconocer y bloquear packs de la misma procedencia. No entrega tu identidad de Google ni tu ID de usuario de
Supabase.

No publiques odio, acoso, contenido sexual o violento, instrucciones ilegales, suplantaciones, promoción de malware ni enlaces engañosos. Una denuncia puede
impedir nuevas importaciones de un pack mientras se revisa.

## ¿Cómo veo o elimino los packs que publiqué? {/* #how-do-i-see-or-delete-the-packs-i-published */}

Abre **Ajustes ▸ Cuenta ▸ Tus Cage Packs**: cada pack muestra sus apps, cuántas veces se importó y su enlace. **Eliminar** detiene el enlace para siempre, y
nadie puede volver a importarlo. Las copias ya importadas, tu propio perfil y las denuncias sobre el pack se quedan como están. Un pack en revisión por una
denuncia no se puede importar hasta que la revisión termine.

## ¿Cómo importo un Cage Pack? {/* #how-do-i-import-a-cage-pack */}

Abre el enlace en NetCage. Para importar no hace falta cuenta. La vista previa muestra las apps que están instaladas en este teléfono y cuenta los nombres de
paquetes que no lo están. NetCage omite los que faltan.

Elige **Importar** para crear un perfil que puedes editar. Queda apagado hasta que lo revises y decidas activarlo.

## ¿Cómo denuncio un Cage Pack? {/* #how-do-i-report-a-cage-pack */}

Elige **Denunciar** en la vista previa de la importación, selecciona un motivo, añade detalles si quieres y envíala. Para denunciar no hace falta cuenta. La
primera denuncia válida desactiva las importaciones nuevas mientras el desarrollador revisa el pack. En la instalación que denuncia, la importación sigue
desactivada.

NetCage envía el código del pack, el motivo, los detalles opcionales y un token aleatorio de esta instalación. El servicio de denuncias guarda un hash del
token, derivado con HMAC, para evitar duplicados y limitar el volumen de denuncias.

## ¿Cómo bloqueo a un publicador? {/* #how-do-i-block-a-publisher */}

Elige **Bloquear** en la vista previa de la importación. La importación de ese pack se desactiva, y este teléfono rechaza los packs futuros que lleven el mismo
ID opaco de publicador. El ID se queda en este teléfono; al bloquear, tu decisión no se le comunica a quien publicó.

Hay un **Deshacer** inmediato. Más adelante, abre **Ajustes ▸ Datos ▸ Publicadores bloqueados** y elige **Desbloquear**. Quitar el bloqueo local no recupera un
pack que retiró su autor o que la moderación dejó fuera.

## ¿Por qué un Cage Pack no está disponible? {/* #why-is-a-cage-pack-unavailable */}

Puede que lo haya quitado quien lo publicó, que una denuncia lo haya puesto en revisión, que el desarrollador lo haya retirado después de revisarlo o que se haya
eliminado la cuenta que lo publicó. Un publicador suspendido no puede volver a publicar eliminando y creando de nuevo el registro local de publicador.

## ¿Necesito una cuenta? {/* #do-i-need-an-account */}

Para publicar hace falta iniciar sesión, para que el pack tenga un titular. Importar, denunciar y bloquear publicadores en el teléfono funciona sin iniciar sesión.

Antes de publicar, lee las [condiciones de los Cage Packs](https://netcage.aoneahsan.com/terms), que son vinculantes, y la
[explicación completa sobre privacidad](./privacy.md).
