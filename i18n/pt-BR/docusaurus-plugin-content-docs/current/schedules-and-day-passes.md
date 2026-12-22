---
title: "Horários e passes temporários"
description: "Horários que se repetem e bloqueiam um perfil ou um app, passes que devolvem a internet por pouco tempo, a pausa geral e o que acontece em cada mudança."
sidebar_position: 6.5
tags: [schedules, day-pass, timing]
---

Dois mecanismos põem e tiram apps do bloqueio sozinhos: os **horários**, que se repetem, e os **passes temporários**, que valem uma vez. Uma **pausa geral** para tudo por um quarto de hora.

## Como crio um horário que se repete? {/* #how-do-i-create-a-repeating-schedule */}

Um horário é um período recorrente em que um alvo fica sem internet. Abra a lista pelo menu (⋮) da lista de apps ▸ **Horários** e depois **Novo horário**.

| Campo | O que quer dizer |
|---|---|
| **Aplica-se a** | Exatamente um: **Um perfil** ou **Um só app**, nunca os dois, nunca nenhum |
| **Início**, **Fim** | Horas do dia, no horário local do aparelho |
| **Dias** | Em quais dias da semana o período começa |
| **Ativado** | Desliga um horário sem excluí-lo |

O editor diz o que entendeu:

- **Vira a noite**: a hora do fim é igual ou anterior à do início, então o período segue pelo dia seguinte.
- **Vale o dia todo**: início e fim são iguais, então o período cobre o dia inteiro.

A verificação acontece no próprio campo: *Escolha um perfil ou um app*, *Escolha pelo menos um dia*.

### Como os horários se combinam? {/* #how-do-schedules-combine */}

Os horários **se somam e nunca se anulam**. Dois períodos que se sobrepõem no mesmo app o mantêm bloqueado durante os dois inteiros; nenhum deles o libera.

Um horário também nunca mexe na sua seleção manual. Um app que você bloqueou à mão continua bloqueado quando o período de um horário termina: o horário só *acrescenta* enquanto está aberto. Um app trazido por um horário e sem regra própria é tratado como bloqueado nas duas redes, o mesmo padrão de um bloqueio manual novo.

### Como faço um horário virar a noite? {/* #how-do-i-run-a-schedule-overnight */}

Um período que vira a noite pertence ao dia em que **começa**. Um período de sexta, das 22:00 às 06:00, ainda é o horário de sexta às 02:00 de sábado, então o fato de sábado não estar entre os dias dele não o encerra antes.

### O que acontece quando o relógio muda? {/* #what-happens-when-the-clock-changes */}

Os períodos são avaliados como instantes, e não comparando horas de relógio, então os dois dias do ano em que o relógio salta se resolvem sem ambiguidade:

- Um período que **começa dentro de uma hora pulada** (início do horário de verão) começa assim que o tempo recomeça.
- Um período que **atravessa uma hora repetida** (fim do horário de verão) a cobre inteira: o início usa a primeira ocorrência, e o fim, a segunda.

## O que acontece em uma mudança {/* #what-happens-at-a-boundary */}

No início de um período, os apps do alvo entram no conjunto bloqueado; no fim, saem dele. Nos dois casos, o NetCage recalcula o conjunto inteiro e refaz o túnel sem sair do lugar. O serviço não é reiniciado, e os apps que já estavam bloqueados não são perturbados.

Pouco antes de uma mudança, o Android pode mostrar uma notificação silenciosa com o título **NetCage** que diz *Toque para gerenciar*. É o NetCage já acordado. Ele não tem permissão de alarme exato, então um alarme aproximado o acorda antes, e cada despertar cai mais perto que o anterior; por, no máximo, os últimos 10 minutos, um serviço de primeiro plano curto mantém o processador acordado e faz a mudança com o próprio temporizador.

Esse serviço só começa quando já existe a autorização de VPN do Android, e, sem a [exceção de bateria](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background), o Android pode se recusar a iniciá-lo em segundo plano. Nos dois casos, um alarme comum na hora da mudança, ou uma tarefa do WorkManager, fica de reserva, então a mudança pode vir depois do minuto escolhido. Qualquer que seja o caminho, ele lê o relógio atual e recalcula todo o conjunto bloqueado, em vez de repetir uma previsão antiga.

Só o prazo mais próximo fica armado, e ele é armado de novo depois de cada um, então um celular com muitos horários ainda segue uma única sequência de despertares por vez.

Os prazos também são cumpridos enquanto o celular ainda está bloqueado depois de reiniciar.

## Como dou um passe temporário? {/* #how-do-i-grant-a-day-pass */}

Um passe temporário deixa um app bloqueado voltar a ficar online por um tempo definido; depois disso, ele volta a ser bloqueado sem que você faça mais nada.

Abra a tela de detalhes do app e use a linha **Passe temporário**:

- Durações prontas: **5 min**, **15 min**, **1 h**.
- **Outro**: qualquer valor de 1 a 720 minutos.

O app precisa estar bloqueado antes. Se não estiver, os botões ficam desativados, e a linha diz isso: *Corte a internet deste app primeiro: o passe interrompe um bloqueio*.

Enquanto um passe vale, a linha do app mostra o selo **Liberado por …**, e a tela de detalhes diz *Liberado por 12 min · volta a ser bloqueado às 14:20*, com um **Cancelar** que encerra o passe na hora.

**Configurações ▸ Comportamento ▸ Duração padrão do passe temporário** (5, 15, 30 ou 60 minutos; 15 por padrão) é o valor com que a janela **Outro** se abre.

Se todos os apps bloqueados estiverem com passe ao mesmo tempo, o bloqueio fica inativo até o primeiro terminar: não sobra nada para levar ao túnel, e uma lista vazia nunca é estabelecida. Veja [Como funciona](./how-it-works.md#why-must-the-allow-list-contain-an-app).

## Como pauso todos os bloqueios por 15 minutos? {/* #how-do-i-pause-every-cage-for-15-minutes */}

A notificação do bloqueio traz a ação **Pausar 15 min**. Ela suspende tudo por quinze minutos; o cabeçalho diz **Em pausa** e mostra a hora em que o bloqueio volta, e a notificação oferece **Retomar** para encerrar antes.

Uma pausa deixa cada seleção, perfil e horário exatamente como está. Desligar a chave geral também, e essa é a versão sem prazo da mesma ideia.

:::note[Nem os passes temporários nem a pausa fazem parte da sua configuração]
Os dois são prazos em andamento, medidos pelo relógio deste celular, então nenhum é exportado, importado ou guardado no backup da conta. Restaurar “liberado até as 14:20” depois dessa hora poderia liberar um app sem que ninguém esperasse.
:::
