---
title: Configura NetCage y conoce sus límites
description: La primera configuración de NetCage, el firewall para Android, las guías más leídas, cómo mantener el corte toda la noche y lo que no puede hacer.
slug: /
sidebar_position: 1
sidebar_label: Resumen
tags: [overview, android, firewall]
last_update:
  date: 2026-12-22
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Qué versión describen estas páginas?","acceptedAnswer":{"@type":"Answer","text":"NetCage 1.14.0, publicada el @@DATE_LONG_1_14_0@@. El registro de cambios indica qué añadió cada versión, así que puedes saber si una pantalla descrita aquí ya está en tu teléfono."}},{"@type":"Question","name":"¿NetCage está en Google Play?","acceptedAnswer":{"@type":"Answer","text":"No. Es un APK firmado del sitio web de NetCage. Es posible que Android te pida permitir instalaciones desde el navegador o el gestor de archivos que usaste, y NetCage te avisa por su cuenta cuando sale una versión nueva."}},{"@type":"Question","name":"El corte estaba apagado esta mañana. ¿Dónde miro?","acceptedAnswer":{"@type":"Answer","text":"Revisa tres cosas: si otra VPN tomó el espacio, si los ajustes de batería detuvieron NetCage en segundo plano y si todas las apps que elegiste tienen internet o un pase temporal. El registro de eventos, en Ajustes, dice cuál de ellas fue."}},{"@type":"Question","name":"¿Dónde se guardan mis reglas?","acceptedAnswer":{"@type":"Answer","text":"En el teléfono. Sin cuenta no van a ningún otro lugar. Puedes exportarlas a un archivo, o iniciar sesión con Google y guardar copias de seguridad por versiones. Importar un archivo reemplaza tu configuración; no combina las dos."}},{"@type":"Question","name":"¿Puedo probarlo con una app y deshacerlo todo?","acceptedAnswer":{"@type":"Answer","text":"Sí. Al devolverle internet, la app recupera su conexión normal al momento, y dentro de ella no cambió nada. Si desinstalas NetCage, todas las apps vuelven a estar en línea."}},{"@type":"Question","name":"¿Y si mi pregunta no está respondida aquí?","acceptedAnswer":{"@type":"Answer","text":"Pregunta a NetCage, en la pantalla Ayuda, busca en estas páginas por ti. Si no lo cubren, escríbenos desde Ajustes › Acerca de › Pedir ayuda, o usa la página de contacto del sitio web. Responde una persona del equipo."}}]})}
  </script>
</head>

NetCage es un firewall por aplicación para Android que rechaza las conexiones por Wi-Fi y datos móviles de las apps que
eliges, mientras el resto del teléfono sigue en línea. Este sitio es su manual.

