---
title: Soporte, copia de seguridad y cuenta
description: "Inicia sesión en NetCage con Google, guarda copias por versiones, restaura una configuración con sus iconos, escribe al soporte y elimina la cuenta en la nube."
sidebar_position: 8
tags: [account, backup, support, deletion]
---

El firewall funciona sin iniciar sesión. Iniciar sesión con Google es para las funciones cuyos registros privados necesitan un titular: la copia de seguridad en la nube, las
respuestas del soporte en la app y la publicación de Cage Packs. Para importar y denunciar un Cage Pack no hace falta cuenta.

## ¿Cómo inicio sesión? {/* #how-do-i-sign-in */}

Abre **Ajustes ▸ Cuenta** y elige **Continuar con Google**. Google proporciona el nombre y el correo electrónico para la autenticación; Supabase guarda el identificador de la
cuenta, la fila de contacto y la configuración por versiones.

La cuenta guarda también el idioma que elegiste, desde la versión 1.7.0. Otro teléfono y el sitio web se abren en ese idioma, y los correos que te envía NetCage se escriben en él.

Para añadir un código después de iniciar sesión con Google, lee [Inicio de sesión en dos pasos](./two-step-sign-in.md).

Si las funciones de cuenta no están disponibles en la compilación, el corte funciona igualmente. Para ayuda con la cuenta, usa la
[página de contacto](https://netcage.aoneahsan.com/contact) pública.

## ¿Cómo funciona la copia de seguridad? {/* #how-does-backup-work */}

Cuando **Sincronizar este dispositivo** está activado, NetCage puede guardar una copia por versiones de las reglas del teléfono, los perfiles, los horarios, las preferencias, las apps
ocultas, las fijadas, los datos del dispositivo y las referencias de los iconos personalizados. La configuración que manda sigue siendo la del teléfono.

Si la configuración de este teléfono y la guardada en la cuenta son distintas, NetCage pregunta cuál conservar: **Usar la de la cuenta** o **Usar la de este teléfono**. Solo reemplaza la
otra después de esa elección. Si falla una sincronización, la configuración de este teléfono no cambia.

Los pases temporales en marcha y la pausa general no se incluyen en la copia. Son plazos ligados al reloj de este teléfono.

## ¿Cómo restauro una copia anterior? {/* #how-do-i-restore-an-earlier-backup */}

Abre **Ajustes ▸ Cuenta ▸ Versiones de la copia de seguridad**. Cada versión muestra su hora y sus apps sin internet, perfiles y horarios, con la más reciente primero. **Restaurar** aplica
esa versión en este teléfono. Tu plan decide cuántas versiones se guardan; la más antigua se va cuando una nueva pasaría del límite.

## ¿Cómo se restauran los iconos personalizados? {/* #how-are-custom-icons-restored */}

Un icono personalizado se queda en este teléfono mientras no inicies sesión. Si la inicias, la imagen elegida puede guardarse con la copia de seguridad. La restauración pide solo las filas
de iconos de esta cuenta y luego compara sus nombres de paquete con las apps del teléfono; en esa solicitud no envía la lista de apps instaladas.

Quitar un icono subido falla de forma segura. Si el almacenamiento no puede confirmar la eliminación, NetCage conserva el icono local y la referencia en la nube para que puedas volver a
intentarlo.

## ¿Cómo contacto con el soporte en la app? {/* #how-do-i-contact-in-app-support */}

Abre **Ajustes ▸ Acerca de ▸ Pedir ayuda**, inicia sesión, elige **Informar de un problema** o **Sugerir una función** y envía el mensaje. Iniciar sesión con Google le da un titular a la
solicitud y un lugar privado a la respuesta, que aparece en la misma pantalla.

La solicitud guarda su mensaje y categoría, la versión de la app, la versión de Android y el modelo del teléfono. La notificación al desarrollador puede incluir datos acotados del último fallo
de sincronización. NetCage nunca adjunta los nombres de las apps sin internet.

## ¿Es obligatorio el número de teléfono? {/* #is-a-phone-number-required */}

No. Puedes escribir uno o elegir **Usar el mío** para abrir el cuadro de sugerencia de número de Google. NetCage guarda un número solo después de que lo eliges y no tiene permiso para leer el
teléfono.

## ¿Cómo elimino la cuenta? {/* #how-do-i-delete-the-account */}

Elige **Ajustes ▸ Cuenta ▸ Eliminar cuenta**, o usa la
[página pública de eliminación de cuentas](https://netcage.aoneahsan.com/delete-account).

El servidor le pide primero al almacenamiento que elimine todos los iconos personalizados a los que hay referencia. Solo una respuesta 2xx, o un 404 que confirme que un objeto ya no existe,
permite que la eliminación continúe. Cualquier otra respuesta conserva la identidad, las referencias de los iconos y las demás filas de la cuenta para que puedas volver a intentarlo.

Una eliminación completa quita la identidad, las filas de copia de seguridad, contacto y soporte, las referencias de iconos guardados, el registro de publicador y los Cage Packs publicados. Los
cortes guardados en este teléfono no cambian. Las copias aparte en los buzones de contacto y soporte pueden permanecer hasta que el desarrollador las elimine a mano.

## ¿Qué puedo hacer sin iniciar sesión? {/* #what-can-i-do-while-signed-out */}

El firewall, los perfiles locales, los horarios, los pases temporales, los widgets, exportar, importar, y la importación y denuncia de Cage Packs siguen funcionando. La copia de seguridad, las
respuestas privadas del soporte y la publicación de Cage Packs exigen iniciar sesión.
