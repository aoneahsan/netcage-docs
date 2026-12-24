---
title: "Preguntas frecuentes: VPN, batería y cuentas"
sidebar_label: Preguntas frecuentes
description: "Respuestas sobre la VPN local de NetCage, qué apps puede mostrar, cuentas y planes, Cage Packs, batería, la notificación permanente y cómo recuperar el corte."
sidebar_position: 12
tags: [faq, troubleshooting]
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿NetCage es un bloqueador de anuncios?","acceptedAnswer":{"@type":"Answer","text":"No. NetCage no es un bloqueador de anuncios ni de contenido. Rechaza la ruta de red de una app entera y no filtra anuncios, rastreadores, dominios, sitios web, respuestas de DNS ni contenido dentro de una app que dejas en línea. Desde la versión 1.12.0, Menos anuncios puede hacer que Android pregunte a AdGuard DNS, un servicio que no gestionamos nosotros y que rechaza los servidores de anuncios conocidos."}},{"@type":"Question","name":"¿Vuelve más lento el teléfono o gasta batería?","acceptedAnswer":{"@type":"Answer","text":"Las apps fuera de un UID de Android con internet cortado no entran en el túnel de NetCage, así que NetCage no procesa su tráfico. Android sigue ejecutando el servicio de VPN en primer plano mientras hay un corte activo, así que NetCage no promete un costo exacto de cero para el teléfono en conjunto."}},{"@type":"Question","name":"¿Por qué dice Android que “la VPN no tiene acceso a internet”?","acceptedAnswer":{"@type":"Answer","text":"Android puede indicar que no hay acceso a internet porque el túnel local de NetCage no tiene salida a una red remota. Para las apps que dejas sin internet, ese es el límite buscado. Si el corte aparece como detenido o sin permiso, revisa el estado que indica NetCage."}},{"@type":"Question","name":"¿Puedo usar otra VPN al mismo tiempo?","acceptedAnswer":{"@type":"Answer","text":"No. Android permite una sola VPN activa a la vez, así que conectar otra reemplaza a NetCage y sus cortes dejan de aplicarse hasta que vuelvas a él. NetCage indica que perdió el permiso y no intenta recuperarlo a costa de la VPN que elegiste."}},{"@type":"Question","name":"¿Necesita root?","acceptedAnswer":{"@type":"Answer","text":"No. El motor con soporte usa el espacio de VPN de Android en Android 8.0 y versiones posteriores. El motor root opcional es experimental, viene desactivado y no se ha verificado en equipos con root."}},{"@type":"Question","name":"¿Por qué una app sin internet todavía muestra contenido?","acceptedAnswer":{"@type":"Answer","text":"El corte detiene las conexiones nuevas a internet; no borra el contenido que la app ya guardó en caché. La reproducción local puede continuar, y un enlace que pasa a una app fuera del UID de Android con internet cortado usa la ruta de red normal de esa app."}},{"@type":"Question","name":"¿Por qué falta una app en la lista?","acceptedAnswer":{"@type":"Answer","text":"NetCage muestra las apps instaladas y habilitadas que piden el permiso INTERNET de Android. Deja fuera a NetCage, las apps desactivadas o archivadas y los paquetes que no pueden usar internet; las apps del sistema solo aparecen cuando Mostrar apps del sistema está activado."}},{"@type":"Question","name":"¿NetCage ve lo que navego?","acceptedAnswer":{"@type":"Answer","text":"NetCage lee en memoria los campos de destino y de la cabecera de transporte para poder dirigir un rechazo local. No inspecciona el contenido de los paquetes, no resuelve nombres de host y no guarda registro de DNS, URL ni tráfico."}},{"@type":"Question","name":"¿Necesito una cuenta?","acceptedAnswer":{"@type":"Answer","text":"El firewall, la importación de Cage Packs y la denuncia de Cage Packs funcionan sin iniciar sesión. La copia de seguridad en la nube, el soporte en la app y la publicación de un Cage Pack necesitan que inicies sesión con Google, porque sus registros necesitan un titular."}},{"@type":"Question","name":"¿Necesito un plan?","acceptedAnswer":{"@type":"Answer","text":"No. El corte, los perfiles, los horarios, los pases temporales, el widget, el botón de Ajustes rápidos y el registro de eventos funcionan en el teléfono, con cualquier plan, con cuenta o sin ella."}},{"@type":"Question","name":"¿Qué es Pregunta a NetCage?","acceptedAnswer":{"@type":"Answer","text":"Pregunta a NetCage responde a partir de la documentación pública y enlaza las páginas que usó. Solo recibe tu pregunta; tu teléfono, tus apps y tu cuenta quedan fuera."}},{"@type":"Question","name":"¿Cortarle internet a una app cambia la app?","acceptedAnswer":{"@type":"Answer","text":"No. El corte afecta solo a la ruta de red. La app no se modifica, no se desactiva, no se borran sus datos y no se desinstala. Al devolverle internet al último paquete activo de un UID de Android compartido, ese UID recupera su ruta normal."}},{"@type":"Question","name":"¿Puedo bloquear los datos móviles y permitir el Wi-Fi?","acceptedAnswer":{"@type":"Answer","text":"Sí. La fila Cortar internet en, en la vista de detalle de una app, tiene un interruptor para cada red. La regla se evalúa con la red predeterminada del teléfono en ese momento, no con la red de cada conexión por separado."}},{"@type":"Question","name":"¿El corte sobrevive a un reinicio?","acceptedAnswer":{"@type":"Answer","text":"Puede hacerlo si Inicio automático al encender está activado, el interruptor general está encendido y hay una regla o un horario guardado y activo. El ajuste VPN siempre activada de Android es otra manera de iniciar el servicio; aun así, los controles de segundo plano del fabricante pueden interferir."}},{"@type":"Question","name":"El corte se detuvo solo. ¿Por qué?","acceptedAnswer":{"@type":"Answer","text":"Comprueba si otra VPN tomó el espacio, si Android detuvo el servicio en primer plano y si todas las apps que elegiste tienen internet en este momento o están en pausa. Resuelve la causa que muestra NetCage y vuelve a iniciar el corte; las apps elegidas usan su ruta normal mientras el servicio de VPN está detenido, siempre que el ajuste Bloquear conexiones sin VPN de Android siga apagado."}},{"@type":"Question","name":"¿Qué pasa cuando desinstalo una app que estaba sin internet?","acceptedAnswer":{"@type":"Answer","text":"NetCage borra su regla y la saca de tus perfiles y horarios. Actualizar una app no borra nada. Una copia de seguridad restaurada todavía puede traer reglas de apps que este teléfono no tiene. Puedes quitarlas en Reglas de apps que no están en este dispositivo."}},{"@type":"Question","name":"¿Por qué NetCage necesita ver todas las apps instaladas?","acceptedAnswer":{"@type":"Answer","text":"Un firewall por aplicación tiene que mostrar las apps habilitadas que pueden usar internet, incluidos los paquetes en segundo plano y sin icono que omiten las consultas limitadas al lanzador. La lista completa se queda en este teléfono; solo pueden salir los nombres de los paquetes sobre los que actúas, mediante la copia de seguridad o la publicación de un Cage Pack."}},{"@type":"Question","name":"¿NetCage envía el tráfico cortado a un servidor VPN?","acceptedAnswer":{"@type":"Answer","text":"No. NetCage devuelve un rechazo local y no reenvía nada del tráfico cortado. Aparte de eso, se conecta para sus propias estadísticas de uso e informes de fallos, y puede conectarse para las funciones opcionales de cuenta, soporte, copia de seguridad, avisos, actualización y Cage Packs."}},{"@type":"Question","name":"¿Qué pasa cuando importo un Cage Pack?","acceptedAnswer":{"@type":"Answer","text":"Al importarlo se crea un perfil que puedes editar y que queda apagado. Puedes revisar las apps que coinciden antes de decidir si lo activas."}},{"@type":"Question","name":"¿Por qué Android muestra una notificación de VPN permanente?","acceptedAnswer":{"@type":"Answer","text":"Android exige que la VPN activa funcione como servicio en primer plano. Si ese servicio se detiene, las apps elegidas recuperan su ruta de red normal hasta que vuelvas a iniciar el corte, siempre que el ajuste Bloquear conexiones sin VPN de Android siga apagado."}}]})}
  </script>
