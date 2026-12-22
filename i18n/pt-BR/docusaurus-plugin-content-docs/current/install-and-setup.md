---
title: "Instalar e configurar o NetCage"
sidebar_label: "Instalação e configuração"
description: "Primeira abertura, autorização de VPN, cartão Concluir a configuração, VPN sempre ativa, bateria, notificações e por que os horários não pedem permissão."
sidebar_position: 3
tags: [setup, permissions, always-on-vpn]
---

O NetCage precisa do **Android 8.0 ou mais recente**. Ele não precisa de root nem de computador.

## Como instalo o NetCage? {/* #how-do-i-install-netcage */}

Baixe o APK assinado para Android no [site do NetCage](https://netcage.aoneahsan.com/download). Compare o SHA-256 do arquivo com o valor da página inicial antes de abri-lo. O Android pode pedir que você permita instalações pelo navegador ou gerenciador de arquivos usado. O NetCage precisa do Android 8.0 ou mais recente.

## Como configuro o NetCage pela primeira vez? {/* #how-do-i-set-up-netcage-for-the-first-time */}

Para configurar o NetCage, escolha um app, leia a explicação sobre a VPN, conceda a autorização de VPN do Android e mantenha disponível a notificação de primeiro plano enquanto o bloqueio estiver ativo.

A lista de apps é a primeira tela. Ela também é a tela inicial, onde um aviso com o título **O NetCage conta como é usado** diz uma vez que a análise de uso e os relatórios de falhas estão ativos desde a primeira abertura. Antes de conceder qualquer coisa, você pode percorrer os apps ativados e instalados que podem usar a internet, incluindo pacotes de segundo plano e sem ícone na tela inicial. Os apps do sistema só aparecem quando **Mostrar apps do sistema** está ligado.

No alto há um cartão que diz **Um toque para começar**, *O NetCage precisa da vaga de VPN do Android*, com um botão **Conceder permissão**. Ao tocar nele, você vê primeiro a explicação do próprio NetCage:

> O NetCage usa a vaga de VPN do Android
>
> Só os apps de um UID do Android sem internet entram no túnel do NetCage; os apps fora desses UIDs se conectam. O NetCage examina os campos dos cabeçalhos IP e de transporte para endereçar uma recusa local, sem inspecionar conteúdo nem nomes de host. Esse tráfego não é registrado nem encaminhado. Sem a autorização de VPN do Android, o bloqueio não pode começar.

Escolha **Continuar** e aparece a janela de autorização de VPN do próprio Android. Essa janela é do sistema, não do NetCage; é nela que o Android diz que o app pode monitorar o tráfego de rede, o aviso que ele mostra para todo app de VPN. Escolha **Agora não** e nada é pedido: você pode voltar ao cartão quando quiser.

A explicação aparece uma vez. Depois que você a aceita, a janela de autorização se abre direto.

## Que configuração ainda falta? {/* #what-setup-is-still-required */}

Com a permissão de VPN concedida, um cartão **Concluir a configuração** aparece no alto da lista sempre que ainda falta uma permissão útil. Ele lista só as etapas realmente abertas e oferece:

- **Todas as etapas**: abre a tela completa de configuração.
- **Agora não**: adia o cartão. Ele se lembra de quais etapas estavam abertas quando você o dispensou.

A tela completa é **Configurações › Avançado › Configuração e permissões**, e ela relê cada permissão do sistema toda vez que você a abre. Mudar algo nas configurações do Android e voltar mostra, portanto, a situação real, e não uma resposta guardada.

## Que etapas devo concluir? {/* #which-setup-steps-should-i-complete */}

A tela as lista nesta ordem. As etapas que não se aplicam à sua versão do Android não aparecem.

### Por que o NetCage precisa da permissão de VPN? {/* #why-does-netcage-need-vpn-permission */}

Só os apps de um UID do Android bloqueado entram no túnel do NetCage; os apps fora desses UIDs se conectam. O NetCage examina os campos dos cabeçalhos IP e de transporte para endereçar uma recusa local, sem inspecionar conteúdo nem nomes de host. Esse tráfego não é registrado nem encaminhado. Sem a autorização de VPN do Android, o bloqueio não pode começar.

O Android documenta a autorização e o roteamento por app no [guia de VPN para desenvolvedores](https://developer.android.com/develop/connectivity/vpn).

Obrigatória. Nada pode ser bloqueado sem ela.

### Como mantenho o bloqueio ativo em segundo plano? {/* #how-do-i-keep-the-cage-active-in-the-background */}

*Libere o uso de bateria sem restrições para o NetCage, para que seja menos provável o Android parar o bloqueio em segundo plano.*

Muito recomendado. Sem isso, o Android pode parar o serviço, e o bloqueio cai sem avisar. **Abrir configurações do app** leva às informações do NetCage: escolha Bateria e depois o uso sem restrições. Em um Xiaomi, a opção se chama “Sem restrições”. A isenção do modo Soneca do Android, que é separada, é opcional.

### Por que o Android mostra uma notificação permanente de VPN? {/* #why-does-android-show-an-ongoing-vpn-notification */}

O Android exige que a VPN do NetCage funcione como serviço de primeiro plano enquanto o bloqueio está ativo. A versão publicada declara `systemExempted`, o tipo de serviço de primeiro plano previsto para esse `VpnService` configurado; ela não declara `specialUse`. A declaração do tipo, sozinha, não mantém o serviço em execução nem torna o aviso visível.

No Android 13 e mais recentes, permita as notificações para que o aviso da VPN ativa e as ações **Pausar 15 min** e **Parar** continuem visíveis. Depois que você pausa o bloqueio, o aviso de pausa oferece **Retomar** e **Parar**. Se o Android parar o serviço de primeiro plano, todos os apps selecionados voltam à rota de rede normal até você iniciar o bloqueio de novo, desde que a configuração **Bloquear conexões sem VPN** do Android continue desligada.

O Android apresenta `systemExempted` e as condições dele na [referência de tipos de serviço de primeiro plano](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

### Como ativo a VPN sempre ativa? {/* #how-do-i-turn-on-always-on-vpn */}

Este é o mecanismo de persistência que vale a pena configurar: ele liga o bloqueio na inicialização, antes de seus apps começarem.

```text
Configurações › Rede e internet › VPN › ⚙ ao lado do NetCage › VPN sempre ativa
```

A tela de configuração tem um botão **Abrir configurações de VPN** que leva você até lá.

:::warning[Deixe “Bloquear conexões sem VPN” desligado]
Essa chave manda o Android descartar todo o tráfego que não passa pela VPN. O túnel do NetCage leva **só os UIDs do Android bloqueados**, então ligá-la cortaria todos os apps fora desses UIDs: exatamente o contrário do que o NetCage faz.
:::

O Android não oferece a um app nenhum jeito de saber se a VPN sempre ativa está ligada, então o NetCage nunca marca esta etapa como concluída nem insiste nela.

## Os horários precisam de uma permissão de alarme? {/* #do-schedules-need-a-timing-permission */}

Não. O NetCage não tem permissão de alarme exato, então a configuração não tem etapa para isso, e não há nada a conceder.

Alguns minutos antes de um horário ou passe temporário mudar o bloqueio, um alarme acorda o NetCage, e um serviço de primeiro plano curto faz a mudança com o próprio temporizador. Sem a exceção de bateria acima, o Android pode se recusar a iniciar esse serviço em segundo plano. Um alarme comum faz então a mudança, talvez depois do minuto que você escolheu.

[O que acontece em uma mudança](./schedules-and-day-passes.md#what-happens-at-a-boundary) percorre a sequência inteira.

## Como mostro os totais de dados no aparelho? {/* #how-do-i-show-on-device-data-totals */}

**Configurações › Avançado › Conceder Acesso ao uso para ver totais de dados.**

Isso libera os números de **Dados usados** de cada app na tela de detalhes e a ordenação “Dados usados (7 dias)”. A concessão é feita nas configurações do próprio Android, então não há janela dentro do app para ela.

O bloqueio nunca depende disso. Negar não muda nada, a não ser que os totais não aparecem.

## Como inicio o bloqueio junto com o celular? {/* #how-do-i-start-the-cage-with-the-phone */}

**Configurações › Comportamento › Iniciar ao ligar o celular** restaura o bloqueio depois de reiniciar. Com a VPN sempre ativa, o bloqueio está no ar antes que seus apps tenham chance de chegar à rede.

## O que configuro em seguida? {/* #what-should-i-set-up-next */}

- [Cortar a internet de apps](./caging-apps.md): a lista, os filtros, as ações em grupo e os ícones.
- [Widgets e o botão das Configurações rápidas](./widgets-and-tile.md): controlar tudo sem abrir o app.
