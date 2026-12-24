---
title: "Si vienes de otro firewall"
description: "Pasar a NetCage desde NetGuard, Rethink, AFWall+, AdGuard u otras siete apps para Android: a quién le conviene quedarse y cómo trasladar tus reglas a mano."
sidebar_label: "Todas las comparaciones"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

Todas las apps de esta página quieren controlar a qué llegan tus otras apps, y la mayoría usa para eso el único espacio de VPN de Android. Por eso casi nunca se trata de añadir NetCage a lo que ya tienes: estás eligiendo qué app ocupa ese espacio.

Cada página dice a quién le conviene quedarse donde está, qué deja de funcionar al cambiar y cómo rehacer tus reglas, porque NetCage no importa nada de otro firewall. Los datos de la otra app salen de sus propias páginas, con el enlace y la fecha. Donde sus páginas no lo dicen, la fila pone “No se indica en las páginas que revisamos”.

## ¿De qué app vienes? {/* #which-app-are-you-coming-from */}

| App | Qué es | Revisado |
|---|---|---|
| [NetGuard](./netguard.md) | Un firewall para Android sin root que permite o niega internet por app en Wi-Fi y datos móviles, con filtrado por dirección de pago. | 20 de diciembre de 2026 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | Una app de Android de código abierto que combina un servidor de resolución DNS, un firewall por aplicación y conexiones VPN de WireGuard. | 20 de diciembre de 2026 |
| [AFWall+](./afwall-plus.md) | Una interfaz para el firewall iptables en teléfonos Android con root, donde eliges qué apps pueden usar Wi-Fi, datos móviles, itinerancia, LAN y VPN. | 20 de diciembre de 2026 |
| [InviZible Pro](./invizible-pro.md) | Una app de privacidad para Android que reúne Tor, DNSCrypt e I2P, con un firewall que permite o bloquea internet por app. | 20 de diciembre de 2026 |
| [TrackerControl](./trackercontrol.md) | La app para Android de un proyecto de investigación que muestra con qué empresas de rastreo se comunican tus apps y bloquea rastreadores mediante una VPN local. | 20 de diciembre de 2026 |
| [Blokada](./blokada.md) | Un bloqueador de anuncios y rastreadores para Android e iOS, con una app gratuita de código abierto y ediciones por suscripción para bloqueo en la nube, controles familiares y VPN. | 20 de diciembre de 2026 |
| [Karma Firewall](./karma-firewall.md) | Un firewall pequeño y de código abierto para Android en F-Droid: eliges las apps cuyo tráfico quieres bloquear, sin reglas de IP ni de puertos que aprender. | 20 de diciembre de 2026 |
| [GlassWire Data Usage Monitor](./glasswire.md) | Un monitor del uso de datos para Android con gráficos, alertas de límite de datos y un firewall basado en VpnService para bloquear apps. | 20 de diciembre de 2026 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | Un bloqueador de anuncios para Android que filtra anuncios y rastreadores en navegadores y apps mediante una VPN local, con licencia anual o de por vida. | 20 de diciembre de 2026 |
| [PCAPdroid](./pcapdroid.md) | Un monitor de red de código abierto para Android que captura y analiza el tráfico de las apps sin root, con un firewall de pago como complemento. | 20 de diciembre de 2026 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | Un firewall para Android sin root, hecho en Alemania, que permite o bloquea internet por app, por separado en Wi-Fi y en datos móviles, con reglas por host y cambio de DNS opcionales. | 20 de diciembre de 2026 |

## ¿Qué es igual, deje la app que deje? {/* #what-is-the-same-whichever-app-i-leave */}

1. Conserva la app anterior instalada hasta que todo funcione a tu gusto, pero deja en marcha solo una de las dos. Volver a conectar la anterior detiene NetCage, y NetCage te lo dice.
2. Si VPN siempre activada está puesta para la app anterior en los ajustes de VPN de Android, apágala ahí. Si no, Android vuelve a iniciar esa app después de un reinicio.
3. [Instala el APK de NetCage](../install-and-setup.md#how-do-i-install-netcage), acepta la solicitud de VPN y córtale internet a una app como prueba. Abre esa app: debería decir que no tiene internet, mientras tu navegador sigue cargando una página.
4. Corta internet al resto y luego [exporta la configuración](../settings-and-data.md#how-do-i-export-a-configuration) para no volver a hacer esto a mano.

## ¿Qué conviene saber antes de NetCage? {/* #what-should-i-know-about-netcage-first */}

Su firewall hace una sola cosa: rechaza en este teléfono las conexiones de la app que elijas y deja en paz a las demás. No es un bloqueador de anuncios ni un filtro de contenido. [Limitaciones](../limitations.md) enumera lo que eso te cuesta, y [Cómo funciona](../how-it-works.md) explica el túnel.

La misma comparación está en [el sitio web de NetCage](https://netcage.aoneahsan.com/compare).