</head>

## ¿NetCage es un bloqueador de anuncios? {/* #is-netcage-an-ad-blocker */}

No. NetCage no es un bloqueador de anuncios ni de contenido. Rechaza la ruta de red de una app entera y no filtra anuncios, rastreadores, dominios, sitios web, respuestas de DNS ni contenido dentro de una app que dejas en línea. Desde la versión 1.12.0, **Menos anuncios** puede hacer que Android pregunte a AdGuard DNS, un servicio que no gestionamos nosotros y que rechaza los servidores de anuncios conocidos.

## ¿Vuelve más lento el teléfono o gasta batería? {/* #does-it-slow-my-phone-down-or-use-battery */}

Las apps fuera de un UID de Android con internet cortado no entran en el túnel de NetCage, así que NetCage no procesa su tráfico. Android sigue ejecutando el servicio de VPN en primer plano mientras hay un corte activo, así que NetCage no promete un costo exacto de cero para el teléfono en conjunto.

## ¿Por qué dice Android que “la VPN no tiene acceso a internet”? {/* #why-does-android-say-vpn-has-no-internet-access */}

Android puede indicar que no hay acceso a internet porque el túnel local de NetCage no tiene salida a una red remota. Para las apps que dejas sin internet, ese es el límite buscado. Si el corte aparece como detenido o sin permiso, revisa el estado que indica NetCage.

