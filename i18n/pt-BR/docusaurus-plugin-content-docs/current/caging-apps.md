---
title: "Cortar a internet de apps: lista, regras e Desfazer"
sidebar_label: "Cortar a internet de apps"
description: "A lista de apps, busca, filtros e ordem, cortes em grupo com Desfazer, regras de rede por app, ícones personalizados, apps ocultos e regras de apps removidos."
sidebar_position: 4
tags: [usage, app-list, icons]
---

Cortar a internet de um app é tocar em uma chave na linha dele. Todo o resto desta página trata de achar rápido o app certo e de cuidar de muitos ao mesmo tempo.

## O que aparece na lista {/* #what-appears-in-the-list */}

O NetCage lista os apps ativados e instalados que pedem a permissão `INTERNET` do Android. Isso inclui apps sem ícone na tela inicial e outros pacotes de segundo plano: se um pacote ativado pode se conectar, o lugar dele é na lista.

O NetCage deixa de fora:

- **O próprio NetCage.** Ele nunca aparece na lista e nunca pode ser bloqueado.
- **Os apps do sistema**, a menos que você ligue **Configurações › Comportamento › Mostrar apps do sistema**.
- **Os apps desativados e arquivados.** Um app congelado por uma ferramenta de administração ou de desenvolvimento, ou que o Play arquivou automaticamente (o registro e os dados ficam, o APK não), não pode ser executado; por isso, não aparece como app que se possa bloquear.

É por isso que o NetCage pede visibilidade completa dos pacotes. Uma consulta limitada aos apps com ícone deixaria de fora os pacotes de segundo plano que um firewall por aplicativo precisa deixar você escolher. O inventário completo do que está instalado fica neste celular; só os nomes dos pacotes em que você mexe podem sair dele, por um backup explícito ou pela publicação de um Cage Pack.

