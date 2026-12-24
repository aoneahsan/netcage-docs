---
title: "Vindo de outro firewall para Android"
description: "Vai deixar o NetGuard, o Rethink, o AFWall+ ou um bloqueador de anúncios? O que o NetCage substitui, o que não substitui e como refazer suas regras à mão."
sidebar_label: "Vindo de outro firewall"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

Todo app desta página quer decidir o que seus outros apps podem alcançar, e a maioria usa para isso a única vaga de VPN do Android. Por isso, a dúvida raramente é acrescentar o NetCage ao que você já tem. Você está escolhendo qual deles ocupa a vaga.

Cada página diz quem deve ficar, o que deixa de funcionar na troca e como refazer suas regras, porque o NetCage não importa nada de outro firewall. Os fatos sobre o outro app vêm das páginas dele, com link e data. Onde elas não falam do assunto, a linha diz “Não informado nas páginas que lemos”.

## De qual app você vem? {/* #which-app-are-you-coming-from */}

| App | O que é | Verificado |
|---|---|---|
| [NetGuard](./netguard.md) | Um firewall para Android sem root que permite ou nega a internet por app no Wi-Fi e nos dados móveis, com filtragem paga por endereço. | 20 de dezembro de 2026 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | Um app Android de código aberto que reúne um resolvedor de DNS, um firewall por aplicativo e conexões de VPN WireGuard. | 20 de dezembro de 2026 |
| [AFWall+](./afwall-plus.md) | Uma interface para o firewall iptables em celulares Android com root, que escolhe quais apps podem usar Wi-Fi, dados móveis, roaming, LAN e VPN. | 20 de dezembro de 2026 |
| [InviZible Pro](./invizible-pro.md) | Um app de privacidade para Android que reúne Tor, DNSCrypt e I2P, com um firewall que permite ou bloqueia a internet por app. | 20 de dezembro de 2026 |
| [TrackerControl](./trackercontrol.md) | O app Android de um projeto de pesquisa que mostra quais empresas de rastreamento seus apps contatam e bloqueia rastreadores por uma VPN local. | 20 de dezembro de 2026 |
| [Blokada](./blokada.md) | Um bloqueador de anúncios e rastreadores para Android e iOS, com um app gratuito de código aberto e edições por assinatura para bloqueio na nuvem, controles para a família e VPN. | 20 de dezembro de 2026 |
| [Karma Firewall](./karma-firewall.md) | Um pequeno firewall de código aberto para Android no F-Droid: escolha os apps cujo tráfego quer bloquear, sem regras de IP ou porta para aprender. | 20 de dezembro de 2026 |
| [GlassWire Data Usage Monitor](./glasswire.md) | Um monitor de uso de dados para Android com gráficos, alertas de limite de dados e um firewall baseado em VpnService para bloquear apps. | 20 de dezembro de 2026 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | Um bloqueador de anúncios para Android que filtra anúncios e rastreadores em navegadores e apps por uma VPN local, vendido com licença anual ou vitalícia. | 20 de dezembro de 2026 |
| [PCAPdroid](./pcapdroid.md) | Um monitor de rede de código aberto para Android que captura e analisa o tráfego dos apps sem root, com um firewall pago à parte. | 20 de dezembro de 2026 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | Um firewall para Android sem root, da Alemanha, que permite ou bloqueia a internet por app, separadamente no Wi-Fi e nos dados móveis, com regras de host opcionais e troca de DNS. | 20 de dezembro de 2026 |

## O que não muda, seja qual for o app que você deixa? {/* #what-is-the-same-whichever-app-i-leave */}

1. Mantenha o app antigo instalado até gostar do resultado, mas deixe só um ligado. Reconectar o antigo para o NetCage, e o NetCage avisa.
2. Se a VPN sempre ativa está apontada para o app antigo nas configurações de VPN do Android, desligue-a lá. Senão, o Android inicia esse app de novo depois de reiniciar.
3. [Instale o APK do NetCage](../install-and-setup.md#how-do-i-install-netcage), aceite o pedido de VPN e corte a internet de um app como teste. Abra-o: ele deve dizer que está sem internet, enquanto seu navegador ainda carrega uma página.
4. Corte a internet dos demais e [exporte a configuração](../settings-and-data.md#how-do-i-export-a-configuration), para nunca mais fazer isso à mão.

## O que devo saber primeiro sobre o NetCage? {/* #what-should-i-know-about-netcage-first */}

O firewall dele tem uma só função: recusar neste celular as conexões de um app escolhido e deixar os outros em paz. Ele não é um bloqueador de anúncios nem um filtro de conteúdo. [Limitações](../limitations.md) diz o que isso custa a você, e [Como funciona](../how-it-works.md) explica o túnel.

A mesma comparação está no [site do NetCage](https://netcage.aoneahsan.com/compare).
