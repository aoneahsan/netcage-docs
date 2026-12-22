---
title: "Vindo do GlassWire"
description: "O GlassWire mostra qual app gasta seus dados. O NetCage corta o app que você indica. Descubra com um qual app bloquear e use o outro para deixá-lo offline."
sidebar_label: "Do GlassWire"
sidebar_position: 9
tags: [comparison]
last_update:
  date: 2026-12-20
---

O GlassWire serve para a pergunta “qual app está comendo meu pacote de dados?”, com o bloqueio em segundo lugar. O NetCage começa depois dela: você já sabe qual app deve ficar offline e corta a internet dele com uma chave, sem um painel de consumo no caminho.

## O que acontece com seus gráficos de dados? {/* #what-happens-to-your-data-graphs */}

Eles somem. O GlassWire dá destaque a gráficos e alertas de limite de dados, e o bloqueio vem depois. Os totais de dados opcionais do NetCage vêm da contagem do próprio Android, por ID de usuário, e não são um painel de consumo.

O firewall do GlassWire se apoia no mesmo VpnService que o NetCage, então só um dos dois pode estar ativo por vez.

## Ainda procurando ou já encontrou? {/* #are-you-still-looking-or-have-you-found-it */}

**Ainda procurando:** use o GlassWire. Ele desenha gráficos, avisa perto de um limite de dados e pode perguntar sobre uma conexão nova antes que ela comece. O NetCage não faz nada disso. O mais próximo é ordenar a lista por **Instalados recentemente** e olhar você mesmo os que chegaram há pouco.

**Já encontrou:** use o NetCage. O app que comeu seu pacote ganha uma chave, ou uma regra só para os dados móveis, para continuar funcionando em casa no Wi-Fi.

## Como passo de um gráfico para um bloqueio? {/* #how-do-i-get-from-a-graph-to-a-cage */}

1. Deixe o GlassWire ligado durante uma semana comum. Depois anote os apps no topo do gráfico de dados móveis.
2. Dê a vaga de VPN ao NetCage. O firewall do GlassWire usa o mesmo recurso do Android, então ele para.
3. Abra cada app anotado e desligue o Wi-Fi em [Bloquear em](../caging-apps.md#how-do-i-change-one-apps-rule), deixando os dados móveis bloqueados.
4. Se quiser ver o resultado, conceda o acesso ao uso. O NetCage passa a mostrar [os totais de Wi-Fi e dados móveis de cada app](../install-and-setup.md#how-do-i-show-on-device-data-totals) de hoje, 7 dias e 30 dias, e nada mais detalhado que isso.

## O que ler, vindo do GlassWire? {/* #what-should-a-glasswire-user-read */}

Nada é importado do GlassWire. Quando você souber quais apps bloquear, estas páginas assumem daí:

- [Cortar a internet de apps](../caging-apps.md): a chave e onde aparecem os totais de dados.
- [Por que um total de dados pode somar vários apps?](../limitations.md#why-can-data-totals-cover-several-apps): o que esses totais podem dizer a você.
- [Como funciona](../how-it-works.md): o que o túnel faz com os pacotes de um app bloqueado.

## O que cada um afirma? {/* #what-does-each-one-state */}

Lido na página do GlassWire no Google Play em 20 de dezembro de 2026. Essa página não menciona root, bloqueio em segundo plano nem código-fonte, então três linhas do lado dele dizem só isso.

| Recurso | GlassWire Data Usage Monitor | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Sim ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | Sim |
| Continua bloqueando com o app em segundo plano | Não informado nas páginas que lemos | Sim |
| Não precisa de root | Não informado nas páginas que lemos | Sim |
| Código aberto | Não informado nas páginas que lemos | Não |
| Mostra anúncios | Não ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Não ([play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android)) | Não |

## Quanto custa o GlassWire? {/* #what-does-glasswire-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play, sem indicação de anúncios nem de compras no app; a página diz que a empresa ganha com o software para Windows | [play.google.com](https://play.google.com/store/apps/details?id=com.glasswire.android) | 20 de dezembro de 2026 |

Nenhum dos dois cobra para bloquear um app. O NetCage ganha com [Plus e Family](../plans-and-family.md), e o GlassWire com o produto dele para Windows.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de GlassWire Data Usage Monitor](https://www.glasswire.com/glasswire-for-android/)
- [GlassWire no Google Play](https://play.google.com/store/apps/details?id=com.glasswire.android)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/glasswire)
- [Todas as comparações](./index.md)
