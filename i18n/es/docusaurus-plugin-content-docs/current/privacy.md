---
title: "Privacidad en NetCage: qué sale del teléfono"
sidebar_label: Privacidad
description: "Qué lee el firewall local, qué envían NetCage y sus funciones opcionales, qué proveedores lo reciben, cuánto tiempo se guarda y cómo se elimina la cuenta."
sidebar_position: 10
tags: [privacy, data, telemetry]
---

La versión vinculante es la política de privacidad de
[netcage.aoneahsan.com/privacy](https://netcage.aoneahsan.com/privacy). Esta página explica los mismos hechos.

## ¿Qué lee el firewall local? {/* #what-does-the-local-firewall-read */}

NetCage solo recibe paquetes de las apps que pertenecen a los UID de Android a los que les cortas internet. Para devolver un
rechazo, examina en memoria la dirección y el puerto de destino en las cabeceras IP y de transporte. No inspecciona el contenido
de los paquetes, no resuelve nombres de host y no guarda registro de DNS, URL ni tráfico. Las apps fuera de un UID de Android con
internet cortado no entran en el túnel de NetCage.

## ¿Salen de este teléfono los nombres de los paquetes? {/* #do-package-names-leave-this-phone */}

La lista completa de lo instalado se queda en este teléfono. Si no inicias sesión, el firewall no envía las apps a las que les
cortas internet. La copia de seguridad de la cuenta puede guardar nombres de paquetes sobre los que actuaste, incluidas las apps
sin internet u ocultas y las que tienen un icono personalizado. Publicar un Cage Pack hace que cualquiera con el enlace pueda leer
la lista de paquetes elegida. Las estadísticas, los informes de fallos y los avisos no reciben nombres de paquetes, nombres de
perfiles, notas ni textos de búsqueda. La restauración de iconos personalizados pide las filas de iconos de la cuenta con la que
se inició sesión y compara los paquetes en el propio teléfono; esa consulta no envía la lista de apps instaladas.

## ¿Qué funciones necesitan una cuenta? {/* #which-features-need-an-account */}

El firewall, la importación de Cage Packs y la denuncia de Cage Packs funcionan sin iniciar sesión. La copia de seguridad en la
nube, el soporte en la app y la publicación de un Cage Pack exigen iniciar sesión con Google, porque cada registro guardado
necesita un titular. Una solicitud de ayuda puede incluir el mensaje, la categoría del problema o de la solicitud, la versión de la
app, la versión de Android, el modelo del teléfono y un número de teléfono opcional que eliges en el cuadro de sugerencia de número
de Google. NetCage no tiene ningún permiso para leer el teléfono y no adjunta nombres de paquetes de las apps sin internet.

Cada inicio de sesión añade además una línea a Inicios de sesión recientes, en Seguridad: el tipo de navegador o app, su sistema
operativo, la hora y, con el inicio de sesión en dos pasos activado, cómo se cumplió el segundo paso. NetCage los nombra a partir
de lo que el navegador informa sobre sí mismo. La lista no guarda la dirección IP, el lugar ni una copia de ese informe. Las líneas
de más de 90 días se eliminan. Supabase Auth, que se encarga del inicio de sesión, conserva el informe del navegador y la dirección
IP de cada sesión hasta que esa sesión termina: cuando cierras sesión, usas Cerrar sesión en todos los demás o eliminas tu cuenta.

## ¿Qué pasa cuando activo el inicio de sesión en dos pasos? {/* #what-happens-when-i-turn-on-two-step-sign-in */}

El inicio de sesión en dos pasos es opcional. Actívalo en **Ajustes › Cuenta › Seguridad** en la app, o en la pestaña Seguridad de
tu cuenta en el sitio web, y Supabase Auth guarda la clave de configuración que usa tu app de autenticación para poder comprobar
cada código de seis dígitos. NetCage crea diez códigos de recuperación a la vez y guarda solo sus hashes con clave, así que no puede
mostrarte dos veces el mismo juego. Registra la hora de cada intento y uso de un código de recuperación, cada juego nuevo de
códigos, cada dispositivo recordado u olvidado y cada reemplazo o restablecimiento de la app de autenticación. En ese registro no
entra ningún código. Cinco códigos incorrectos seguidos inician una espera de cinco minutos, y NetCage guarda esa cuenta y la hora
en que termina la espera.

En la app para Android, **Recordar este dispositivo durante 7 días** viene sin marcar. Si lo marcas, la app guarda un token
aleatorio, cifrado con una clave que permanece en el almacén de claves de Android, mientras que el servidor de NetCage guarda un
hash de ese token, los nombres de la app y del sistema que muestra Inicios de sesión recientes, y las fechas en que empieza y
termina. Cerrar sesión, u **Olvidar este** u **Olvidar todos** en Seguridad, lo termina antes.
**Cerrar sesión en todos los demás** termina tus otras sesiones y deja como están los dispositivos recordados. El sitio web no
recuerda navegadores, así que pide un código después de cada inicio de sesión con Google.

NetCage escribe a la dirección de tu cuenta, mediante el servicio de correo del propio desarrollador, cuando se activa el inicio de
sesión en dos pasos, cuando se usa un código de recuperación y cuando el soporte de NetCage lo desactiva. El inicio de sesión en dos
pasos queda activado. Para desactivarlo, pide un restablecimiento al soporte desde la página pública de contacto. El desarrollador
comprueba tu identidad antes de quitar tu app de autenticación, los códigos de recuperación y los dispositivos recordados, y de
cerrar tu sesión en todas partes. El registro de auditoría de administración conserva la referencia de tu mensaje de contacto y una
nota de cómo se comprobó. El personal del desarrollador solo ve si el inicio de sesión en dos pasos está activado, cuándo se añadió,
cuántos códigos de recuperación y dispositivos recordados quedan, y cuándo se escribió un código o se hizo un restablecimiento por
última vez; nunca un código, una clave ni un token.

## ¿Qué proveedores pueden recibir datos? {/* #which-providers-can-receive-data */}

| Proveedor | Qué puede recibir | Cuándo |
|---|---|---|
| Supabase | Registros de cuenta, contacto, copia de seguridad, soporte, dispositivo y Cage Packs | Al iniciar sesión o con una acción explícita de la cuenta |
| El almacenamiento de archivos del propio desarrollador | La imagen del icono personalizado que elegiste | Al iniciar sesión y poner un icono personalizado |
| Google Analytics for Firebase | Eventos acotados de pantallas y funciones, identificadores de la app y de la instalación, ID de publicidad y región aproximada | Primera apertura; sin interruptor |
| Amplitude | Eventos acotados, sesiones y un identificador aleatorio de esta instalación de la app; sin ID de publicidad, App Set ID, dirección IP ni campos de ubicación | Primera apertura; sin interruptor |
| Microsoft Clarity | Datos de interacción de Configuración, Ayuda y Más de Zaions (Other apps by developer antes de la 1.7.0); las rutas sensibles y desconocidas quedan enmascaradas y en pausa | Al abrir una pantalla apta para la reproducción; sin interruptor |
| Sentry | Tipo de excepción, marcos de la pila, etiquetas acotadas, dispositivo, sistema operativo y versión de la app; sin mensaje del evento, valor de la excepción, rastro de acciones ni datos de solicitudes | Primera apertura; sin interruptor |
| Native Update, el servicio de actualización del propio desarrollador | Un ID aleatorio de esta instalación, las versiones de la app y de los archivos de texto, la plataforma, el nombre del paquete y una huella del certificado de firma; desde la 1.7.0, el informe de actualización descrito más abajo | Al abrir NetCage 1.5.0 o posterior; sin interruptor |
| Polar | El pago de Plus y Family: el ID de tu cuenta y tu correo electrónico desde NetCage; tu nombre, país de facturación y datos de pago en sus propias páginas | Al elegir un plan de pago |
| Anthropic | La pregunta que escribes en Pregunta a NetCage, o las transcripciones de una solicitud hecha con Hablar | Al preguntar o enviar una grabación |
| OpenAI | Lo mismo, cuando Anthropic no puede responder | Al preguntar o hablar con la sesión iniciada |
| Groq | La grabación de una solicitud hecha con Hablar, para ponerla por escrito | Al enviar una grabación en el sitio web |
| La empresa que hace tu navegador | Tu voz, si el navegador ofrece reconocimiento de voz: Google en Chrome, Apple en Safari, Microsoft en Edge | Al decir una solicitud en el sitio web |
| OneSignal | Suscripción push, sesiones, interacciones con las notificaciones, metadatos del dispositivo y de la app, país y dirección IP | **Avisos** |

Las estadísticas de uso y los informes de fallos están activados desde la primera apertura, sin interruptor para apagarlos, y
NetCage lo dice una vez. Los avisos empiezan desactivados. NetCage no envía a esos proveedores el ID de tu cuenta de Supabase, tu
nombre ni tu correo electrónico, y no hace ninguna llamada de inicio de sesión ni de alias a OneSignal.

Desde la 1.5.0, NetCage le pregunta a Native Update si hay archivos de texto más nuevos cada vez que lo abres o vuelves a él. Esa
comprobación no lleva datos de la cuenta, nombres de apps ni cortes. Los archivos más nuevos se descargan del almacenamiento del
propio desarrollador y solo se usan, a partir del siguiente inicio, si su firma corresponde a la clave de NetCage. Cambian
únicamente palabras; las funciones y los permisos nuevos siguen necesitando un APK nuevo.

Desde la versión 1.7.0, NetCage también pregunta a Native Update cuál es la versión más antigua que todavía admite, con un segundo ID aleatorio. Un teléfono que se queda en una versión anterior envía un informe: su versión de la app, el modelo del teléfono, la versión de Android, el tipo de red y un registro de sus intentos de actualización, para que el equipo vea por qué no se actualizó. Cuando ya se ha actualizado, envía un mensaje más.

Polar se encarga del pago de Plus y Family en el sitio web y es el vendedor registrado. Para abrir tu pago, NetCage le envía a Polar
el ID de tu cuenta y tu correo electrónico con el plan, el periodo y las plazas que elegiste. Polar recoge tu nombre, país de
facturación y datos de pago en sus propias páginas. NetCage nunca ve el número de una tarjeta. Después, Polar le informa a NetCage de
cada pedido y suscripción: su referencia, plan, plazas, importes y moneda, el periodo que cubre, cualquier reembolso y la fecha de
renovación. NetCage guarda esos registros para que tu plan se aplique. Eliminar tu cuenta detiene cualquier renovación al terminar el
periodo ya pagado.

El sitio web público mide las páginas vistas, acciones acotadas y errores con Google Analytics, Amplitude y Sentry desde tu primera
visita. Una barra breve lo dice una vez. No hay ningún ajuste para apagar nada de eso. En el sitio web, Sentry elimina los mensajes de
error, el rastro de acciones, los campos de las solicitudes y los del usuario; Microsoft Clarity nunca se carga en una página con la
sesión iniciada y enmascara todo el texto de los formularios antes de capturar la reproducción de la sesión.

## ¿Qué recopila este sitio de documentación? {/* #what-does-this-documentation-site-collect */}

Este sitio es independiente de la app y del sitio web del producto, y conviene decirlo aparte, porque aquí se llega sin iniciar sesión
en nada.

Este sitio carga Google Analytics, Amplitude y Microsoft Clarity para medir qué páginas se leen y dónde se atasca la lectura. Una barra
breve lo dice una vez. No hay ningún ajuste para apagar nada de eso. Los tres reciben la ruta de la página, datos acotados del
navegador y del dispositivo, y un identificador de estadísticas. Google Analytics y Clarity reciben además la página de procedencia y
una región aproximada deducida de la conexión, y Clarity graba una reproducción de tu visita. Cada proveedor se carga solo cuando su
identificador está presente en la compilación, así que un sitio sin configurar no carga ninguno y no informa de nada.

Este sitio no tiene cuenta, inicio de sesión ni formulario de contacto, y lo que escribes en su búsqueda se queda en tu navegador. Nunca
recibe un ID de cuenta de NetCage, un correo electrónico, un número de teléfono ni el nombre de ninguna app a la que le hayas cortado
internet: esos datos nunca salen de la app, salvo mediante las funciones descritas arriba.

## ¿Qué se recopila para la seguridad de los Cage Packs? {/* #what-is-collected-for-cage-pack-safety */}

Para denunciar un Cage Pack no hace falta cuenta. NetCage envía el código del pack, un motivo, detalles opcionales y un token aleatorio
de la instalación. El servicio de denuncias guarda un hash de ese token, derivado con HMAC, para limitar el volumen y las denuncias
duplicadas. La primera denuncia válida impide nuevas importaciones del pack mientras el desarrollador lo revisa. Bloquear a quien publica
es algo local: el ID opaco del publicador se queda en este teléfono hasta que lo desbloquees.

## ¿Qué usan los recordatorios de apps sin internet? {/* #what-do-caged-app-reminders-use */}

Los recordatorios están desactivados hasta que activas «Recordármelo al abrir una app sin internet» en Ajustes y permites el acceso de Accesibilidad en los ajustes de Android. A partir de ahí, Android le dice a NetCage el nombre de paquete de cada app que abres, y NetCage lo compara con los cortes guardados en este teléfono. No lee lo que hay en la pantalla. No guarda registro de las apps que abres ni envía nada de esto a ninguna parte. Si quitas el acceso de Accesibilidad, las comprobaciones se detienen.

## ¿Qué guarda NetCage sobre Family y las invitaciones? {/* #what-does-netcage-keep-about-family */}

Cuando quien tiene un plan Family invita a alguien, NetCage guarda la dirección que escribe y un hash del enlace de invitación, y envía un correo a esa dirección a través de el servicio de correo propio del desarrollador. El correo identifica a quien invita por su nombre de Google o, si no lo tiene, por su dirección de correo. Al aceptar o cancelar una invitación, su registro se elimina. La que queda sin respuesta caduca en un máximo de 7 días y la siguiente limpieza diaria la elimina. Quien tiene el plan ve el correo de cada miembro, y cada miembro ve el nombre o la dirección de quien tiene el plan. Nadie del plan ve los cortes, las copias ni los mensajes de soporte de los demás. Tu enlace de recomendación lleva un código aleatorio, no tu nombre. Cuando alguien crea una cuenta con él, NetCage registra ese vínculo entre las dos cuentas para contar tu recompensa. Ves cuántas personas se unieron, no quiénes son.

## ¿Qué usa el bloqueo de llamadas? {/* #what-does-call-blocking-use */}

NetCage decide en tu teléfono si una llamada suena, con listas guardadas allí. No envía el número de quien llama a ninguna parte y no tiene permiso de contactos ni de registro de llamadas. La lista de llamadas bloqueadas se queda en este teléfono. Si usas la copia de seguridad de la cuenta, incluye tus ajustes de llamadas y los números que bloqueas o permites, con los nombres que les pusiste. La app descarga listas de la comunidad por país, sin decir quién te llamó. Para denunciar un número hace falta una cuenta: NetCage guarda con ella el número o sus primeras cifras, tu respuesta, el motivo, tu nota y las fechas. Las denuncias se suman y solo se publica el resultado, nunca una denuncia ni un total. El equipo de NetCage puede leer las denuncias para revisarlas. Puedes retirar una denuncia en NetCage, y al eliminar tu cuenta se eliminan todas.

## ¿Qué usan el bloqueo de apps, ocultar apps y el acceso de Accesibilidad? {/* #what-do-app-lock-hiding-and-accessibility-access-use */}

Tu PIN se guarda en este teléfono como un hash con sal. Android comprueba tu huella y solo le dice a NetCage si coincide. Qué apps están bloqueadas u ocultas se queda en este teléfono y no forma parte de tu copia de seguridad. El acceso de Accesibilidad le dice a NetCage qué app o ventana está delante, para las funciones que indican que lo necesitan. NetCage no puede leer la pantalla con él, no guarda ningún registro y no envía nada. La conexión con el teléfono usa la depuración inalámbrica de Android. Su clave se queda en este teléfono, solo ejecuta las acciones que eliges en NetCage y puedes desconectarla cuando quieras.

## ¿Quién ve lo que busco con Menos anuncios activado? {/* #who-sees-what-i-look-up-with-fewer-ads-on */}

AdGuard. Al activar Menos anuncios, Android le pregunta a AdGuard DNS la dirección de cada web y servicio que busca este teléfono, y AdGuard trata esos nombres según su propia política de privacidad. NetCage no los recibe. Desactívalo en NetCage, o en el ajuste DNS privado de Android, y las búsquedas vuelven a la forma habitual. Sin apps nuevas funciona solo en este teléfono: NetCage nota que se abre una tienda o un instalador y que llega una app, y no envía nada de eso.

## ¿Qué pasa con los SMS que copio a mi cuenta? {/* #what-happens-to-sms-i-copy-to-my-account */}

No se copia nada si no instalas NetCage Messages, una app aparte, le permites leer SMS y activas la copia en NetCage. Los permisos de contactos y teléfono son opcionales; sirven para nombrar al remitente y la SIM. NetCage Messages no tiene permiso de internet, así que solo puede entregar los mensajes a NetCage en el mismo teléfono. NetCage bloquea allí cada mensaje, con su remitente y su tipo, mediante AES-256-GCM antes de enviarlo. Tu contraseña de mensajes y tu clave de recuperación nunca nos llegan, así que no podemos leer un mensaje ni abrir los tuyos si pierdes las dos. La base de datos guarda el texto bloqueado, su longitud, la hora en que se envió el mensaje y tu cuenta. Al llegar al número de mensajes de tu plan, se eliminan primero los más antiguos. Puedes eliminar uno o todos cuando quieras, y al eliminar tu cuenta se eliminan todos. Los SMS de tu teléfono se quedan como están.

## ¿Qué permisos definen el límite? {/* #which-permissions-define-the-boundary */}

`QUERY_ALL_PACKAGES` llena la lista con las apps instaladas y habilitadas que pueden acceder a internet, incluidos los paquetes que
trabajan en segundo plano y los que no tienen icono. `FOREGROUND_SERVICE_SYSTEM_EXEMPTED` es el tipo de servicio en primer plano que
corresponde y que se declara para el servicio de VPN configurado; la versión publicada no declara `FOREGROUND_SERVICE_SPECIAL_USE`. El
acceso a los datos de uso es opcional y permite ver los totales de datos en el teléfono. NetCage no tiene permiso de cámara, micrófono,
ubicación, contactos, SMS, registro de llamadas, número de teléfono, multimedia ni almacenamiento. Si añades NetCage Messages, esa app aparte pide permiso para los SMS, y NetCage los copia a tu cuenta, cerrados antes en el teléfono.

Android documenta el límite de la lista en su
[guía de visibilidad de paquetes](https://developer.android.com/training/package-visibility) y el tipo de VPN en su
[referencia de `systemExempted`](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

## ¿Cómo funciona la eliminación? {/* #how-does-deletion-work */}

Elimina la cuenta en la nube en **Ajustes › Cuenta › Eliminar cuenta**, o usa la página pública de eliminación. El servidor le pide
primero al almacenamiento del propio desarrollador que elimine todos los iconos personalizados a los que hay referencia. Solo una
respuesta 2xx, o un 404 que confirme que un objeto ya no existe, permite que la eliminación continúe. Cualquier otra respuesta conserva
la identidad, las referencias de los iconos y las demás filas de la cuenta para que puedas volver a intentarlo. Una eliminación completa
quita las filas de copia de seguridad, contacto y soporte de la cuenta, el registro de publicador, los Cage Packs publicados y los
registros vinculados a esos packs. Los cortes de este teléfono no cambian.

La telemetría de los proveedores sigue el plazo de conservación de cada uno. Las copias en el buzón de los mensajes de contacto del sitio
web y de las notificaciones de soporte de la app están fuera de la base de datos de NetCage y pueden permanecer hasta que el desarrollador
las elimine a mano; NetCage no promete ningún plazo fijo de eliminación en el buzón.

## ¿Qué no recopila NetCage? {/* #what-does-netcage-not-collect */}

NetCage no recopila la ubicación precisa, información financiera, datos de salud o de actividad física, contactos, eventos del calendario,
audio, video, SMS ni el contenido de los correos de tus cuentas de mensajería, archivos y documentos, ni el historial de navegación. No
tiene ningún permiso para esos tipos de datos. Hablar está en el sitio web, no en la app, y solo graba entre **Empezar a hablar** y
**Detener**. Si añades NetCage Messages, esa app aparte pide permiso para los SMS, y NetCage los copia a tu cuenta, cerrados antes en el teléfono.

La región aproximada es distinta: Google Analytics for Firebase puede deducirla de una dirección IP enmascarada, y Microsoft Clarity puede
recibir el país o la región. Un icono personalizado es también una foto que eliges con el selector del sistema Android. Exportar e importar
usan el selector de documentos del sistema en este teléfono; NetCage no envía el archivo de copia de seguridad que elijas.

## ¿Cuánto tiempo se guardan los datos? {/* #how-long-is-data-kept */}

Tu fila de contacto y la configuración de la copia de seguridad permanecen hasta que las cambies o elimines la cuenta. Los registros de
dispositivo y de soporte permanecen hasta que se elimina la cuenta. El registro de publicador y los Cage Packs publicados permanecen hasta
que se elimina la cuenta, salvo que el desarrollador retire un pack o un registro de publicador por moderación.

La eliminación de la cuenta quita filas de la base de datos solo después de confirmar que cada icono personalizado con referencia se eliminó o
ya no existía. Hasta entonces, la identidad, las referencias y las demás filas de la cuenta permanecen para que puedas volver a intentarlo. Una
eliminación completa incluye los packs publicados y las denuncias vinculadas a ellos. Una denuncia puede permanecer con el registro de
moderación después de la revisión mientras exista su pack.

Los inicios de sesión recientes se eliminan a los 90 días. El informe del navegador y la dirección IP de una sesión desaparecen cuando la sesión
termina. Los registros de pedidos y suscripciones de Polar permanecen después de eliminar la cuenta, sin el vínculo con ella, como constancia de
lo que se vendió y se reembolsó. Los registros del inicio de sesión en dos pasos permanecen hasta que se elimina la cuenta. Un restablecimiento
hecho por el soporte quita antes la clave de configuración, los códigos de recuperación y los registros de dispositivos recordados. El registro de
eventos de seguridad permanece. Reemplazar tu app de autenticación elimina la clave de configuración anterior y termina todos los dispositivos
recordados, y crear códigos de recuperación nuevos reemplaza el juego anterior. Las entradas de auditoría de administración, incluida la nota de un
restablecimiento, se eliminan cuando tienen más de 365 días. Native Update usa lo que envía una comprobación para contar las instalaciones activas y
los inicios fallidos, y NetCage no promete ningún plazo fijo de eliminación para eso.

La telemetría y los datos de fallos siguen el plazo de conservación de cada proveedor. Desactivar los avisos detiene la recopilación nueva de
OneSignal. El correo de contacto del sitio web y las copias en el buzón de las notificaciones de solicitudes de ayuda de la app están fuera de la base
de datos de NetCage y pueden permanecer hasta que el desarrollador las elimine a mano; NetCage no promete ningún plazo fijo de eliminación en el
buzón. Los ajustes que solo están en el dispositivo, el token de denuncias, el ID aleatorio que se usa para comprobar los textos y el token de un
dispositivo recordado desaparecen cuando borras los datos de la app NetCage o la desinstalas.

## ¿Dónde pueden procesarse los datos? {/* #where-can-data-be-processed */}

Supabase aloja la base de datos de cuentas y las funciones del servidor. Los iconos personalizados, los archivos de texto, el correo de contacto del
sitio web y los correos del inicio de sesión en dos pasos usan el almacenamiento y el servicio de correo del propio desarrollador, y Native Update, el
servicio de actualización del propio desarrollador, responde a las comprobaciones de correcciones de texto. Google, Microsoft, Amplitude, Sentry,
OneSignal, Anthropic, OpenAI, Groq y Polar pueden procesar los datos que les corresponden en más de un país según sus propias condiciones. NetCage no
puede prometer que todos los servicios opcionales usen una sola jurisdicción.

## ¿NetCage es para menores? {/* #is-netcage-for-children */}

NetCage está pensado para personas de 18 años o más. No se dirige a menores y no recopila sus datos a sabiendas. Si crees que un menor creó una cuenta,
usa la página pública de contacto para que el desarrollador pueda eliminarla junto con sus registros asociados.

## ¿Cómo puedo consultar, corregir o eliminar mis datos? {/* #how-can-i-access-correct-or-delete-my-data */}

Inicia sesión en el sitio web para exportar la configuración guardada de tu cuenta. Corrígela en NetCage y sincroniza de nuevo, o desactiva los avisos en
Ajustes.

Elimina la cuenta en la nube en **Ajustes › Cuenta › Eliminar cuenta**. La página pública de eliminación enlaza con el inicio de sesión con Google y la
confirmación, en la página de la cuenta. Una solicitud completada quita la cuenta y sus registros en la nube; un fallo en el almacenamiento de iconos
personalizados los conserva y devuelve un error que se puede reintentar. Los cortes de tu teléfono no cambian. Borra los datos de la app o desinstálala para
quitar los registros que solo están en el dispositivo. Usa la página de contacto para una pregunta o una queja.
