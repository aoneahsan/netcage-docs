---
title: "Vindo do Rethink DNS + Firewall"
description: "O Rethink reúne resolvedor DNS, firewall e cliente WireGuard. O NetCage substitui só o firewall. O que acontece com seu DNS e seus túneis se você trocar."
sidebar_label: "Do Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

O Rethink serve para você se quer DNS criptografado, listas de bloqueio e WireGuard no mesmo app e não se incomoda em configurá-los. O NetCage serve se você só quer cortar a internet de apps escolhidos e deixar DNS, servidores VPN e listas de bloqueio como estão.

## Quanto do Rethink o NetCage substituiria? {/* #what-would-netcage-replace-in-rethink */}

Uma de três partes. O Rethink combina um resolvedor DNS criptografado, um firewall e conexões WireGuard; o NetCage é só um firewall por aplicativo, e mais restrito que o do Rethink. Ele não define nenhum servidor DNS, não se conecta a nenhum servidor VPN e não tem listas de bloqueio. Se você usa o Rethink pelo DNS ou pelo WireGuard, nada aqui ocupa o lugar deles.

Usar os dois também pode não dar certo. O Android só permite uma VPN por vez, então, enquanto a vaga é do Rethink, o NetCage não pode tê-la.

## Que partes do Rethink fariam falta? {/* #which-parts-of-rethink-would-you-miss */}

- **DNS criptografado e listas de bloqueio.** Se você escolheu um resolvedor no Rethink, fique com o Rethink. O NetCage não define nenhum servidor DNS, então seus apps online voltam a usar o que sua rede fornece.
- **WireGuard.** O NetCage não se conecta a servidor nenhum. Quem usa o WireGuard perde o túnel com a troca.
- **Uma regra só para o segundo plano.** A página do Rethink no F-Droid diz que ele usa o serviço de acessibilidade do Android para saber quais apps estão em segundo plano. O NetCage não olha isso: um app bloqueado é recusado, esteja na tela ou não.

Quem ganha com a troca é a pessoa que abriu as configurações do Rethink uma vez, bloqueou três apps e nunca mais voltou.

## O que acontece quando o NetCage assume? {/* #what-happens-when-netcage-takes-over */}

1. Anote quais apps o Rethink bloqueia e desconecte qualquer túnel WireGuard de que ainda precise em outro lugar.
2. Aceite o pedido de VPN do Android no NetCage. O Rethink perde a vaga, e com ela param as três funções dele, não só o firewall. É neste passo que vale pensar antes.
3. Abra um navegador e veja se as páginas ainda carregam. Agora você usa o DNS da sua rede.
4. [Corte a internet dos seus apps](../caging-apps.md#how-do-i-cage-one-app). As consultas DNS deles são [recusadas junto com o resto](../limitations.md#what-happens-to-dns), então não há nada para configurar.

Se quiser o Rethink de volta, reconecte-o. O NetCage informa que outra VPN assumiu o lugar e guarda sua seleção.

## Que páginas respondem às dúvidas de quem usa o Rethink? {/* #which-pages-answer-a-rethink-users-questions */}

As configurações do Rethink não vêm junto, então você escolheria seus apps de novo. Comece pelo DNS, porque é o hábito que mais muda:

- [O que acontece com o DNS?](../limitations.md#what-happens-to-dns): a primeira pergunta de quem costuma escolher um resolvedor.
- [Cortar a internet de apps](../caging-apps.md): a chave por app, que é tudo o que o NetCage oferece.
- [Como funciona](../how-it-works.md): por que não há nada na outra ponta do túnel.

## O que cada um afirma? {/* #what-does-each-one-state */}

As respostas do Rethink foram lidas no F-Droid e no Google Play em 20 de dezembro de 2026, e as do NetCage, no código dele. Uma linha fica sem resposta do lado do Rethink, porque nenhuma das duas páginas diz se ele precisa de root.

| Recurso | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Sim ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Sim |
| Continua bloqueando com o app em segundo plano | Sim ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Sim |
| Não precisa de root | Não informado nas páginas que lemos | Sim |
| Código aberto | Sim ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Não |
| Mostra anúncios | Não ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Sim ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Não |

## Quanto custa o Rethink? {/* #what-does-rethink-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play; a página atual indica compras no app, mas não mostra os preços dos itens. O site oficial descreve o app para Android como gratuito e de código aberto | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 de dezembro de 2026 |

O site do Rethink também menciona um nível pago do DNS online dele, separado do app. O NetCage tem [os próprios planos](https://netcage.aoneahsan.com/pricing), e nenhum muda o que o firewall faz.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de Rethink: DNS + Firewall + VPN](https://rethinkdns.com/)
- [Rethink no F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Rethink no Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/rethinkdns)
- [Todas as comparações](./index.md)