## ¿Puedo usar otra VPN al mismo tiempo? {/* #can-i-use-another-vpn-at-the-same-time */}

No. Android permite una sola VPN activa a la vez, así que conectar otra reemplaza a NetCage y sus cortes dejan de aplicarse hasta que vuelvas a él. NetCage indica que perdió el permiso y no intenta recuperarlo a costa de la VPN que elegiste.

## ¿Necesita root? {/* #does-it-need-root */}

No. El motor con soporte usa el espacio de VPN de Android en Android 8.0 y versiones posteriores. El motor root opcional es experimental, viene desactivado y no se ha verificado en equipos con root.

## ¿Por qué una app sin internet todavía muestra contenido? {/* #why-can-a-caged-app-still-show-content */}

El corte detiene las conexiones nuevas a internet; no borra el contenido que la app ya guardó en caché. La reproducción local puede continuar, y un enlace que pasa a una app fuera del UID de Android con internet cortado usa la ruta de red normal de esa app.

## ¿Por qué falta una app en la lista? {/* #why-is-an-app-missing-from-the-list */}

NetCage muestra las apps instaladas y habilitadas que piden el permiso INTERNET de Android. Deja fuera a NetCage, las apps desactivadas o archivadas y los paquetes que no pueden usar internet; las apps del sistema solo aparecen cuando Mostrar apps del sistema está activado.

## ¿NetCage ve lo que navego? {/* #does-netcage-see-my-browsing */}

NetCage lee en memoria los campos de destino y de la cabecera de transporte para poder dirigir un rechazo local. No inspecciona el contenido de los paquetes, no resuelve nombres de host y no guarda registro de DNS, URL ni tráfico.

## ¿Necesito una cuenta? {/* #do-i-need-an-account */}

El firewall, la importación de Cage Packs y la denuncia de Cage Packs funcionan sin iniciar sesión. La copia de seguridad en la nube, el soporte en la app y la publicación de un Cage Pack necesitan que inicies sesión con Google, porque sus registros necesitan un titular.

## ¿Necesito un plan? {/* #do-i-need-a-plan */}

