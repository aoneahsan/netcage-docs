---
title: "Vindo do NetGuard"
description: "O NetGuard filtra por endereço e guarda um registro de tráfego; o NetCage só corta um app inteiro. Quem deve ficar onde está e como refazer as regras à mão."
sidebar_label: "Do NetGuard"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

Fique com o NetGuard se você quer um firewall de código aberto que já está no Google Play e no F-Droid, com filtragem opcional por endereço e registros de tráfego. O NetCage é mais restrito: uma chave por app e nada para ajustar. Um app bloqueado é recusado neste celular, em primeiro e em segundo plano, e o resto do celular continua online.

## Onde o NetGuard vai mais longe? {/* #where-does-netguard-go-further */}

Dentro de um app. Os dois decidem o acesso à internet app por app e sem root, mas os recursos pagos do NetGuard acrescentam filtragem por endereço, e ele pode guardar registros de tráfego. O NetCage não tem regras por endereço nem registro de tráfego: um app bloqueado é recusado por inteiro, e um app não bloqueado fica como está.

O Android dá a vaga de VPN a um app por vez. Se ela é do NetGuard no seu celular, o NetCage não pode funcionar ao lado dele.

## Quem deve ficar com o NetGuard? {/* #who-should-stay-with-netguard */}

- **Você deixa um app alcançar alguns endereços e outros não.** Essa regra não tem equivalente aqui. No NetCage, o app está online ou está bloqueado.
- **Você lê o registro de tráfego.** O [registro de eventos](../settings-and-data.md#how-do-i-read-the-event-log) do NetCage anota o que o bloqueio fez, como um horário que começou, e nunca o que um app tentou alcançar.
- **Você quer ler o código ou atualizar por uma loja.** O NetGuard está no F-Droid e no Google Play. O código do NetCage é fechado, e o app é um APK do próprio site.

Troque se sua configuração do NetGuard é uma lista de apps bloqueados e nada mais. O que o NetCage acrescenta então, como [perfis](../profiles.md) e [horários](../schedules-and-day-passes.md), é o motivo para se dar ao trabalho.

## Como passo minhas regras do NetGuard? {/* #how-do-i-carry-my-netguard-rules-over */}

1. No NetGuard, anote quais apps estão bloqueados só no Wi-Fi e quais só nos dados móveis. Você vai defini-los de novo à mão.
2. [Instale o NetCage](../install-and-setup.md#how-do-i-install-netcage) e aceite o pedido de VPN do Android. O Android entrega a vaga ao NetCage, e o NetGuard para de filtrar nesse momento.
3. Corte a internet dos mesmos apps. Um bloqueio novo fecha as duas redes, então abra os que você anotou e mude [Bloquear em](../caging-apps.md#how-do-i-change-one-apps-rule).
4. O NetGuard pode deixar um app passar enquanto a tela está ligada. O NetCage não tem essa exceção. Um [passe temporário](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) de alguns minutos é o que mais se aproxima.

## Quais páginas daqui correspondem ao NetGuard? {/* #which-pages-here-map-to-netguard */}

O NetCage não importa nenhuma configuração do NetGuard, então você escolhe seus apps de novo. Estas três páginas tratam do que muda:

- [Como funciona](../how-it-works.md): o túnel sem saída, a parte mais parecida com o que você conhece do NetGuard.
- [Cortar a internet de apps](../caging-apps.md): a lista e a chave, com regras de Wi-Fi e dados móveis ao lado, como no NetGuard.
- [Limitações](../limitations.md): o que você perde sem regras por endereço.

## O que cada um afirma? {/* #what-does-each-one-state */}

A coluna do NetGuard foi lida no site dele, no F-Droid e no Google Play em 20 de dezembro de 2026. A do NetCage vem do código dele.

| Recurso | NetGuard | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Sim ([netguard.me](https://netguard.me/)) | Sim |
| Continua bloqueando com o app em segundo plano | Sim ([netguard.me](https://netguard.me/)) | Sim |
| Não precisa de root | Sim ([netguard.me](https://netguard.me/)) | Sim |
| Código aberto | Sim ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | Não |
| Mostra anúncios | Não ([netguard.me](https://netguard.me/)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Sim ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | Não |

## Quanto custa o NetGuard? {/* #what-does-netguard-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play; a página atual indica compras no app, mas não mostra os preços dos itens | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 de dezembro de 2026 |
| Recursos pro fora do Google Play | 0.10 €, pagamento único | Uma doação única de EUR 0,10 ou mais libera os recursos pro uma vez; EUR 7 ou mais os libera em todos os seus dispositivos | [netguard.me](https://netguard.me/) | 20 de dezembro de 2026 |

O firewall do NetCage também é grátis. Os [planos pagos](../plans-and-family.md#what-do-plus-and-family-add) tratam do histórico de backup e do resto do espaço online.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de NetGuard](https://netguard.me/)
- [NetGuard no F-Droid](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [NetGuard no Google Play](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/netguard)
- [Todas as comparações](./index.md)
