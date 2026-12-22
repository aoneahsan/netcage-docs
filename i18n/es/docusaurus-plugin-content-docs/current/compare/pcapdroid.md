---
title: "Si vienes de PCAPdroid"
description: "PCAPdroid captura y descifra el tráfico de las apps. NetCage no registra nada y solo rechaza. Cómo investigar con una y luego bloquear con la otra."
sidebar_label: "Desde PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

PCAPdroid es la herramienta para ver paquetes: capturas, descifrado de TLS y exportación de archivos PCAP, con el bloqueo de apps como extra de pago. NetCage es para quien no quiere inspeccionar nada. Lee solo la cabecera que necesita para enviar un rechazo y nunca registra tu tráfico.

## ¿Qué mira NetCage, comparado con PCAPdroid? {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

Casi nada. Lee en memoria solo los campos de cabecera que necesita para dirigir un rechazo, y no tiene captura, registro ni exportación de tráfico. Si abres PCAPdroid para entender qué hace una app, NetCage no te lo dirá.

En Android hay un solo espacio de VPN. Con PCAPdroid en él, NetCage se queda apagado.

## ¿Sigues investigando o ya terminaste? {/* #are-you-investigating-or-finished */}

PCAPdroid responde “¿qué envía esta app y adónde?”. Captura paquetes, descifra TLS y exporta archivos PCAP, y su firewall de pago puede bloquear por app, dominio o
dirección IP. Quien desarrolla, prueba o tiene curiosidad hará bien en quedarse con él.

NetCage no responde nada. Es para después de la investigación, cuando ya viste bastante y quieres la app sin internet, sin otra herramienta que atender.

## ¿Puedo usar los dos, uno después del otro? {/* #can-i-use-both-one-after-the-other */}

Sí, y es lo más sensato. Los dos simulan una VPN, así que se turnan.

1. Captura con PCAPdroid hasta saber qué app es el problema. Exporta el archivo si lo vas a necesitar más tarde.
2. Detén la captura, inicia el corte en NetCage y
   [apaga el internet de esa app](../caging-apps.md#how-do-i-cage-one-app).
3. Cuando quieras volver a capturar, cuenta con que tus cortes se caen. Iniciar PCAPdroid ocupa el espacio,
   [NetCage se detiene y lo dice](../limitations.md#why-can-only-one-vpn-run), y las apps sin internet están en línea hasta que vuelvas.

Ese tercer paso también arruina un experimento: no puedes observar desde PCAPdroid cómo se rechaza una app en el mismo teléfono. La
[explicación del túnel](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) de NetCage dice lo que recibe la app en su lugar: un reinicio de TCP o una
respuesta ICMP de puerto inaccesible.

## ¿Qué páginas le importan a quien usa PCAPdroid? {/* #which-pages-matter-to-a-pcapdroid-user */}

Ningún ajuste de captura se traslada; NetCage no importa nada de PCAPdroid. Querrás primero las respuestas precisas:

- [Cómo funciona](../how-it-works.md): qué campos de cabecera lee exactamente el túnel.
- [Limitaciones](../limitations.md): los casos de la red del sistema y del identificador de usuario compartido.
- [Cortar internet a las apps](../caging-apps.md): el interruptor en sí.

## ¿Qué declara cada una? {/* #what-does-each-one-state */}

La columna de PCAPdroid se leyó en GitHub, F-Droid y Google Play el 20 de diciembre de 2026. La primera fila dice “En parte” porque su bloqueo de apps es una función de pago.

| Función | PCAPdroid | NetCage |
|---|---|---|
| Bloquea el internet de una app elegida | En parte ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Sí |
| Sigue bloqueando con la app en segundo plano | No se indica en las páginas que revisamos | Sí |
| No necesita root | Sí ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Sí |
| Código abierto | Sí ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | No |
| Muestra anuncios | No ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | En parte. Solo promociones de las apps del propio desarrollador. Sin red publicitaria. |
| Compras dentro de la app | Sí ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | No |

## ¿Cuánto cuesta PCAPdroid? {/* #what-does-pcapdroid-cost */}

| Plan | Precio | Según la fuente | Fuente | Revisado |
|---|---|---|---|---|
| App | Gratis | Instalación gratuita en Google Play; la ficha accesible hoy indica compras dentro de la app, pero no muestra el precio de cada una. El firewall figura como función de pago | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 de diciembre de 2026 |

En NetCage el orden es el inverso: bloquear es lo gratuito, y [lo que se paga](../plans-and-family.md) es almacenamiento en línea.

## ¿Dónde puedo comprobarlo? {/* #where-can-i-check-this */}

- [La página de PCAPdroid](https://github.com/emanuele-f/PCAPdroid)
- [PCAPdroid en F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [PCAPdroid en Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [La comparación en el sitio web de NetCage](https://netcage.aoneahsan.com/compare/pcapdroid)
- [Todas las comparaciones](./index.md)
