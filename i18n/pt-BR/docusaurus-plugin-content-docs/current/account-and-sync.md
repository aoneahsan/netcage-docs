---
title: "Suporte, backup e conta"
description: "Entre no NetCage com o Google, guarde backups com versões, restaure uma configuração e seus ícones, fale com o suporte dentro do app e exclua a conta online."
sidebar_position: 8
tags: [account, backup, support, deletion]
---

O firewall funciona sem login. O login do Google serve para os recursos cujos registros privados precisam de um dono: backup online, respostas do suporte dentro do app e publicação de Cage Packs. Importar e denunciar um Cage Pack não precisam de conta.

## Como entro na conta? {/* #how-do-i-sign-in */}

Abra **Configurações › Conta** e escolha **Continuar com o Google**. O Google fornece o nome e o endereço de e-mail para a autenticação; a Supabase guarda o identificador da conta, a ficha de contato e a configuração em versões.

A conta também guarda o idioma que você escolheu, a partir da versão 1.7.0. Outro celular e o site se abrem nele, e os e-mails do NetCage para você são escritos nele.

Para acrescentar um código do autenticador depois do login do Google, leia [Login em duas etapas](./two-step-sign-in.md).

Se os recursos de conta não estiverem disponíveis na versão, o bloqueio continua funcionando. Use a [página de contato](https://netcage.aoneahsan.com/contact) pública para obter ajuda com a conta.

## Como funciona o backup? {/* #how-does-backup-work */}

Com **Sincronizar este dispositivo** ligado, o NetCage pode guardar uma cópia em versões das regras, perfis, horários, preferências, apps ocultos, apps fixados, dados do aparelho e referências de ícones personalizados do celular. O que vale continua sendo o que está no celular.

Se este celular e a configuração guardada na conta forem diferentes, o NetCage pergunta qual manter: **Usar a da conta** ou **Usar a deste celular**. Ele só substitui a outra depois dessa escolha. Uma falha de sincronização deixa a configuração atual deste celular como está.

Os passes temporários em andamento e a pausa geral não entram no backup. São prazos presos ao relógio deste celular.

## Como restauro um backup anterior? {/* #how-do-i-restore-an-earlier-backup */}

Abra **Configurações › Conta › Versões de backup**. Cada versão mostra a hora e os apps bloqueados, perfis e horários dela, da mais nova para a mais antiga. **Restaurar** aplica essa versão neste celular. Seu plano decide quantas versões são guardadas; a mais antiga sai quando uma nova passaria do limite.

## Como os ícones personalizados são restaurados? {/* #how-are-custom-icons-restored */}

Um ícone personalizado fica neste celular enquanto você está sem login. Se você entrar, a imagem escolhida pode ser guardada com o backup. A restauração pede só as linhas de ícones desta conta e compara os nomes de pacotes delas com os apps do celular; ela não envia, nesse pedido, o inventário de apps instalados.

A remoção de um ícone enviado é à prova de falhas. Se o armazenamento não puder confirmar a exclusão, o NetCage mantém o ícone local e a referência online para você tentar de novo.

## Como falo com o suporte dentro do app? {/* #how-do-i-contact-in-app-support */}

Abra **Configurações › Sobre › Obter ajuda**, entre na conta, escolha **Relatar um problema** ou **Pedir um recurso** e envie a mensagem. O login do Google dá um dono ao pedido e um lugar privado para a resposta voltar. A resposta aparece na mesma tela.

O pedido guarda a mensagem e a categoria, a versão do app, a versão do Android e o modelo do celular. Detalhes limitados da última falha de sincronização podem ser incluídos no aviso ao desenvolvedor. O NetCage nunca anexa nomes de apps bloqueados.

## Preciso informar um número de telefone? {/* #is-a-phone-number-required */}

Não. Você pode digitar um ou escolher **Usar o meu** para abrir a janela de sugestão de número do Google. O NetCage só guarda um número depois que você o escolhe e não tem permissão de leitura do telefone.

## Como excluo a conta? {/* #how-do-i-delete-the-account */}

Escolha **Configurações › Conta › Excluir conta**, ou use a [página de exclusão de conta](https://netcage.aoneahsan.com/delete-account) pública.

O servidor primeiro pede ao armazenamento que exclua cada ícone personalizado referenciado. Só uma resposta 2xx, ou um 404 que confirme que o objeto já não existe, permite que a exclusão continue. Qualquer outra resposta preserva a identidade, as referências de ícones e as outras linhas da conta, para você tentar de novo.

Uma exclusão concluída remove a identidade, o backup, as linhas de contato e suporte, as referências de ícones guardados, o registro de autor e os Cage Packs publicados. Os bloqueios guardados neste celular não mudam. Cópias separadas nas caixas de e-mail de contato e suporte podem permanecer até o desenvolvedor excluí-las à mão.

## O que posso fazer sem login? {/* #what-can-i-do-while-signed-out */}

O firewall, os perfis, horários e passes temporários locais, os widgets, a exportação, a importação e a importação e denúncia de Cage Packs continuam funcionando. O backup, as respostas privadas do suporte e a publicação de Cage Packs exigem login.
