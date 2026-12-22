---
title: "Perfis: corte a internet de um grupo de apps"
sidebar_label: "Perfis"
description: "Reúna apps em um conjunto com nome (trabalho, viagem, estudo) e corte a internet de todos em uma ação, substituindo a seleção atual ou somando a ela."
sidebar_position: 5
tags: [profiles, usage]
---

Um perfil é um grupo de apps com nome e, se você quiser, um emoji. É uma seleção salva, não um modo: criar um não muda nada por si só, e ativá-lo é uma única ação que você pode desfazer.

Abra-o pelo menu (⋮) da lista de apps ▸ **Perfis**.

## Como crio um perfil? {/* #how-do-i-create-a-profile */}

**Novo perfil** pede um nome e, se quiser, um emoji de uma paleta pequena. **Salvar seleção atual** cria um perfil com tudo o que está sem internet agora, o que costuma ser o caminho mais fácil: bloqueie os apps que quiser e salve o resultado como *Noite* ou *Foco*.

Um perfil precisa de um nome e de pelo menos um app. Os dois são verificados no próprio campo, então você descobre antes de tocar em salvar:

- *Dê um nome ao perfil*
- *Você já tem um perfil com esse nome*
- *Escolha pelo menos um app*

## Como edito um perfil? {/* #how-do-i-edit-a-profile */}

O menu de cada perfil oferece:

| Ação | O que faz |
|---|---|
| **Editar apps** | Abre a lista de apps do perfil, com busca |
| **Renomear** | Muda o nome |
| **Duplicar** | Copia o perfil, para que uma variação não custe o original |
| **Excluir** | Remove o perfil |

Editar os apps de um perfil não muda o que está bloqueado agora. Ative-o de novo para aplicar o conjunto novo.

## Como ativo um perfil? {/* #how-do-i-activate-a-profile */}

A ativação pergunta como o perfil deve se combinar com o que já está bloqueado:

- **Substituir a seleção**: sua seleção manual passa a ser exatamente os apps deste perfil. É a opção padrão.
- **Adicionar à seleção**: os apps do perfil se somam ao que já está bloqueado; nada é liberado.

A confirmação diz o nome do perfil, *Noite: perfil ativado*, e oferece **Desfazer**, que restaura a seleção exatamente como estava antes.

:::note[A ativação mexe só na sua seleção manual]
Os horários contribuem com os apps deles à parte. Ativar um perfil nunca pode cancelar um horário em silêncio, e um horário nunca pode sobrescrever a seleção que você fez à mão.
:::

## Como uso um perfil em um horário? {/* #how-do-i-use-a-profile-in-a-schedule */}

Um [horário](./schedules-and-day-passes.md) pode ter como alvo um perfil em vez de um só app. É a forma habitual de fazer algo como “bloquear o perfil *Foco* nos dias úteis das 09:00 às 17:00”: edite os apps do perfil, e todos os horários que apontam para ele acompanham.

### Compartilhar um perfil como Cage Pack {/* #share-a-profile-as-a-cage-pack */}

Uma pessoa conectada pode publicar um perfil como Cage Pack depois de aceitar os termos de publicação atuais. O link expõe o nome do pack, o emoji e a lista de pacotes do Android, além de um ID opaco do autor usado para bloqueio; ele não expõe a identidade do autor no Google ou na Supabase.

Importar não precisa de conta. A importação cria um perfil editável e o deixa desligado, para que quem o recebe veja os apps correspondentes instalados antes de decidir se o ativa. A denúncia e o bloqueio de autores estão em [Cage Packs](./cage-packs.md).

## Como restauro um perfil de um backup? {/* #how-do-i-restore-a-profile-from-backup */}

Os perfis mantêm uma identidade independente do aparelho na exportação, na importação e no backup opcional da conta. Um horário se refere a essa identidade, e não ao nome do perfil, então renomear um perfil não o separa do horário dele. Veja [Suporte, backup e conta](./account-and-sync.md).
