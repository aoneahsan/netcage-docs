---
title: "Os limites do NetCage e os motivos deles"
sidebar_label: "Limitações"
description: "O que o NetCage não pode fazer e por quê: uma VPN por vez, bloqueio por UID do Android, links passados adiante, conteúdo em cache, DNS e o root experimental."
sidebar_position: 11
tags: [limitations, troubleshooting]
---

Estas são características do método, não defeitos. A maioria vem direto de [como ele funciona](./how-it-works.md), e nenhuma pode ser contornada dentro do NetCage.

## Por que só uma VPN pode funcionar? {/* #why-can-only-one-vpn-run */}

O Android permite uma VPN. Enquanto o NetCage está ativo, você não pode usar outra, e conectar outra VPN revoga o NetCage.

Isso é tratado, e não escondido: o app informa *Outra VPN assumiu o lugar. O NetCage parou. O Android só permite uma VPN por vez.* e não fica tentando de novo sem parar.

## Por que alguns apps são bloqueados juntos? {/* #why-are-some-apps-caged-together */}

O roteamento por app do Android trabalha com IDs de usuário, não com pacotes. Os apps instalados com um mesmo ID, portanto, são bloqueados juntos, e não há como separá-los.

Quando isso acontece, a tela de detalhes do app diz o nome dos outros, para você ver exatamente o que é afetado.

## Por que um link passado adiante ainda pode se conectar? {/* #why-can-a-handoff-still-connect */}

Se um app bloqueado abre um link em um navegador que está fora do UID do Android bloqueado, é esse navegador que carrega a página, pela rota normal dele. O mesmo vale para qualquer coisa entregue a outro app fora do UID bloqueado.

## Por que o conteúdo em cache continua lá? {/* #why-does-cached-content-remain */}

Cortar a rede não apaga o que um app já baixou. Um app bloqueado pode continuar mostrando textos, imagens ou um feed que buscou antes.

## Por que o Android diz que a VPN não tem internet? {/* #why-does-android-say-the-vpn-has-no-internet */}

O Android testa as redes VPN e pode informar isso. Está correto: o túnel realmente não tem internet, porque não há nada do outro lado. O aviso não causa problema, e nada está quebrado.

## O que acontece com o DNS? {/* #what-happens-to-dns */}

O NetCage não define nenhum servidor DNS. Um app bloqueado pode herdar o resolvedor da rede padrão, mas o pacote DNS dele entra no mesmo túnel e recebe uma recusa local. O NetCage não lê nem registra o nome de host que o app pediu. Desde a versão 1.14.0, **Menos anúncios** pode fazer o Android consultar o AdGuard DNS, um serviço que não é nosso e que recusa servidores de anúncios conhecidos.

## Por que as regras de rede seguem a rede padrão? {/* #why-do-transport-rules-follow-the-default-network */}

“Bloquear só nos dados móveis” é verificado em relação à **rede padrão atual** do Android. Um app de terceiros não consegue ver qual rede cada socket usa, então a regra é tão precisa quanto o Android permite a um app, e não vale conexão por conexão.

## A rede do sistema pode contornar o NetCage? {/* #can-system-networking-bypass-netcage */}

Alguns componentes do sistema podem contornar uma VPN de terceiros. Isso não muda o que o NetCage faz: ele bloqueia os apps comuns que você escolhe, não a plataforma.

## Por que um total de dados pode somar vários apps? {/* #why-can-data-totals-cover-several-apps */}

Os números de **Dados usados** vêm da contagem do próprio Android, que é por ID de usuário. Quando apps compartilham um, o número soma todos, e a tela de detalhes diz isso.

O acesso ao uso é opcional; negá-lo não muda nada no bloqueio: você só não vê os totais.

## O NetCage copia conversas RCS? {/* #does-netcage-copy-rcs-chats */}

O NetCage copia só SMS. As conversas RCS do Google Mensagens não são copiadas.

## Que apps o NetCage pode listar? {/* #which-apps-can-netcage-list */}

A lista mostra só apps que pedem a permissão `INTERNET` do Android, e só os que realmente podem ser executados. Apps desativados, apps que o Play arquivou automaticamente e o próprio NetCage nunca estão nela. Veja [Cortar a internet de apps](./caging-apps.md#what-appears-in-the-list).

## Por que “Bloquear conexões sem VPN” deve ficar desligado? {/* #why-should-block-connections-without-vpn-stay-off */}

A chave **Bloquear conexões sem VPN** do Android descartaria todo o tráfego fora da VPN. Como o túnel do NetCage leva só os UIDs do Android bloqueados, ligá-la corta todos os apps fora desses UIDs. Deixe-a desligada: veja [Instalação e configuração](./install-and-setup.md#how-do-i-turn-on-always-on-vpn).

## O que faço se o bloqueio parar? {/* #what-should-i-do-if-the-cage-stops */}

Verifique se outra VPN ocupou a vaga, se o Android parou o serviço de primeiro plano e se todos os apps escolhidos estão, agora, com internet ou em pausa. Resolva a causa indicada no NetCage e inicie o bloqueio de novo. Enquanto o serviço VPN de primeiro plano está parado, os apps escolhidos usam a rota de rede normal, desde que a configuração **Bloquear conexões sem VPN** do Android continue desligada.

As restrições de bateria e os controles de segundo plano dos fabricantes podem parar o serviço. Permita a notificação permanente, considere a exceção de bateria e use a VPN sempre ativa onde o celular a oferecer.

## O que significa o modo root experimental? {/* #what-does-experimental-root-mode-mean */}

O NetCage contém um segundo mecanismo, que escreve regras de firewall direto em um aparelho com root em vez de ocupar a vaga de VPN. Ele é opcional, em **Configurações › Mecanismo root**, e o app o indica assim: *Experimental: não verificado em aparelhos com root*.

Essa indicação é literal: **ele nunca funcionou em um aparelho com root**, porque não havia nenhum disponível para testá-lo. A montagem dos comandos dele tem testes unitários, o que não é o mesmo que uma verificação. O mecanismo VPN continua sendo o padrão com suporte e a alternativa de reserva.

Se você o ativar, vale saber duas coisas, e o app diz as duas:

- O NetCage nunca pede permissão ao `su` antes de você tocar em **Verificar root**.
- As regras de root vivem no kernel e não saem junto com o app. Antes de desinstalar, desative o modo root ou use **Limpar regras de root**. Reiniciar também as apaga.
