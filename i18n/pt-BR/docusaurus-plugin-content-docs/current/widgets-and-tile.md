---
title: "Widgets e o botão das Configurações rápidas"
description: "Controle o bloqueio sem abrir o app: um botão das Configurações rápidas para a chave geral e um widget com uma chave para cada app que você fixar nele."
sidebar_position: 7
tags: [widgets, quick-settings, usage]
---

Duas superfícies funcionam sem abrir o NetCage: um **botão das Configurações rápidas** na aba de notificações e um **widget na tela inicial**.

## Como controlo a chave geral pelas Configurações rápidas? {/* #how-do-i-control-the-master-switch-from-quick-settings */}

O botão é a chave geral. Tocar nele liga ou desliga todo o bloqueio, e o subtítulo diz em que estado você está: o número de apps sem internet quando ele está ativo, ou por que não está.

Ele reflete o estado **verificado**, e não uma configuração lembrada. O Android costuma desenhar um botão em um processo criado segundos antes, com o app já encerrado há muito tempo, então o botão pergunta ao mecanismo o que está de fato em execução antes de aparecer. É por isso que ele nunca se oferece para “ligar” um bloqueio que já está ativo nem anuncia sucesso sobre um túnel que foi revogado.

Dois casos se comportam de um jeito especial:

- **Permissão de VPN ainda não concedida.** A autorização precisa de uma tela visível, e um botão não é uma, então ele abre o NetCage em vez de não fazer nada em silêncio.
- **Nada bloqueado.** Não há nada para estabelecer, então o botão fica inativo.

O subtítulo aparece no Android 10 e mais recentes; no Android 8 e 9, o botão mostra só o nome e o estado.

### Como adiciono o botão das Configurações rápidas? {/* #how-do-i-add-the-quick-settings-tile */}

No **Android 13 e mais recentes**, **Configurações ▸ Avançado ▸ Adicione o botão do NetCage pela janela do sistema** pede ao Android que ofereça o botão direto.

Abaixo do Android 13, o botão também existe: abra a aba de notificações, edite os botões e arraste o **NetCage** da lista de botões disponíveis.

## Como controlo apps pela tela inicial? {/* #how-do-i-control-apps-from-the-home-screen */}

Adicione o widget do jeito de sempre: toque e segure a tela inicial ▸ Widgets ▸ NetCage.

Há um widget com dois formatos realmente diferentes, escolhidos pelo tamanho que você dá a ele:

- **Pequeno**: a chave geral e o número de apps bloqueados, e nada mais. Qualquer coisa além disso ficaria cortada nesse tamanho, e uma linha cortada é pior que uma ausente.
- **Médio**: a linha da chave geral e uma chave direta para cada app que você fixou. Até três aparecem; além disso, o widget diz **mais N apps**.

Quando nada está bloqueado, ele diz *Nenhum app sem internet*. Quando a permissão de VPN não foi concedida, diz *Abra o NetCage para permitir a VPN*. Quando não há apps fixados, o widget médio diz *Fixe apps na tela de detalhes*.

Como o botão, o widget lê o estado real do mecanismo, e não um sinal guardado, então um widget recriado em um processo novo mostra o que está de fato em execução.

### Como fixo apps no widget? {/* #how-do-i-pin-apps-to-the-widget */}

Abra a tela de detalhes de um app e use **Fixar no widget**; **Desafixar do widget** o retira. Uma linha fixada no widget liga e desliga o bloqueio daquele app diretamente, sem abrir o NetCage.

Os apps fixados fazem parte da configuração, então a exportação e a importação os incluem. Se você ativar o backup da conta, eles também são guardados com essa configuração em versões, para restaurar em outro celular.

## Enquanto uma importação está sendo concluída {/* #while-an-import-is-being-finished */}

Se a importação de uma configuração foi interrompida, as duas superfícies dizem **Concluindo uma importação** e ficam inertes até ela terminar. Não há nada seguro que um toque possa fazer enquanto as duas metades de uma configuração não combinam, então nenhuma oferece um controle que não poderia cumprir.
