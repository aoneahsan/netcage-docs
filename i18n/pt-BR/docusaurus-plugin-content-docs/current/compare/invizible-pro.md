---
title: "Vindo do InviZible Pro"
description: "O InviZible Pro leva o tráfego por Tor, DNSCrypt e I2P. O NetCage não desvia nada. Leia isto antes de trocar: seu tráfego do Tor vai passar a sair direto."
sidebar_label: "Do InviZible Pro"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

Se você quer Tor, DNS criptografado e roteamento por I2P, com um firewall entre o resto, o InviZible Pro foi feito para isso. O NetCage serve para não mandar seu tráfego a lugar nenhum: as conexões bloqueadas terminam neste celular, e todo o resto segue o caminho normal.

## O NetCage faz alguma parte do roteamento do InviZible Pro? {/* #does-netcage-do-any-of-invizible-pros-routing */}

Nenhuma. O InviZible Pro manda o tráfego por Tor, DNSCrypt e I2P; o NetCage não manda nada a lugar nenhum. A conexão de um app bloqueado termina no celular, e todos os outros apps saem do jeito de sempre, então o NetCage não dá a você anonimato nem DNS criptografado.

E, se o InviZible Pro usa a vaga de VPN do Android, o NetCage não pode ocupá-la também; o Android só permite uma VPN por vez.

## Quem precisa do InviZible Pro, e não do NetCage? {/* #who-needs-invizible-pro-and-not-netcage */}

Quem o usa para esconder de onde se conecta. O NetCage não substitui Tor, DNSCrypt nem I2P, e nada nesta documentação deve ser lido como a descrição de uma rede de privacidade.

O NetCage atende ao desejo contrário: um app que não deveria se conectar de jeito nenhum. Um jogo que só precisa rodar offline, ou um teclado sem motivo para usar a internet, não precisa de uma rota pelo Tor. Não precisa de rota nenhuma.

## O que muda no momento em que eu trocar? {/* #what-changes-the-moment-i-switch */}

Leia isto antes de tocar em qualquer coisa. Se o InviZible Pro funciona como a VPN do Android no seu celular, deixar o NetCage ocupar essa vaga acaba com isso. Todos os apps que você não bloquear passam a se conectar direto, pela sua conexão comum, inclusive os que usavam o Tor um minuto antes.

1. Feche os apps que você só usa pelo Tor.
2. Dê a vaga de VPN ao NetCage e bloqueie tudo o que deve ficar offline.
3. Bloqueie também os apps que só usavam o Tor, até decidir o que fazer com eles. Um app bloqueado é mais seguro do que um conectado direto.

O InviZible Pro também pode funcionar com root em vez da vaga de VPN. Não testamos o NetCage ao lado dele nesse modo, então não podemos dizer que os dois se dão bem.

## O que ler aqui, vindo do InviZible Pro? {/* #what-should-an-invizible-pro-user-read-here */}

Nada vem do InviZible Pro, então você escolheria seus apps de novo. Leia estas páginas com a questão do roteamento em mente:

- [Como funciona](../how-it-works.md): por que nenhum tráfego sai pelo NetCage.
- [Cortar a internet de apps](../caging-apps.md): a chave e como achar um app rápido.
- [Limitações](../limitations.md): o que o NetCage não vai fazer pelo tráfego dos seus outros apps.

## O que cada um afirma? {/* #what-does-each-one-state */}

Lido em 20 de dezembro de 2026: F-Droid e Google Play para o InviZible Pro, o código do app para o NetCage. A tabela trata só do firewall; o roteamento não tem linha porque o NetCage não faz nenhum.

| Recurso | InviZible Pro | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Sim ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Sim |
| Continua bloqueando com o app em segundo plano | Não informado nas páginas que lemos | Sim |
| Não precisa de root | Sim ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Sim |
| Código aberto | Sim ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Não |
| Mostra anúncios | Não ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Sim ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Não |

## Quanto custa o InviZible Pro? {/* #what-does-invizible-pro-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play; a página atual indica compras no app, mas não mostra os preços dos itens | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 20 de dezembro de 2026 |

O NetCage não vende roteamento nem firewall premium; [o que os planos dele acrescentam](../plans-and-family.md#what-do-plus-and-family-add) é espaço para backups, ícones e packs compartilhados.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de InviZible Pro](https://invizible.net/en/)
- [InviZible Pro no F-Droid](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [InviZible Pro no Google Play](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/invizible-pro)
- [Todas as comparações](./index.md)
