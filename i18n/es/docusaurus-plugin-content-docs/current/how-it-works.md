---
title: "Cómo funciona el túnel VPN local de NetCage"
sidebar_label: Cómo funciona
description: "Cómo NetCage dirige las apps elegidas a un túnel VpnService local, lee solo los campos de cabecera que necesita un rechazo y nunca abre un túnel con la lista vacía."
sidebar_position: 2
tags: [mechanism, vpnservice, architecture]
---

Android no deja que una app normal le quite a otra el permiso `INTERNET` ni que escriba reglas de firewall. Lo que *sí* permite
es un `VpnService` con **rutas por app**, y esa es la palanca que usa NetCage.

## ¿Cómo rechaza una conexión el túnel local? {/* #how-does-the-local-tunnel-refuse-a-connection */}

NetCage crea un túnel VPN que no lleva a ninguna parte:

1. Una dirección privada y una ruta predeterminada (`0.0.0.0/0`, `::/0`).
2. `addAllowedApplication()` **solo para las apps sin internet**. Con una lista de permitidas que no esté vacía, Android envía
   por el túnel únicamente esas apps; todas las demás usan la red como si no existiera ninguna VPN.
3. NetCage rechaza cada conexión en este teléfono. Examina en memoria las cabeceras IP y de transporte para dirigir un reinicio
   de TCP o una respuesta ICMP de puerto inaccesible. No inspecciona el contenido del paquete, no resuelve nombres de host, no
   guarda registro de DNS, URL ni tráfico, y no reenvía el paquete a ningún servidor VPN.

Android define el ciclo de vida de la VPN en la
[referencia de `VpnService`](https://developer.android.com/reference/android/net/VpnService) y los controles de rutas por app en
la [referencia de `VpnService.Builder`](https://developer.android.com/reference/android/net/VpnService.Builder).

El tráfico de una app sin internet termina, por lo tanto, en el dispositivo, y la app se entera enseguida en vez de esperar a que
se agote su propio tiempo. Esa es la diferencia entre una app que dice “sin internet” y una que se queda dando vueltas. No se
ralentiza, ni se desvía, ni se filtra: se rechaza.

Las apps fuera de un UID de Android con internet cortado no entran en el túnel de NetCage, así que NetCage no procesa su tráfico. La app no
promete un costo exacto de cero para el teléfono en conjunto: Android sigue ejecutando el servicio de VPN en primer plano
mientras al menos una app necesite el túnel.

Como no hay ningún servidor al otro lado, la prueba de conexión del propio Android indica que la VPN no tiene acceso a internet.
Ese aviso es correcto y es solo eso, un aviso; mira [Limitaciones](./limitations.md).

## ¿Por qué la lista de permitidas debe contener una app? {/* #why-must-the-allow-list-contain-an-app */}

**Una lista vacía no significa “no cortar nada”: significa “enviar el teléfono entero al sumidero”.**

La regla de Android es sencilla: sin aplicaciones permitidas, la ruta predeterminada vale para todo. Un túnel establecido con la
lista vacía dejaría sin conexión el dispositivo completo.

Por eso NetCage nunca llega a `establish()` si no se **añadió con éxito** al menos un paquete que no sea el suyo. La clave está en
contar los éxitos y no las entradas: cinco apps con corte que ya se desinstalaron pasarían una comprobación ingenua de lista vacía
y después dejarían el dispositivo sin conexión.

Cuando el conjunto real está vacío, el servicio se cierra: el corte queda inactivo y la app dice por qué.

:::note
El paquete de NetCage nunca se añade a la lista de permitidas, y el túnel nunca usa `allowBypass()`.
:::

## ¿Cómo elige NetCage las apps sin internet? {/* #how-does-netcage-choose-the-caged-set */}

Una sola función pura decide qué paquetes debe llevar el túnel. El orden de sus etapas es deliberado, porque cada una da un motivo
distinto cuando el resultado queda vacío, y la app te muestra ese motivo en lugar de una pantalla en blanco:

1. **Interruptor general** y luego **pausa general**. Los dos dejan tus selecciones intactas en vez de borrarlas.
2. **Si corresponde el corte**: a una app le corresponde si le cortaste internet a mano o si un horario lo está haciendo ahora
   mismo.
3. **Pases temporales**: un pase en marcha saca del conjunto a una app a la que le correspondería el corte.
4. **Red**: una regla solo vale en las redes para las que se configuró, según la red predeterminada del dispositivo en ese
   momento.
5. **Filtrado de protección**: vacíos, duplicados y el propio NetCage.

Si el resultado queda vacío en cualquier etapa, el corte pasa a inactivo. Nunca se entrega a `establish()`.

Un cambio en tus reglas no reinicia el servicio. El túnel se vuelve a establecer en el mismo lugar, tras una espera muy corta, así
que varios cambios rápidos producen un solo restablecimiento y no una docena.

## ¿Qué pasa antes de desbloquear el teléfono? {/* #what-happens-before-the-phone-is-unlocked */}

Después de un reinicio, y antes de desbloquear el dispositivo por primera vez, la base de datos de la app no se puede leer: el
cifrado de archivos de Android todavía no se abrió. NetCage necesita saber igualmente a qué apps cortarles internet.

Para ese primer túnel se basa en una instantánea guardada en el almacenamiento protegido por el dispositivo, y la pasa por
**la misma** función de decisión descrita arriba. Así, el arranque con el teléfono bloqueado y el normal no pueden discrepar sobre
qué apps están sin internet.

El arranque con el teléfono bloqueado no inicia ningún SDK de red. Las conexiones de cuenta, copia de seguridad, soporte,
telemetría, avisos, actualización y Cage Packs esperan hasta que Android indica que se desbloqueó el teléfono.

## ¿Qué motor conviene usar? {/* #which-engine-should-i-use */}

El mecanismo con soporte es la VPN descrita arriba, y es el predeterminado.

También hay un **motor root** opcional, que escribe reglas de firewall directamente en lugar de ocupar el espacio de VPN. En la app
lleva la etiqueta de experimental porque nunca ha funcionado en un equipo con root. Lee
[Limitaciones](./limitations.md#what-does-experimental-root-mode-mean) antes de activarlo.

Nada por encima de la capa del motor sabe cuál le tocó. El conjunto de apps sin internet se calcula igual en los dos casos.
