---
title: "Atualizar o APK do NetCage, passo a passo"
sidebar_label: "Atualizações"
description: "O NetCage vem em APK, então nenhuma loja o atualiza por você. Como instalar a versão nova por cima, por que o Android recusa e o que mudam os arquivos de texto."
sidebar_position: 8.6
tags: [updates, release]
last_update:
  date: 2026-12-20
---

O NetCage avisa quando sai uma versão nova. A ação de atualizar abre o download do APK assinado no site do NetCage.

## Por que o NetCage pede que eu atualize? {/* #why-does-netcage-ask-me-to-update */}

Uma versão foi substituída. Em uma atualização comum, você vê “O NetCage tem uma versão nova, obrigatória na próxima vez que você o abrir.” Em uma urgente, o NetCage mostra “Esta versão precisa ser atualizada”, com o motivo, e fica nessa tela até ser atualizado.

## Como atualizo o NetCage? {/* #how-do-i-update-netcage */}

1. Use a ação de atualizar no app, ou volte ao [site do NetCage](https://netcage.aoneahsan.com/download).
2. Leia [o que mudou](./changelog.md), se quiser saber antes. O [feed de versões](/feed) traz a mesma lista para um leitor de feeds.
3. Compare o SHA-256 do arquivo com o valor da página inicial do site.
4. Abra o arquivo e instale-o por cima da cópia que você tem. Não desinstale antes: remover o app remove as regras guardadas neste celular.
5. Abra o NetCage e veja se o cabeçalho ainda diz **Bloqueio ativo**. Os apps que você bloqueou ficam online enquanto o bloqueio está parado, então olhe antes de guardar o celular.

Tenha um backup. O Android recusa um substituto cujo certificado de assinatura seja diferente do da cópia instalada, então exporte sua configuração antes de remover o app antigo e importe-a depois de instalar o novo.

## Por que o Android recusa a versão nova? {/* #why-does-android-refuse-the-new-version */}

O motivo de sempre é o certificado de assinatura. O Android só instala um APK por cima de outro se os dois foram assinados com a mesma chave. O NetCage 1.11.0 usa o mesmo certificado da 1.10.0, então essa atualização entra direto por cima. Uma cópia vinda de outro lugar que não o site do NetCage pode não corresponder, e o Android faz bem em recusá-la.

## Que mudanças chegam sem um APK novo? {/* #which-changes-arrive-without-a-new-apk */}

As correções de texto, a partir da versão 1.5.0. O NetCage busca arquivos assinados com as palavras corrigidas quando você o abre e passa a usá-los na próxima abertura. Recursos novos e permissões novas sempre precisam de um APK novo. [A página de privacidade](./privacy.md#which-providers-can-receive-data) lista o que essa verificação envia.

## E se eu estiver offline? {/* #what-if-im-offline */}

O NetCage continua funcionando. Nada é barrado porque uma verificação não alcançou o servidor; uma atualização que o NetCage já anunciou continua valendo na próxima vez que você o abrir.

## O site se atualiza do mesmo jeito? {/* #does-the-website-update-the-same-way */}

Sim, e quase sempre sem perguntar: uma aba aberta passa para a versão nova na próxima troca de página. Se uma versão for substituída, o site pede que você atualize; atualizar recarrega a página.

Veja também: [Histórico de versões](./changelog.md) · [Configurações e dados](./settings-and-data.md)
