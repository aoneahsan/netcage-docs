---
title: "Vindo do PCAPdroid"
description: "O PCAPdroid captura e descriptografa o tráfego dos apps. O NetCage não registra nada e só recusa. Como investigar com um deles e depois bloquear com o outro."
sidebar_label: "Do PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

O PCAPdroid é a ferramenta para ver pacotes: capturas, descriptografia de TLS e exportação em PCAP, com o bloqueio de apps como extra pago. O NetCage é para quem não quer inspecionar nada. Ele lê só o cabeçalho necessário para mandar uma recusa e nunca registra seu tráfego.

## O que o NetCage olha, comparado ao PCAPdroid? {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

Quase nada. Ele lê na memória só os campos de cabeçalho necessários para endereçar uma recusa e não tem captura, registro nem exportação de tráfego. Se você abre o PCAPdroid para descobrir o que um app anda fazendo, o NetCage não vai contar.

O Android tem uma só vaga de VPN. Quando ela é do PCAPdroid, o NetCage fica parado.

## Ainda investigando ou já terminou? {/* #are-you-investigating-or-finished */}

O PCAPdroid responde a “o que este app envia, e para onde?”. Ele captura pacotes, descriptografa TLS e exporta arquivos PCAP, e o firewall pago dele pode bloquear por app, domínio ou endereço IP. Quem desenvolve, testa ou gosta de entender as coisas deve ficar com ele.

O NetCage não responde a nada. Ele serve para depois da investigação, quando você já viu o bastante e quer o app desligado da rede sem mais uma ferramenta para vigiar.

## Posso usar os dois, um depois do outro? {/* #can-i-use-both-one-after-the-other */}

Pode, e essa é a ordem que faz sentido. Os dois simulam uma VPN, então se revezam.

1. Capture no PCAPdroid até saber qual app é o problema. Exporte o arquivo se for precisar dele depois.
2. Pare a captura, inicie o bloqueio no NetCage e [corte a internet desse app](../caging-apps.md#how-do-i-cage-one-app).
3. Quando quiser capturar de novo, conte com a queda dos bloqueios. Iniciar o PCAPdroid toma a vaga, [o NetCage para e avisa](../limitations.md#why-can-only-one-vpn-run), e os apps bloqueados ficam online até você voltar.

Esse terceiro passo também estraga um experimento: você não consegue ver, do PCAPdroid no mesmo celular, um app bloqueado sendo recusado. A [explicação do túnel](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) do NetCage diz o que o app recebe no lugar: um reset TCP ou uma resposta ICMP “port unreachable”.

## Que páginas importam para quem vem do PCAPdroid? {/* #which-pages-matter-to-a-pcapdroid-user */}

Nenhuma configuração de captura vem junto; o NetCage não importa nada do PCAPdroid. Você vai querer primeiro as respostas exatas:

- [Como funciona](../how-it-works.md): quais campos de cabeçalho o túnel lê, com precisão.
- [Limitações](../limitations.md): os casos da rede do sistema e dos IDs compartilhados.
- [Cortar a internet de apps](../caging-apps.md): a chave em si.

## O que cada um afirma? {/* #what-does-each-one-state */}

A coluna do PCAPdroid foi lida no GitHub, no F-Droid e no Google Play em 20 de dezembro de 2026. A primeira linha diz “Em parte” porque o bloqueio de apps dele é um recurso pago.

| Recurso | PCAPdroid | NetCage |
|---|---|---|
| Corta a internet de um app escolhido | Em parte ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Sim |
| Continua bloqueando com o app em segundo plano | Não informado nas páginas que lemos | Sim |
| Não precisa de root | Sim ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Sim |
| Código aberto | Sim ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | Não |
| Mostra anúncios | Não ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Em parte. Só promoções dos apps do próprio desenvolvedor. Nenhuma rede de anúncios. |
| Compras no app | Sim ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Não |

## Quanto custa o PCAPdroid? {/* #what-does-pcapdroid-cost */}

| Plano | Preço | Como está na fonte | Fonte | Verificado |
|---|---|---|---|---|
| App | Grátis | Instalação gratuita no Google Play; a página atual indica compras no app, mas não mostra os preços dos itens. O firewall aparece como recurso pago | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 de dezembro de 2026 |

No NetCage é ao contrário: o bloqueio é a parte grátis, e [a parte paga](../plans-and-family.md) é o espaço online.

## Onde posso conferir isso? {/* #where-can-i-check-this */}

- [A página de PCAPdroid](https://github.com/emanuele-f/PCAPdroid)
- [PCAPdroid no F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [PCAPdroid no Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [A comparação no site do NetCage](https://netcage.aoneahsan.com/compare/pcapdroid)
- [Todas as comparações](./index.md)
