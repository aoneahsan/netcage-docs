---
title: "Configurações e seus dados"
description: "As configurações do bloqueio e da aparência, exportar e importar sua configuração, o registro de eventos, os apps ocultos e o que não é sincronizado."
sidebar_position: 9
tags: [settings, backup, export, import, event-log, appearance]
---

Tudo nesta página fica em **Configurações**, aberta pelo ícone na barra superior da lista de apps. Os grupos abaixo seguem os títulos dos grupos no app.

## Como defino o comportamento do bloqueio? {/* #how-do-i-set-cage-behaviour */}

| Configuração | O que faz |
| --- | --- |
| **Iniciar ao ligar o celular** | Traz o bloqueio de volta depois de reiniciar. Combine com a VPN sempre ativa para que os apps bloqueados nunca tenham um intervalo de conexão antes de você desbloquear o celular; veja [Instalação e configuração](/install-and-setup). |
| **Mostrar número de apps na notificação** | Põe o número de apps bloqueados na notificação permanente da VPN. A notificação em si é exigida pelo Android e não pode ser ocultada. |
| **Duração padrão do passe temporário** | A duração com que o passe **Outro** se abre: 5, 15, 30 ou 60 minutos. |

## Como escolho a aparência? {/* #how-do-i-choose-the-appearance */}

**Tema** (Sistema, Claro, Escuro), **Cores dinâmicas** (o Android 12+ tira a cor de destaque do seu papel de parede), **Preto AMOLED** (um tema escuro de preto puro, que economiza energia em telas OLED) e **Vibração ao toque** (a pequena vibração quando um bloqueio muda).

Essas preferências fazem parte da configuração. A exportação e a importação as levam, e o backup opcional da conta pode restaurá-las em outro celular.

**Idioma**, a partir da versão 1.7.0, escolhe um dos dez idiomas que o NetCage fala: inglês, chinês simplificado, hindi, espanhol, árabe, francês, português do Brasil, russo, japonês e urdu. O globo no alto de cada tela abre a mesma lista. Até você escolher um, o NetCage segue o celular. As versões anteriores estão em inglês. A escolha não vai em um arquivo exportado. Com login, ela fica na sua conta.

## Como cuido dos meus dados? {/* #how-do-i-manage-my-data */}

### Como exporto uma configuração? {/* #how-do-i-export-a-configuration */}

Grava toda a sua configuração em um único arquivo JSON: cada regra e as redes dela, seus perfis e os apps deles, seus horários, seus apps ocultos, seus widgets fixados e suas preferências. Você escolhe o destino no seletor de arquivos do sistema, então ele pode ir para o Drive, para o aparelho ou para qualquer outro lugar onde seu celular salve arquivos.

Não há no arquivo nada pessoal além da sua própria configuração. Ele contém nomes de pacotes, ou seja, contém a lista dos apps que você bloqueou, então trate-o como trataria essa lista.

### Como importo uma configuração? {/* #how-do-i-import-a-configuration */}

Lê um arquivo gravado por **Exportar configuração** e **substitui** por ele sua configuração atual. Não é uma mescla: importar é a forma de passar uma configuração para um celular novo ou voltar a uma que você sabe que funciona.

Vale a pena saber duas coisas:

- **Ele é validado antes.** Um arquivo de uma versão mais nova do NetCage, ou um que uma edição deixou inválido, é recusado inteiro. Uma importação parcial nunca acontece.
- **É seguro interromper.** Se o app for encerrado no meio da importação, o NetCage percebe na próxima abertura e termina o trabalho antes que qualquer outra coisa leia suas regras. Você pode ver por um instante uma tela de recuperação enquanto isso acontece; ela some sozinha.

### Como removo todos os bloqueios? {/* #how-do-i-clear-every-cage */}

Libera todos os apps de uma vez. Isso apaga as **regras**, não seus perfis nem horários; portanto, um horário que bloqueia algo hoje à noite ainda vai fazê-lo. Use quando quiser recomeçar a lista do zero.

### Como leio o registro de eventos? {/* #how-do-i-read-the-event-log */}

Um registro local, em linguagem simples, do que o mecanismo fez: apps bloqueados, liberados, passe temporário dado, horário iniciado ou encerrado, restauração na inicialização, app desinstalado, erros do mecanismo. Ele responde a “por que aquele app voltou a ter internet?” sem adivinhação.

O registro fica só no aparelho. Ele nunca é sincronizado nem enviado: nem para uma conta, nem para os relatórios de falhas, nem para nada. **Limpar registro de eventos** o esvazia. A partir da versão 1.14.0, ele pergunta antes.

### Como trago apps ocultos de volta ou removo regras de apps ausentes? {/* #how-do-i-restore-hidden-apps-or-remove-missing-app-rules */}

**Apps ocultos** lista tudo o que você ocultou da lista principal, para você trazer um de volta. **Regras de apps ausentes** lista regras que vieram com um backup ou uma configuração importada, de apps que este celular não tem. Elas são mantidas, e não excluídas, porque o mesmo backup pode servir a outro celular. As duas são explicadas em [Cortar a internet de apps](/caging-apps).

### Autores de Cage Packs bloqueados {/* #blocked-cage-pack-publishers */}

**Autores bloqueados** lista IDs opacos de autores guardados neste celular. **Desbloquear** remove a escolha local. Isso não traz de volta um pack que o autor removeu ou que a moderação tornou indisponível.

## Como escolho os controles avançados? {/* #how-do-i-choose-advanced-controls */}

O **mecanismo root** tem uma seção própria, logo abaixo de **Avançado**. Ele é opcional e claramente indicado como experimental. Nunca funcionou em um aparelho com root; veja em [Limitações](/limitations) exatamente o que isso quer dizer.

## Como escolho os controles de privacidade? {/* #how-do-i-choose-privacy-controls */}

**Comunicados** é a única chave de privacidade em Configurações, e ela começa desligada. A análise de uso e os relatórios de falhas estão ativos desde a primeira abertura, sem chave para desligá-los.

A tela inicial diz isso uma vez, na primeira abertura, antes de você chegar às Configurações, em um aviso com o título **O NetCage conta como é usado**. Ele cita Google Analytics for Firebase, Amplitude, Microsoft Clarity e Sentry e explica o limite das telas que podem ser gravadas com segurança. **Ok** fecha o aviso.

Comunicados dá o consentimento ao OneSignal e inscreve esta instalação só depois que você liga a chave. Desligá-la cancela a inscrição e revoga o consentimento do SDK. Leia [Privacidade](./privacy.md) para saber os dados exatos e os limites de cada provedor.

O firewall funciona sem login. O login do Google cuida dos recursos que precisam de um registro privado: backup online, respostas do suporte dentro do app e publicação de Cage Packs. Importar e denunciar um Cage Pack continuam disponíveis sem login. **Excluir conta** só remove os registros online depois de confirmar que cada ícone personalizado referenciado foi excluído ou já não existe; uma falha do armazenamento preserva a conta e deixa você tentar de novo.

## Onde encontro a versão e os links públicos? {/* #where-do-i-find-the-version-and-public-links */}

Em **Sobre**: a versão, links para o site e para esta documentação, a política de privacidade e os termos, e **Mais da Zaions**.