**Consigue la app:** [descarga el APK firmado](https://netcage.aoneahsan.com/download) para Android 8.0 o posterior. Sin
root y sin cuenta. Los [planes y precios](https://netcage.aoneahsan.com/pricing) están en el sitio web, y
[Consigue NetCage](/apps) enumera todos los lugares donde se publica.

En tu teléfono hay una app que no debería estar en línea. Estas páginas tratan de lo que viene después de esa idea:
instalar NetCage, sacar la app de la red, mantenerla fuera y saber cuándo algo todavía puede pasar.

NetCage funciona ocupando el espacio de VPN de Android, y casi todas las preguntas que traen a alguien hasta aquí nacen de
ese dato. Por eso Android te pregunta por una VPN cuando solo querías bloquear un juego. Por eso el teléfono puede decir
que la VPN no tiene acceso a internet, lo cual es cierto y no hace daño. Y por eso la VPN de tu trabajo y NetCage no pueden
funcionar a la vez. [Cómo funciona](./how-it-works.md) explica el túnel, y [Limitaciones](./limitations.md) dice hasta dónde
no llega.

El resto depende sobre todo de tu teléfono. Los ajustes de batería deciden si el corte sigue activo mañana por la mañana, y
un ajuste de Android, **Bloquear conexiones sin VPN**, dejaría sin red a todas las apps a las que no les cortaste internet.
[Instalación y configuración](./install-and-setup.md) trata los dos en el orden en que los pide el teléfono.

¿Todavía lo estás pensando? [El sitio web de NetCage](https://netcage.aoneahsan.com) muestra la app en sí. Si ya usas otro
firewall, lee antes [qué ganarías y qué perderías al cambiar](./compare/index.md). A algunas personas les conviene quedarse
donde están.

## Lo primero que necesita tu teléfono {/* #what-your-phone-needs-first */}

NetCage pide muy poco, y nada de lo que pide es una decisión sin vuelta atrás.

- **Android 8.0 o posterior.** Sin root y sin computadora. El APK viene del sitio web, así que Android te preguntará una vez
  si el navegador o el gestor de archivos que usaste puede instalar apps.
- **El consentimiento de VPN de Android.** Es el único permiso sin el que el corte no puede funcionar. Android muestra la
  misma advertencia con todas las apps de VPN; NetCage explica antes para qué usa el espacio.
- **Notificaciones, en Android 13 y posteriores.** Android exige un aviso permanente mientras el corte está activo. Con las
  notificaciones permitidas, ese aviso incluye **Pausar 15 min** y **Detener**; sin ellas, el servicio sigue apareciendo en
  la lista de apps activas de Android.
- **La exención de batería.** No es obligatoria, pero en la mayoría de los teléfonos es lo que mantiene el corte durante la
  noche.
- **Acceso a los datos de uso, si quieres ver totales.** Activa las cifras de **Datos usados** de cada app y nada más. El
  corte nunca depende de ello.

Los horarios no necesitan ningún permiso de alarmas. NetCage no tiene el permiso de alarmas exactas, así que no hay ningún
paso para eso, y la [guía de configuración](./install-and-setup.md#do-schedules-need-a-timing-permission) explica cómo
respeta la hora sin él.

## Empieza aquí {/* #start-here */}

1. [Instala el APK](./install-and-setup.md#how-do-i-install-netcage). Compara su SHA-256 con el valor de la página de inicio
   del sitio web antes de abrirlo.
2. [Dale a NetCage el espacio de VPN](./install-and-setup.md#why-does-netcage-need-vpn-permission). Primero se explica la
   app y después pregunta Android. No se le puede cortar internet a nada hasta que aceptes.
3. [Córtale internet a una app](./caging-apps.md#how-do-i-cage-one-app) con el interruptor de su fila y luego ábrela. Debería
   decir que no tiene internet.
4. [Excluye a NetCage de la optimización de batería](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background),
   para que sea menos probable que Android detenga el corte mientras duermes.
5. [Activa VPN siempre activada](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) si quieres que el corte vuelva por sí
   solo después de un reinicio. Deja apagado el interruptor que está debajo.

## Guías más leídas {/* #popular-guides */}

- [Bloquear una app en datos móviles, pero no en Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule): una regla por red,
  que se fija en la vista de detalle de la app.
- [Cortar internet a todos los navegadores o juegos a la vez](./caging-apps.md#how-do-i-cage-or-release-several-apps): filtra
  la lista y corta internet a lo que se ve, con opción de deshacer.
- [Cortar internet según la hora](./schedules-and-day-passes.md): por la tarde, en horas de clase o durante la noche, y qué
  pasa cuando cambia el horario.
- [Dejar salir a una app diez minutos](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass): un pase temporal que termina
  por sí solo.
- [Guardar un grupo de apps como perfil](./profiles.md): trabajo, viaje o estudio, y se activa de una vez.
- [Cambiar el corte desde el panel de notificaciones](./widgets-and-tile.md): el botón de Ajustes rápidos y el widget de la
  pantalla de inicio.
- [Llamadas spam](./spam-calls.md): Bloquea un número, todos los que empiezan igual, países enteros o números ocultos en Android 10 y posteriores, y denuncia el spam para que cuente para todos.
- [Bloqueo de apps y apps ocultas](./app-lock-and-hidden-apps.md): Pon un PIN o tu huella en cualquier app, u ocúltala de la pantalla de inicio, la lista de apps y la búsqueda. Qué hacer si olvidas el PIN o quitas NetCage.
- [Apps preinstaladas](./preinstalled-apps.md): Desactiva o quita sin ordenador las apps que venían con tu teléfono: cuáles permite NetCage, cómo recuperarlas y cuánto espacio liberan.
- [Menos anuncios, sin apps nuevas](./fewer-ads-and-no-new-apps.md): Impide que alguien instale apps en tu teléfono y ve menos anuncios en apps y navegadores con AdGuard DNS: cómo activar cada cosa y qué no puede parar.
- [Pantalla encendida](./keep-the-screen-on.md): Evita que la pantalla se apague durante una o cuatro horas, mientras carga o hasta que lo pares, en todas las apps o solo en algunas, con un nivel de batería límite.
- [Mensajes](./messages.md): Copia los SMS de tu teléfono Android a tu cuenta de NetCage y léelos en la web, códigos incluidos. Se cierran en el teléfono y solo tú puedes abrirlos.
- [Enviarle tu configuración a alguien](./cage-packs.md): un Cage Pack llega apagado, para que se pueda revisar antes de
  usarlo.
- [Pasar a un teléfono nuevo](./account-and-sync.md#how-does-backup-work): copia de seguridad opcional con tu cuenta de
  Google, o un archivo que llevas tú.
- [Instalar una actualización](./app-updates.md): ninguna tienda lo hace por ti, así que aquí está cómo, y por qué Android
  puede rechazar un archivo.
- [Ver qué añaden Plus y Family](./plans-and-family.md): límites y precios, lado a lado. El firewall es el mismo en los tres.
- [Leer qué sale de tu teléfono](./privacy.md): cada proveedor, qué recibe y qué lo pone en marcha.

## Cuatro ideas que explican casi todo NetCage {/* #four-ideas-that-explain-most-of-netcage */}

Casi todas las sorpresas que nos cuentan se deben a una de estas. Léelas una vez y el resto del manual se lee más rápido.

### El corte es un túnel que no lleva a ninguna parte {/* #the-cage-is-a-tunnel-that-goes-nowhere */}

NetCage ocupa el espacio de VPN de Android y crea un túnel que termina en el teléfono. Android dirige hacia él las apps a las
que les cortaste internet, y NetCage responde a cada intento de conexión con un rechazo: un reinicio de TCP o un “port
unreachable” de ICMP cuando puede dirigirlo a alguien, y silencio cuando no. No se reenvía nada, así que no hay servidor, ni
prueba de velocidad, ni país que elegir. Las apps que dejaste con internet nunca entran en el túnel. Hasta la consulta de DNS
de una app sin internet va al mismo túnel y recibe el mismo rechazo; NetCage no configura ningún servidor DNS propio.
[Cómo funciona](./how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) tiene el detalle.

### Android distingue las apps por UID, no por nombre {/* #android-sorts-apps-by-uid-not-by-name */}

Android le da a cada app un identificador de usuario, y las rutas de la VPN se basan en esos identificadores. La mayoría de
las apps tiene uno propio. Unas pocas comparten el mismo, casi siempre porque las hizo la misma empresa, y Android no puede
enviarlas por rutas distintas. Si le cortas internet a una, se queda sin internet también el resto del grupo.
[¿Por qué algunas apps se cortan juntas?](./caging-apps.md#why-are-some-apps-caged-together) muestra cómo reconocerlas.

### Los horarios solo suman {/* #schedules-only-ever-add */}

Puedes cortarle internet a una app a mano, con un perfil o con un horario. Todo eso se suma. Dos horarios que se cruzan
mantienen la app sin internet mientras dure cualquiera de los dos, y el final de un horario nunca le devuelve internet a una
app que cortaste a mano. Solo tres cosas dejan salir a una app sin internet: que se lo devuelvas tú, que haya un
[pase temporal](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) en marcha, o que lo pongas todo en pausa con
**Pausar 15 min** o con el interruptor general. Una pausa deja cada selección exactamente como estaba.
[¿Cómo se combinan los horarios?](./schedules-and-day-passes.md#how-do-schedules-combine) lo explica con un ejemplo.

### Una regla de red sigue la red predeterminada del teléfono {/* #a-network-rule-follows-the-phones-default-network */}

“Cortar solo en datos móviles” se comprueba con la red que Android usa como predeterminada en ese momento. Una app no puede
ver qué red usa cada conexión de otra, así que la regla cambia cuando el teléfono pasa del Wi-Fi a los datos móviles, no
conexión por conexión. [Limitaciones](./limitations.md#why-do-transport-rules-follow-the-default-network) explica por qué.

## Tu primera semana, un paso al día {/* #your-first-week-a-step-a-day */}

La configuración pone el corte en marcha. Este es el orden en que aprenderíamos lo demás: una cosa pequeña al día, para que
cada control tenga un día para demostrar lo que hace antes del siguiente.

1. **Córtale internet a una app y mira el registro.** Elige algo que uses poco, ábrelo y luego abre el
   [registro de eventos](./settings-and-data.md#how-do-i-read-the-event-log). Verás que el corte se activa y que la app queda
   sin internet. El registro se queda en el teléfono y nunca se envía.
2. **Separa una app por red.** Abre la vista de detalle de una app y ciérrale solo la ruta de datos móviles. Apaga y enciende
   el Wi-Fi y observa cómo la regla sigue la red predeterminada.
3. **Crea un perfil.** Agrupa las apps que van juntas, como todo lo que no quieres en el trabajo, y
   [aplícalas de una vez](./profiles.md#how-do-i-activate-a-profile).
4. **Ponle un horario al perfil.** Añade los días y las horas. Poco antes de un cambio, Android puede mostrar una notificación
   silenciosa que dice *Toca para gestionar*: es NetCage, que se despierta antes para que el cambio llegue a tiempo.
   [Qué pasa en un cambio de horario](./schedules-and-day-passes.md#what-happens-at-a-boundary) explica esos despertares.
5. **Da un pase temporal.** En la vista de detalle de una app sin internet, elige 5 min, 15 min, 1 h o una duración propia de
   hasta 720 minutos. La fila muestra a qué hora vuelve el corte, y **Cancelar** termina el pase antes.
6. **Deja el interruptor a mano.** Añade el [botón de Ajustes rápidos](./widgets-and-tile.md#how-do-i-add-the-quick-settings-tile)
   para el interruptor general, o fija unas cuantas apps en el widget de la pantalla de inicio.
7. **Guarda una copia.** [Exporta tu configuración](./settings-and-data.md#how-do-i-export-a-configuration) a un archivo, o
   inicia sesión con Google y deja que la [copia de seguridad](./account-and-sync.md#how-does-backup-work) guarde versiones
   por ti.

## Cuando algo no va bien {/* #when-something-isnt-right */}

Parte de lo que ves. Cada fila lleva a la página que se ocupa de ello.

| Lo que ves | La causa habitual | Lee |
| --- | --- | --- |
| Android dice que la VPN no tiene acceso a internet | Es el túnel funcionando: no tiene red remota a propósito | [Limitaciones](./limitations.md#why-does-android-say-the-vpn-has-no-internet) |
| El corte estaba apagado por la mañana | Los ajustes de batería detuvieron el servicio, o el teléfono se reinició sin Inicio automático al encender | [Mantén activo el corte](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) |
| NetCage indica que perdió el permiso | Otra VPN tomó el espacio | [Una VPN a la vez](./limitations.md#why-can-only-one-vpn-run) |
| Una app sin internet sigue mostrando sus publicaciones | Muestra lo que guardó antes | [Contenido en caché](./limitations.md#why-does-cached-content-remain) |
| Un enlace de una app sin internet se abrió igual | El navegador lo cargó por su propia ruta | [Enlaces que pasan a otra app](./limitations.md#why-can-a-handoff-still-connect) |
| Dos apps quedaron sin conexión al cortarle internet a una | Comparten un UID de Android | [Apps que se cortan juntas](./caging-apps.md#why-are-some-apps-caged-together) |
| Una app no está en la lista | Es una app del sistema, está desactivada o archivada, o nunca pide internet | [Qué aparece en la lista](./caging-apps.md#what-appears-in-the-list) |
| Todas las apps perdieron la conexión | Está activado **Bloquear conexiones sin VPN**, de Android | [Déjalo apagado](./limitations.md#why-should-block-connections-without-vpn-stay-off) |
| Android no instala la versión nueva | El archivo no estaba firmado con la clave de NetCage | [Actualizaciones](./app-updates.md#why-does-android-refuse-the-new-version) |
| El enlace de un Cage Pack dice que no está disponible | Lo quitó quien lo publicó, está en revisión o esa cuenta ya no existe | [Cage Packs](./cage-packs.md#why-is-a-cage-pack-unavailable) |
| Perdiste el teléfono que tiene tu app de autenticación | Usa un código de recuperación | [Inicio de sesión en dos pasos](./two-step-sign-in.md#what-if-i-lose-my-phone) |

Si nada de esto encaja, [Limitaciones](./limitations.md#what-should-i-do-if-the-cage-stops) enumera las tres comprobaciones
que conviene hacer cada vez que se detiene el corte.

## Dónde está cada cosa en la app {/* #where-things-live-in-the-app */}

Los nombres de menú de esta tabla son los que muestra la app. Los ajustes propios de Android cambian un poco de un fabricante
a otro.

| Para hacer esto | Abre |
| --- | --- |
| Terminar los permisos que pidió la configuración | **Ajustes › Avanzado › Configuración y permisos** |
| Mostrar las apps del sistema en la lista | **Ajustes › Comportamiento › Mostrar apps del sistema** |
| Recuperar el corte después de un reinicio | **Ajustes › Comportamiento › Inicio automático al encender** |
| Cambiar la duración inicial de un pase temporal propio | **Ajustes › Comportamiento › Duración predeterminada del pase temporal** |
| Recuperar una app que ocultaste | **Ajustes › Datos › Apps ocultas** |
| Quitar reglas de apps que este teléfono ya no tiene | **Ajustes › Datos › Reglas de apps que no están en este dispositivo** |
| Desbloquear a quien publica Cage Packs | **Ajustes › Datos › Publicadores bloqueados** |
| Elegir cómo se ven los iconos de las apps | **Ajustes › Apariencia › Iconos de las apps** |
| Iniciar sesión o restaurar una copia anterior | **Ajustes › Cuenta** y luego **Versiones de la copia de seguridad** |
| Ver los Cage Packs que publicaste | **Ajustes › Cuenta › Tus Cage Packs** |
| Invitar a alguien a Family | **Ajustes › Cuenta › Family** |
| Activar el inicio de sesión en dos pasos | **Ajustes › Cuenta › Seguridad** |
| Eliminar la cuenta en la nube | **Ajustes › Cuenta › Eliminar cuenta** |
| Escribir al equipo | **Ajustes › Acerca de › Pedir ayuda** |
| Probar el motor root experimental | **Ajustes › Motor root** |

El interruptor VPN siempre activada es de Android y está en los ajustes del teléfono, normalmente en **Red e Internet › VPN**,
detrás del engranaje junto a NetCage. [Instalación y configuración](./install-and-setup.md#how-do-i-turn-on-always-on-vpn)
tiene la ruta completa.

## Pasar a un teléfono nuevo {/* #moving-to-a-new-phone */}

Hay dos maneras de llevarte la configuración, y cada una le sirve a un tipo de persona.

**Un archivo que llevas tú.** En el teléfono anterior,
[exporta la configuración](./settings-and-data.md#how-do-i-export-a-configuration). En el nuevo, instala NetCage, dale el
espacio de VPN y luego [importa el archivo](./settings-and-data.md#how-do-i-import-a-configuration). No interviene ninguna
cuenta. La importación reemplaza lo que hubiera en el teléfono nuevo, y antes se comprueba: un archivo de un NetCage más
nuevo, o uno que quedó mal formado al editarlo, se rechaza entero en vez de aplicarse a medias. Si la app se cierra a mitad de
camino, termina el trabajo la próxima vez que se abre, antes de que nada lea tus reglas.

**Copia de seguridad con tu cuenta de Google.** Activa **Sincronizar este dispositivo** y NetCage guarda versiones de tus
reglas, perfiles, horarios, preferencias, apps ocultas y fijadas, y referencias de iconos personalizados. Inicia sesión en el
teléfono nuevo y te pregunta qué configuración conservar, **Usar la de la cuenta** o **Usar la de este teléfono**, y no
reemplaza nada hasta que elijas. [Versiones de la copia de seguridad](./account-and-sync.md#how-do-i-restore-an-earlier-backup)
te permite volver a una copia más antigua.

En ambos casos, dos cosas se quedan atrás: un pase temporal en marcha y una pausa en curso. Las dos son plazos ligados al reloj
del teléfono anterior, así que no viajan. Y una app que el teléfono nuevo no tiene conserva su regla en
**Ajustes › Datos › Reglas de apps que no están en este dispositivo** hasta que la instales o quites la regla.

## Lo que se queda en el teléfono {/* #what-stays-on-the-phone */}

Tus reglas, perfiles, horarios y el registro de eventos están en el teléfono. Sin iniciar sesión, nada de eso va a ninguna
parte, salvo que exportes tú un archivo. Iniciar sesión con Google añade copias de seguridad por versiones, respuestas del
soporte, iconos personalizados guardados y la posibilidad de publicar un Cage Pack; cada una guarda lo que necesita y nada
más. El corte en sí solo lee los campos de cabecera que necesita para armar un rechazo, no guarda registro de adónde intentó
llegar una app sin internet y nunca ve las apps que dejaste en línea.

Hay algo que funciona inicies sesión o no: las estadísticas de uso y los informes de fallos están activados desde la primera
vez que abres la app, y NetCage te lo dice una vez. No reciben nombres de paquetes, nombres de perfiles ni textos de búsqueda.
[Privacidad](./privacy.md#which-providers-can-receive-data) nombra a cada proveedor y lo que recibe.

## Los planes, en breve {/* #plans-briefly */}

Gratis, Plus y Family usan el mismo firewall. El corte, los perfiles, los horarios, los pases temporales, el widget, el botón
de Ajustes rápidos y el registro de eventos no necesitan plan ni cuenta. Lo que cambia es el espacio que tiene tu cuenta en
línea: cuántas versiones de la copia de seguridad guarda, cuántos iconos personalizados y Cage Packs publicados caben, y
cuántas preguntas a NetCage puedes hacer al día. [Planes, Family e invitaciones](./plans-and-family.md) tiene las cifras lado
a lado, y el plan se elige en la [página de precios](https://netcage.aoneahsan.com/pricing) del sitio web.

## Si vienes de otra app {/* #coming-from-another-app */}

Si ya tienes otro firewall o filtro en el teléfono, lee su página antes de cambiar. Cada una dice qué conservarías, qué
perderías y cuándo conviene más quedarte como estás. Recuerda que solo una de ellas puede ocupar el espacio de VPN a la vez.

- Firewalls por aplicación: [NetGuard](./compare/netguard.md), [Firewall No Root](./compare/firewall-no-root.md) y
  [Karma Firewall](./compare/karma-firewall.md).
- Firewalls que traen algo más: [Rethink](./compare/rethinkdns.md), [InviZible Pro](./compare/invizible-pro.md) y
  [TrackerControl](./compare/trackercontrol.md).
- Filtros que actúan dentro de las apps, algo que NetCage no hace: [Blokada](./compare/blokada.md) y
  [AdGuard](./compare/adguard-android.md).
- Apps pensadas sobre todo para observar el tráfico, con el bloqueo en segundo lugar: [GlassWire](./compare/glasswire.md) y
  [PCAPdroid](./compare/pcapdroid.md).
- Un firewall con root: [AFWall+](./compare/afwall-plus.md), que deja libre el espacio de VPN.

## Diez idiomas {/* #ten-languages */}

El globo de la parte superior de estas páginas abre la misma página en inglés, chino simplificado, hindi, español, árabe,
francés, portugués de Brasil, ruso, japonés o urdu. El [sitio web de NetCage](https://netcage.aoneahsan.com) tiene los mismos
diez. También la app para Android a partir de la versión 1.7.0: toca el globo ahí, o abre **Ajustes** y elige **Idioma**. Las
versiones anteriores de la app están en inglés.

## Mantén NetCage al día {/* #keeping-netcage-up-to-date */}

NetCage no se instala desde una tienda, así que ninguna tienda lo actualiza. La app lo comprueba por ti y avisa cuando sale una
versión más nueva; descargas el APK nuevo del sitio web y lo instalas encima del anterior, sin perder tu configuración. Desde
la 1.5.0, las pequeñas correcciones de texto también llegan como archivos firmados que se aplican la próxima vez que se abre
NetCage. Todo lo que añade una función o un permiso sigue llegando como un APK nuevo. Compara el SHA-256 de cada descarga con el
valor de la página de inicio del sitio web, igual que la primera vez. [Actualizaciones](./app-updates.md) explica los pasos, y el
[registro de cambios](./changelog.md) enumera qué cambió en cada versión.

## Palabras que usan estas páginas {/* #words-these-pages-use */}

| Palabra | Qué significa aquí |
| --- | --- |
| Sin internet | Se rechazan las conexiones nuevas de la app en las redes que nombra su regla. |
| Con internet | La app volvió a su ruta normal. Dentro de ella no cambió nada. |
| Interruptor general | Enciende o apaga el corte entero, desde la app o desde el botón de Ajustes rápidos, sin tocar ninguna selección. |
| Perfil | Un grupo de apps con nombre, que se aplica y se retira junto. |
| Horario | Días y horas en que se corta internet automáticamente a un perfil o a una app. |
| Pase temporal | Internet por un tiempo para una app con corte, de 1 a 720 minutos. |
| Pausar 15 min | La acción de la notificación del corte que suspende todos los cortes durante quince minutos. |
| Cage Pack | Un perfil publicado como enlace; llega apagado. |
| UID | El identificador de usuario que Android da a una app. Las rutas se basan en los UID, y por eso algunas apps se cortan juntas. |
| Motor | Lo que aplica el corte: el motor de VPN de forma predeterminada, o el motor root experimental. |
| Registro de eventos | La anotación, en el teléfono, de lo que hizo el corte. Nunca se envía. |
| Archivos de texto | Correcciones firmadas, desde la 1.5.0, que cambian las palabras sin un APK nuevo. |

## Cómo obtener una respuesta {/* #getting-an-answer */}

**Pregunta a NetCage**, en la pantalla Ayuda de la app y en la página Ayuda del sitio web, responde a partir de estas páginas y
enlaza las que usó. Solo recibe tu pregunta, nunca los datos de tu teléfono, así que puede decirte cómo se comporta un horario,
pero no por qué el tuyo se detuvo a las tres; eso lo sabe el registro de eventos. Cuando las páginas no cubren algo,
[Pregunta a NetCage y Hablar](./ask-and-speak.md) explica cómo llegar a una persona, por escrito o dictando una solicitud en el
sitio web. Si prefieres preguntarle a un asistente que ya usas, dale [la página para agentes](./for-agents.md), que expone los
hechos con sencillez y enumera las afirmaciones sobre NetCage que son falsas.

Cuando escribas al equipo, tres datos ahorran un ida y vuelta: qué esperabas que hiciera el corte, qué muestra el registro de
eventos alrededor de esa hora, y la marca y la versión de Android de tu teléfono. No hace falta que enumeres las apps a las que
les cortaste internet. Si falló tu última sincronización con la nube, la app adjunta por sí sola los pocos datos de
diagnóstico que necesitamos, y entre ellos nunca están los nombres de las apps sin internet.

## Lo que se pregunta primero {/* #questions-people-ask-first */}

### ¿Qué versión describen estas páginas? {/* #which-version-do-these-pages-describe */}

NetCage 1.14.0, publicada el @@DATE_LONG_1_14_0@@. El registro de cambios indica qué añadió cada versión, así que puedes saber
si una pantalla descrita aquí ya está en tu teléfono.

### ¿NetCage está en Google Play? {/* #is-netcage-on-google-play */}

No. Es un APK firmado del sitio web de NetCage. Es posible que Android te pida permitir instalaciones desde el navegador
o el gestor de archivos que usaste, y NetCage te avisa por su cuenta cuando sale una versión nueva.

### El corte estaba apagado esta mañana. ¿Dónde miro? {/* #the-cage-was-off-this-morning-where-do-i-look */}

Revisa tres cosas: si otra VPN tomó el espacio, si los ajustes de batería detuvieron NetCage en segundo plano y si todas las
apps que elegiste tienen internet o un pase temporal. El registro de eventos, en Ajustes, dice cuál de ellas fue.

### ¿Dónde se guardan mis reglas? {/* #where-are-my-rules-kept */}

En el teléfono. Sin cuenta no van a ningún otro lugar. Puedes exportarlas a un archivo, o iniciar sesión con Google y guardar
copias de seguridad por versiones. Importar un archivo reemplaza tu configuración; no combina las dos.

### ¿Puedo probarlo con una app y deshacerlo todo? {/* #can-i-try-it-on-one-app-and-undo-everything */}

Sí. Al devolverle internet, la app recupera su conexión normal al momento, y dentro de ella no cambió nada. Si desinstalas
NetCage, todas las apps vuelven a estar en línea.

### ¿Y si mi pregunta no está respondida aquí? {/* #what-if-my-question-isnt-answered-here */}

Pregunta a NetCage, en la pantalla Ayuda, busca en estas páginas por ti. Si no lo cubren, escríbenos desde Ajustes › Acerca de
› Pedir ayuda, o usa la página de contacto del sitio web. Responde una persona del equipo.

---

NetCage es obra de [Ahsan Mahmood](https://aoneahsan.com) en [Zaions](https://zaions.com), y
[la página del proyecto NetCage](https://aoneahsan.com/projects/com.aoneahsan.netcage) cuenta su historia. Por qué lo hizo, con
fechas, está en [Acerca del desarrollador](/about-developer). También hacemos [otras cosas](/ecosystem). Todas las páginas de
aquí están en el [mapa del sitio](/sitemap). Esta página cambió por última vez el
<time dateTime="2026-12-22">22 de diciembre de 2026</time>.
