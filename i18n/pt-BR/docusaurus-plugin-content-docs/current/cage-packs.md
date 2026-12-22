---
title: "Cage Packs: compartilhe e importe conjuntos de apps"
sidebar_label: "Cage Packs"
description: "Publique, importe, denuncie e bloqueie perfis compartilhados do NetCage, os Cage Packs, sem expor a conta do autor, e veja por que um pack fica indisponível."
sidebar_position: 6
tags: [cage-packs, profiles, sharing, moderation]
---

Um Cage Pack é um perfil editável que se pode compartilhar, com um nome, um emoji e uma lista de pacotes do Android. A importação cria um perfil e o deixa desligado. Olhe primeiro os apps e depois decida se quer ativá-lo.

## Como publico um Cage Pack? {/* #how-do-i-publish-a-cage-pack */}

Entre na conta, abra **Perfis**, escolha um perfil e selecione **Publicar Cage Pack**. Confira o que passa a ser público, aceite os Termos dos Cage Packs atuais e escolha **Publicar**.

Qualquer pessoa com o link pode ler o nome, o emoji e a lista de pacotes do Android do pack. Abrir o link também devolve um ID opaco do autor, para que outro celular possa reconhecer e bloquear packs do mesmo autor. Ele não devolve sua identidade do Google nem seu ID de usuário da Supabase.

Não publique ódio, assédio, conteúdo sexual ou violento, instruções ilegais, falsidade de identidade, promoção de malware nem links enganosos. Uma denúncia pode tirar um pack de novas importações enquanto ele é analisado.

## Como vejo ou excluo os packs que publiquei? {/* #how-do-i-see-or-delete-the-packs-i-published */}

Abra **Configurações ▸ Conta ▸ Seus Cage Packs**: cada pack mostra os apps, quantas vezes foi importado e o link. **Excluir** desativa o link de vez, e ninguém mais pode importá-lo. As cópias que outras pessoas já importaram, seu próprio perfil e as denúncias sobre o pack ficam como estão. Um pack em análise depois de uma denúncia não pode ser importado até a análise terminar.

## Como importo um Cage Pack? {/* #how-do-i-import-a-cage-pack */}

Abra o link no NetCage. Importar não precisa de conta. A prévia mostra os apps instalados neste celular e conta os nomes de pacotes que não estão instalados. O NetCage pula os pacotes ausentes.

Escolha **Importar** para criar um perfil editável. Ele fica desligado até você examiná-lo e decidir ativá-lo.

## Como denuncio um Cage Pack? {/* #how-do-i-report-a-cage-pack */}

Escolha **Denunciar** na prévia da importação, selecione um motivo, acrescente detalhes se quiser e envie. Denunciar não precisa de conta. A primeira denúncia válida impede novas importações enquanto o desenvolvedor analisa o pack. Na instalação que fez a denúncia, a importação continua desativada.

O NetCage envia o código do pack, o motivo, os detalhes opcionais e um token aleatório desta instalação. O serviço de denúncias guarda um hash do token, derivado por HMAC, para evitar repetições e limitar o volume de denúncias.

## Como bloqueio um autor? {/* #how-do-i-block-a-publisher */}

Escolha **Bloquear** na prévia da importação. A importação desse pack é desativada, e este celular recusa futuros packs com o mesmo ID opaco de autor. O ID fica neste celular; bloquear não informa sua escolha ao autor.

Um **Desfazer** fica disponível na hora. Mais tarde, abra **Configurações ▸ Dados ▸ Autores bloqueados** e escolha **Desbloquear**. Remover o bloqueio local não traz de volta um pack que o autor removeu ou que a moderação tornou indisponível.

## Por que um Cage Pack está indisponível? {/* #why-is-a-cage-pack-unavailable */}

O autor pode tê-lo removido, uma denúncia pode tê-lo posto em análise, o desenvolvedor pode tê-lo removido depois da análise, ou o autor pode ter excluído a conta. Um autor suspenso não consegue voltar a publicar excluindo e recriando o registro local de autor.

## Preciso de uma conta? {/* #do-i-need-an-account */}

Publicar precisa de uma conta conectada, para que o pack tenha dono. Importar, denunciar e bloquear autores neste celular funcionam sem login.

Leia os [Termos dos Cage Packs](https://netcage.aoneahsan.com/terms), que são os que valem, e a [explicação completa sobre privacidade](./privacy.md) antes de publicar.
