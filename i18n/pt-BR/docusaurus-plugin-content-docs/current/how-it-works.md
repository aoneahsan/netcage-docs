---
title: "Como funciona o túnel VPN local do NetCage"
sidebar_label: "Como funciona"
description: "Como o NetCage leva os apps escolhidos a um túnel VpnService local, lê só os cabeçalhos de que a recusa precisa e nunca estabelece um túnel sem nenhum app."
sidebar_position: 2
tags: [mechanism, vpnservice, architecture]
---

O Android não deixa um app comum tirar de outro a permissão `INTERNET` nem escrever regras de firewall. O que ele *permite* é um `VpnService` com **roteamento por app**, e é essa a alavanca que o NetCage usa.

## Como o túnel local recusa uma conexão? {/* #how-does-the-local-tunnel-refuse-a-connection */}

O NetCage monta um túnel VPN que não leva a lugar nenhum:

1. Um endereço privado e uma rota padrão (`0.0.0.0/0`, `::/0`).
2. `addAllowedApplication()` **só para os apps bloqueados**. Com uma lista que não está vazia, o Android leva só esses apps pelo túnel; todos os outros usam a rede como se não existisse VPN.
3. O NetCage recusa cada conexão neste celular. Ele examina na memória os cabeçalhos IP e de transporte para endereçar um reset TCP ou uma resposta ICMP “port unreachable”. Ele não inspeciona o conteúdo do pacote, não resolve nomes de host, não mantém registro de DNS, de URLs ou de tráfego e não encaminha o pacote a um servidor VPN.

O Android define o ciclo de vida da VPN na [referência de `VpnService`](https://developer.android.com/reference/android/net/VpnService) e o roteamento por app na [referência de `VpnService.Builder`](https://developer.android.com/reference/android/net/VpnService.Builder).

O tráfego de um app bloqueado termina, portanto, no aparelho, e o app fica sabendo na hora, em vez de esperar o próprio tempo limite. Essa é a diferença entre um app que diz “sem internet” e um que fica girando. O tráfego não é desacelerado, nem redirecionado, nem filtrado: é recusado.

Os apps fora de um UID do Android bloqueado não entram no túnel do NetCage, então ele não processa o tráfego deles. O app não promete um custo exatamente zero para o celular inteiro: o Android ainda mantém o serviço VPN de primeiro plano enquanto pelo menos um app precisa do túnel.

Como não há servidor do outro lado, o teste de conexão do Android informa que a VPN não tem acesso à internet. Está correto e não causa problema: veja [Limitações](./limitations.md).

## Por que a lista precisa conter um app? {/* #why-must-the-allow-list-contain-an-app */}

**Uma lista de apps vazia não quer dizer “não bloquear nada”. Quer dizer “mandar o celular inteiro para o túnel sem saída”.**

A regra do Android é simples: sem apps indicados, a rota padrão vale para tudo. Um túnel estabelecido com uma lista vazia deixaria o aparelho inteiro offline.

Por isso, o NetCage nunca chega a `establish()` sem que pelo menos um pacote que não seja ele mesmo tenha sido **adicionado com sucesso**. Contar os sucessos, e não os pedidos, é a parte que importa: cinco apps bloqueados, todos desinstalados desde então, passariam por uma verificação ingênua e depois deixariam o aparelho offline.

Quando o conjunto efetivo está vazio, o serviço é parado: o bloqueio fica inativo, e o app diz por quê.

:::note
O pacote do próprio NetCage nunca é adicionado à lista, e o túnel nunca usa `allowBypass()`.
:::

## Como o NetCage escolhe o conjunto bloqueado? {/* #how-does-netcage-choose-the-caged-set */}

Uma única função pura decide quais pacotes o túnel deve levar. A ordem das etapas dela é proposital, porque cada etapa dá um motivo diferente a um resultado vazio, e o app mostra esse motivo a você em vez de uma tela em branco:

1. **A chave geral** e depois a **pausa geral**. As duas deixam suas seleções intactas, em vez de apagá-las.
2. **Elegibilidade**: um app entra se você o bloqueou à mão, ou se algum horário o traz neste momento.
3. **Passes temporários**: um passe em andamento tira do conjunto um app que, sem ele, estaria lá.
4. **Rede**: uma regra só vale nas redes para as quais foi definida, em relação à rede padrão do aparelho naquele momento.
5. **Um filtro defensivo**: valores vazios, repetidos e o próprio NetCage.

Se o resultado for vazio em qualquer etapa, o bloqueio fica inativo. Ele nunca é entregue a `establish()`.

Editar suas regras não reinicia o serviço. O túnel é refeito sem sair do lugar depois de um intervalo curto, então uma sequência rápida de mudanças causa uma refeitura, e não uma dúzia.

## O que acontece antes de o celular ser desbloqueado? {/* #what-happens-before-the-phone-is-unlocked */}

Depois de reiniciar, e antes do primeiro desbloqueio do aparelho, o banco de dados do app não pode ser lido: a criptografia por arquivo do Android ainda não o abriu. O NetCage ainda precisa saber o que bloquear.

Ele prepara esse primeiro túnel com um retrato guardado no armazenamento protegido do aparelho e o passa pela **mesma** função de decisão descrita acima. O caminho anterior ao desbloqueio e o caminho comum não podem, portanto, discordar sobre o que está bloqueado.

O caminho anterior ao desbloqueio não inicia nenhum SDK de rede. As conexões de conta, backup, suporte, análise, comunicados, atualizações e Cage Packs esperam até o Android informar que o celular foi desbloqueado.

## Que mecanismo devo usar? {/* #which-engine-should-i-use */}

O mecanismo com suporte é a VPN descrita acima, e ela é o padrão.

Há também um **mecanismo root** opcional, que escreve regras de firewall direto em vez de ocupar a vaga de VPN. O app o indica como experimental, porque ele nunca funcionou em um aparelho com root. Leia [Limitações](./limitations.md#what-does-experimental-root-mode-mean) antes de ativá-lo.

Nada acima do mecanismo sabe qual deles está em execução. O conjunto de apps bloqueados é calculado do mesmo jeito nos dois casos.