O Android explica a diferença entre consultas a apps específicos e visibilidade ampla nas [orientações sobre visibilidade de pacotes](https://developer.android.com/training/package-visibility).

## Como corto a internet de um app? {/* #how-do-i-cage-one-app */}

Toque na chave da linha. A linha ganha o selo **Sem internet**, e o cabeçalho no alto da tela passa a **Bloqueio ativo**, com o número de apps bloqueados.

Desligar a chave geral deixa suas seleções exatamente como estão: ela para de aplicar o bloqueio, não apaga nada.

## Como encontro o app certo? {/* #how-do-i-find-the-right-app */}

**Buscar apps** procura pelo nome do app.

Os **filtros** ficam acima da lista. Um filtro só é oferecido quando a lista tem algo que corresponda a ele, então você nunca toca em um que não traga nada:

| Grupo | Filtros |
|---|---|
| Alcance | Todos · Sem internet · Com internet · Usuário · Sistema |
| Rede | Só Wi-Fi · Só dados móveis |
| Categoria | Navegadores · Jogos · Social · Mídia · Compras · Finanças · Notícias · Mapas · Produtividade |

**Sem internet** quer dizer *bloqueado de fato neste momento*, à mão ou por um horário. A partir da versão 1.14.0, isso continua valendo com a chave geral desligada, e suas escolhas não somem da lista.

**Ordenar por** fica no menu (⋮) no alto à direita: Nome, Sem internet primeiro, Instalados recentemente, Dados usados (7 dias), Bloqueados recentemente. A ordem por uso só é oferecida quando o acesso ao uso foi concedido; veja [Instalação e configuração](./install-and-setup.md#how-do-i-show-on-device-data-totals).

## Como corto ou libero a internet de vários apps? {/* #how-do-i-cage-or-release-several-apps */}

Quando um filtro ou uma busca reduz a lista a dois ou mais apps, aparece embaixo uma barra de ações com **Cortar todos (N)** e **Liberar todos (N)**. As duas agem sobre **tudo o que está aparecendo**: o filtro e a busca, juntos, decidem o que é isso. Cada botão só aparece quando faria algo: **Cortar todos** quando pelo menos um app à vista tem internet, **Liberar todos** quando pelo menos um está sem.

A barra, de propósito, não aparece na lista sem filtro, então não há como cortar a internet do celular inteiro por engano.

Para cortar a internet de todos os navegadores, então: toque em **Navegadores** e em **Cortar todos**. A confirmação diz *Seleção atualizada* e traz **Desfazer**, que restaura exatamente o que estava selecionado antes.

## Como mudo a regra de um app? {/* #how-do-i-change-one-apps-rule */}

Tocar em uma linha abre a tela de detalhes do app.

| Controle | O que faz |
|---|---|
| **Bloquear em**: Wi-Fi, Dados móveis | Limita a regra a uma rede. Um app bloqueado só nos dados móveis ainda tem Wi-Fi |
| **Passe temporário** | Deixa este app voltar a ficar online por pouco tempo; veja [Horários e passes temporários](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) |
| **Nota** | Por que você o bloqueou. É sua; nada a lê |
| **Dados usados** | Total, Wi-Fi e dados móveis, em Hoje / 7 dias / 30 dias. Precisa do acesso ao uso |
| **Fixar no widget** | Acrescenta uma chave direta deste app ao widget da tela inicial |
| **Definir um ícone personalizado** | Escolha uma imagem para este app |
| **Ocultar da lista** | Tira o app da lista sem excluir a regra dele |
| **Abrir informações do app**, **Abrir app**, **Desinstalar** | Levam às telas do próprio Android |

Ela também mostra a versão do app, o UID, as datas de instalação e atualização e a loja que o instalou.

### Por que alguns apps são bloqueados juntos? {/* #why-are-some-apps-caged-together */}

Alguns apps são instalados com um mesmo ID de usuário. O Android bloqueia por ID de usuário, então esses apps são bloqueados juntos, e não há como separá-los. Quando é o caso, a tela de detalhes diz o nome dos outros, para você ver exatamente o que mais é afetado.

O mesmo vale para os números de **Dados usados**: a contagem do Android é por ID de usuário, então, onde apps compartilham um, os totais somam todos. A tela de detalhes diz isso ali mesmo.

## Como escolho um ícone personalizado? {/* #how-do-i-choose-a-custom-app-icon */}

**Configurações › Aparência › Ícones dos apps** escolhe entre:

- **Ícones dos apps instalados**: o ícone real do app.
- **Genéricos por categoria**: um símbolo neutro por categoria, para uma lista mais calma.

Independentemente dessa configuração, qualquer app pode receber um **ícone personalizado** na tela de detalhes. A imagem é escolhida no seletor de fotos do próprio Android, que entrega ao NetCage só a imagem que você selecionou: o app não tem permissão de armazenamento nem de mídia e não vê mais nada. **Remover ícone personalizado** traz o original de volta.

Um ícone personalizado fica neste celular enquanto você está sem login. Se você entrar, a imagem escolhida pode ser guardada com seu backup, para que outro celular a restaure. Essa cópia guardada é uma imagem privada de 192 × 192 pixels, sem link público. Ela só é sincronizada quando tem 32 KB (32.768 bytes) ou menos; uma maior fica neste celular, e o NetCage avisa quando você a define. A restauração dos ícones pede as linhas de ícones da própria pessoa conectada e compara os nomes de pacotes com os apps deste celular; ela não envia, nesse pedido, o inventário completo dos apps instalados. A remoção de um ícone enviado é à prova de falhas: se o pedido ao armazenamento falhar, o NetCage mantém a referência e deixa você tentar de novo. Veja [Suporte, backup e conta](./account-and-sync.md).

## Como oculto ou trago de volta um app? {/* #how-do-i-hide-or-restore-an-app */}

**Ocultar da lista** é para os apps em que você nunca mais quer pensar. O app some da lista; a regra dele não muda.

Eles ficam em **Configurações › Dados › Apps ocultos (N)**, onde **Mostrar** traz um de volta. A linha só aparece quando há algo oculto.

## O que acontece com a regra quando um app é desinstalado? {/* #what-happens-to-a-rule-when-an-app-is-uninstalled */}

A regra vai junto. O NetCage exclui a regra, tira o app dos seus perfis e horários e o desafixa do widget. Atualizar um app não exclui nada.

Um backup feito em outro celular ainda pode trazer regras de apps que este não tem. O NetCage as mantém, porque o mesmo backup pode servir ao outro celular. Remova uma aqui, e ela também some do próximo backup.

Essas regras ficam reunidas em **Configurações › Dados › Regras de apps ausentes (N)**, que abre uma tela **Regras de apps ausentes** onde cada uma tem o botão **Remover**. A linha só aparece quando existem regras assim.