No. El corte, los perfiles, los horarios, los pases temporales, el widget, el botón de Ajustes rápidos y el registro de eventos funcionan en el teléfono, con cualquier plan, con cuenta o sin ella. [Planes, Family e invitaciones](./plans-and-family.md) explica
qué añaden Plus y Family.

## ¿Qué es Pregunta a NetCage? {/* #what-is-ask-netcage */}

Pregunta a NetCage responde a partir de la documentación pública y enlaza las páginas que usó. Solo recibe tu pregunta; tu teléfono, tus apps y tu cuenta quedan fuera. Mira [Pregunta a NetCage y Hablar](./ask-and-speak.md).

## ¿Cortarle internet a una app cambia la app? {/* #does-caging-an-app-change-the-app-itself */}

No. El corte afecta solo a la ruta de red. La app no se modifica, no se desactiva, no se borran sus datos y no se desinstala. Al devolverle internet al último paquete activo de un UID de Android compartido, ese UID recupera su ruta normal.

## ¿Puedo bloquear los datos móviles y permitir el Wi-Fi? {/* #can-i-block-mobile-data-but-allow-wi-fi */}

Sí. La fila Cortar internet en, en la vista de detalle de una app, tiene un interruptor para cada red. La regla se evalúa con la red predeterminada del teléfono en ese momento, no con la red de cada conexión por separado.

## ¿El corte sobrevive a un reinicio? {/* #will-the-cage-survive-a-reboot */}

Puede hacerlo si Inicio automático al encender está activado, el interruptor general está encendido y hay una regla o un horario guardado y activo. El ajuste VPN siempre activada de Android es otra manera de iniciar el servicio; aun así, los controles de segundo plano del fabricante pueden interferir.

## El corte se detuvo solo. ¿Por qué? {/* #the-cage-stopped-by-itself-why */}

Comprueba si otra VPN tomó el espacio, si Android detuvo el servicio en primer plano y si todas las apps que elegiste tienen internet en este momento o están en pausa. Resuelve la causa que muestra NetCage y vuelve a iniciar el corte; las apps elegidas usan su ruta normal mientras el servicio de VPN está detenido, siempre que el ajuste Bloquear conexiones sin VPN de Android siga apagado.

## ¿Qué pasa cuando desinstalo una app que estaba sin internet? {/* #what-happens-when-i-uninstall-an-app-i-had-caged */}

NetCage borra su regla y la saca de tus perfiles y horarios. Actualizar una app no borra nada. Una copia de seguridad restaurada todavía puede traer reglas de apps que este teléfono no tiene. Puedes quitarlas en Reglas de apps que no están en este dispositivo.

## ¿Por qué NetCage necesita ver todas las apps instaladas? {/* #why-does-netcage-need-full-installed-app-access */}

Un firewall por aplicación tiene que mostrar las apps habilitadas que pueden usar internet, incluidos los paquetes en segundo plano y sin icono que omiten las consultas limitadas al lanzador. La lista completa se queda en este teléfono; solo pueden salir los nombres de los paquetes sobre los que actúas, mediante la copia de seguridad o la publicación de un Cage Pack.

## ¿NetCage envía el tráfico cortado a un servidor VPN? {/* #does-netcage-send-caged-traffic-to-a-vpn-server */}

No. NetCage devuelve un rechazo local y no reenvía nada del tráfico cortado. Aparte de eso, se conecta para sus propias estadísticas de uso e informes de fallos, y puede conectarse para las funciones opcionales de cuenta, soporte, copia de seguridad, avisos, actualización y Cage Packs.

## ¿Qué pasa cuando importo un Cage Pack? {/* #what-happens-when-i-import-a-cage-pack */}

Al importarlo se crea un perfil que puedes editar y que queda apagado. Puedes revisar las apps que coinciden antes de decidir si lo activas.

## ¿Por qué Android muestra una notificación de VPN permanente? {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android exige que la VPN activa funcione como servicio en primer plano. Si ese servicio se detiene, las apps elegidas recuperan su ruta de red normal hasta que vuelvas a iniciar el corte, siempre que el ajuste Bloquear conexiones sin VPN de Android siga apagado.
