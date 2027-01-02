---
title: "Do AFWall+ para o bloqueio sem root"
description: "O AFWall+ precisa de root e deixa a vaga de VPN livre. O NetCage dispensa o root e ocupa a vaga. Quando cada troca faz sentido e como sair do iptables."
sidebar_label: "Do AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

O AFWall+ é a ferramenta certa em um celular com root: regras de iptables, perfis e integração com o Tasker, sem ocupar a vaga de VPN do Android. O NetCage é para um celular sem root. O mecanismo com suporte dele usa a vaga de VPN e não pede mais nada.

## O que se perde ao sair do iptables? {/* #what-do-you-give-up-by-leaving-iptables */}

A vaga de VPN livre. O AFWall+ escreve regras de iptables em um celular com root e não encosta nessa vaga; o mecanismo com suporte do NetCage a ocupa e não precisa de root. Com o NetCage ativo, você não pode usar nenhuma outra VPN, uma escolha que o AFWall+ nunca pediu a você.

O NetCage tem, sim, um mecanismo root, mas ele é opcional, experimental e nunca funcionou em um aparelho com root. Não planeje uma troca contando com ele.

## Seu celular ainda tem root? {/* #is-your-phone-still-rooted */}

Isso decide quase tudo.

- **Tem root, e você usa uma VPN:** fique com o AFWall+. Ele trabalha abaixo da vaga de VPN, então sua VPN continua funcionando. Com o NetCage, você teria de escolher uma das duas.
- **Tem root, com regras para roaming, rede local ou tráfego de VPN:** fique também. O NetCage conhece duas redes, o Wi-Fi e os dados móveis.
- **Não tem mais root,** porque o celular é novo ou uma atualização o removeu: o AFWall+ não funciona nele. O NetCage funciona, do Android 8.0 em diante.

## Como passo do iptables para a vaga de VPN? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. Desative o firewall no AFWall+ enquanto o celular ainda tem root. Com dois conjuntos de regras sobre um app, fica difícil saber qual deles recusou uma conexão.
2. Desconecte sua VPN, se usa uma, e decida se consegue ficar sem ela. O NetCage precisa dessa vaga.
3. Corte a internet dos apps e refaça cada perfil do AFWall+ como um [perfil do NetCage](../profiles.md#how-do-i-create-a-profile).
4. Onde uma tarefa do Tasker trocava o perfil do AFWall+, use um [horário](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule). Os horários seguem só o dia e a hora. O NetCage não se integra ao Tasker.

## O que acontece com seus hábitos do AFWall+? {/* #where-do-your-afwall-habits-land */}

Suas regras ficam no AFWall+, porque o NetCage não tem importação para elas. Estas páginas mostram o que você faria no lugar:

- [Por que só uma VPN pode funcionar?](../limitations.md#why-can-only-one-vpn-run): a troca que você faria para dispensar o root.
- [Como funciona](../how-it-works.md): o que substitui o iptables aqui.
- [Horários e passes temporários](../schedules-and-day-passes.md): o que o NetCage tem de mais próximo dos perfis e da integração com o Tasker do AFWall+.

## O que cada um afirma? {/* #what-does-each-one-state */}

As respostas do AFWall+ vêm das páginas dele no F-Droid e no Google Play, lidas em 2 de janeiro de 2027; as do NetCage vêm do código dele. A linha sobre root é a que vale ler primeiro.

| Recurso | AFWall+ | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Sim ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Sim |
| Continua bloqueando com o app em segundo plano | Não informado nas páginas que lemos | Sim |
| Não precisa de root | Não ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Sim |
| Código aberto | Sim ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Não |
| Mostra anúncios | Não ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Não ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Não |

## Quanto custa o AFWall+? {/* #what-does-afwall-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play, sem indicação de anúncios nem de compras no app | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 de janeiro de 2027 |
| AFWall+ (Donate) | US$ 9,99, pagamento único | A edição paga no Google Play dos Estados Unidos. O README no GitHub aponta para ela como a chave de desbloqueio; ela acrescenta a importação das preferências do AFWall+ e estatísticas do registro | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 de janeiro de 2027 |

O NetCage não tem chave de desbloqueio. Todos os recursos do firewall estão no app grátis, e [Plus e Family](../plans-and-family.md) tratam da conta online.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de AFWall+](https://github.com/ukanth/afwall)
- [AFWall+ no F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [AFWall+ no Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/afwall-plus)
- [Todas as comparações](./index.md)
