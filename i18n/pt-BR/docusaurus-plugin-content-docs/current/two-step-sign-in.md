---
title: "Login em duas etapas na conta do NetCage"
sidebar_label: "Login em duas etapas"
description: "Acrescente um código do autenticador depois do login do Google, guarde códigos de recuperação, lembre um aparelho Android e obtenha ajuda sem os códigos."
sidebar_position: 8.1
tags: [account, privacy]
---

O login em duas etapas acrescenta um código do app autenticador depois do login do Google. Ele protege a conta do NetCage, que guarda seu backup, seus pedidos de suporte, seus Cage Packs publicados e seu plano; já o firewall do seu celular nunca precisa dele, com ou sem login.

## Como ativo? {/* #how-do-i-turn-it-on */}

Abra **Configurações › Conta › Segurança** no app, ou a aba Segurança da sua conta no site, e escolha **Adicionar um código**. Leia o código QR com um app autenticador, ou digite nele a chave de configuração à mão, e depois informe o código de seis dígitos que o app mostra para terminar.

O NetCage então mostra dez códigos de recuperação. Você os vê uma vez. Copie ou baixe os códigos e guarde-os em algum lugar que você alcance sem este celular. Cada um funciona uma vez.

## O que acontece quando entro na conta? {/* #what-happens-when-i-sign-in */}

Depois do login do Google, **Confira seu app autenticador** pede o código atual. Cinco códigos errados seguidos iniciam uma espera de cinco minutos.

No app para Android, você pode marcar **Lembrar este dispositivo por 7 dias**. A opção começa desmarcada. Um dispositivo lembrado pula o código por até sete dias, mas nunca abre a administração; no site, **Lembrar este navegador por 30 dias** faz o mesmo, exceto no Safari e em um iPhone ou iPad, onde um código é pedido depois de cada login do Google.

## O que vejo em Segurança? {/* #what-can-i-see-under-security */}

**Logins recentes** lista seus últimos dez logins com o navegador ou app, o sistema, a hora e como a segunda etapa foi cumprida, para que um login que não foi seu se destaque. Ela nunca mostra um lugar. **Sair em todos os outros** encerra todos os outros logins, enquanto os dispositivos lembrados continuam lembrados até você escolher **Esquecer este** ou **Esquecer todos**. **Criar novos códigos** substitui seus códigos de recuperação. O conjunto antigo deixa de funcionar.

## E se eu perder o celular? {/* #what-if-i-lose-my-phone */}

Entre com o Google, escolha **Usar um código de recuperação** e informe um código não usado. Depois escolha **Configurar um celular novo** em até dez minutos; passado esse tempo, ele pede outro código.

## E se os códigos também sumiram? {/* #what-if-the-codes-are-gone-too */}

O login em duas etapas continua ativo depois de configurado. Só o suporte do NetCage o desativa. Escreva pela página de contato pública, usando o endereço de e-mail da conta. O desenvolvedor confirma que é você, remove o app autenticador, os códigos de recuperação e os dispositivos lembrados e encerra seus logins em todos os lugares, e o NetCage avisa por e-mail o endereço da conta quando termina.

## O que o NetCage guarda? {/* #what-does-netcage-keep */}

A chave de configuração fica com o Supabase Auth, para que ele possa conferir seus códigos. O NetCage guarda só hashes com chave dos códigos de recuperação e um registro de quando códigos foram tentados ou usados. A [página de privacidade](./privacy.md#what-happens-when-i-turn-on-two-step-sign-in) lista cada registro e por quanto tempo ele fica.
