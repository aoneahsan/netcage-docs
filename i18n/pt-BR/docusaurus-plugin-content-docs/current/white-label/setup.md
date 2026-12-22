---
title: "Preparar uma cópia licenciada"
description: "A ordem em que se prepara uma cópia licenciada do NetCage, do e-mail da licença à primeira versão publicada, passo a passo, com quem faz cada um deles."
sidebar_position: 3
tags: [white-label, setup]
last_update:
  date: 2026-12-20
---

A maior parte da espera em uma preparação é por coisas que só o comprador tem. Reúna estas primeiro, e o resto sai de uma vez:

| O que precisamos de você | Por que importa |
|---|---|
| O nome e o ícone do app | Aparecem na tela inicial do celular, nas configurações de VPN do Android e na notificação permanente |
| Um nome de pacote, como `com.yourcompany.firewall` | O Android e o Google Play identificam o app por ele. Não pode ser mudado depois que o app é publicado. A licença também é emitida para esse nome, e o app o envia quando verifica a licença, então mande-o com seu pedido |
| Suas cores | Elas substituem o verde-azulado do NetCage em todo o app |
| Um domínio ou subdomínio que você controle | Ele leva a política de privacidade, os links do app e o arquivo da licença |
| Uma conta de desenvolvedor do Google Play, se você quiser publicar no Play | A publicação precisa ser sua. Um APK no seu próprio site não precisa de conta |

## Em que ordem os passos acontecem? {/* #what-order-do-the-steps-happen-in */}

1. **A licença.** O comprador paga por transferência bancária para nossa conta na Wise e nos envia a referência da transferência. Depois que a confirmamos, ele recebe por e-mail uma chave de licença e um certificado.
2. **A marca.** O comprador envia o nome do app, o ícone, as cores e o nome do pacote, além dos dados da conta de desenvolvedor em que o app será publicado.
3. **O domínio.** Nós conectamos o domínio do comprador. Ele serve a política de privacidade, o arquivo que o Android lê para abrir no app os links do NetCage (`/.well-known/assetlinks.json`) e o arquivo da licença descrito em [Verificar uma licença](./verify-a-licence.md).
4. **A versão.** Nós compilamos e assinamos o app com o nome do comprador e depois o enviamos para a publicação dele no Google Play, sujeita à análise do Google, ou publicamos um APK assinado no site dele.
5. **As atualizações.** Cada versão nova do NetCage é recompilada com o nome do comprador durante os seis meses que vêm com a licença e, depois, enquanto durar uma renovação. Veja [Atualizações e renovações](./updates-and-renewals.md).

## Como sei que a preparação terminou? {/* #how-do-i-know-the-setup-is-finished */}

Teste em um celular em que o NetCage nunca esteve.

- Instale a cópia, corte a internet de um navegador e tente carregar uma página. O navegador deve dizer na hora que está sem internet, enquanto os outros apps seguem normais.
- Reinicie o celular com **Iniciar ao ligar o celular** ativado e veja se o navegador continua bloqueado.
- Toque em um dos seus links. Ele deve abrir no app, e não em um navegador. Se não abrir, o arquivo `assetlinks.json` é o primeiro lugar para olhar.
- [Verifique a licença pelo domínio](./verify-a-licence.md#by-domain). A resposta deve dizer o nome da sua empresa.
