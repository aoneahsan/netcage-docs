---
title: "Verificar uma licença white label do NetCage"
sidebar_label: "Verificar uma licença"
description: "Como qualquer pessoa pode verificar uma licença white label do NetCage pela chave ou pelo domínio de uma cópia licenciada, e o que a verificação mostra dela."
sidebar_position: 5
tags: [white-label, verification]
last_update:
  date: 2026-12-20
---

Cada cópia licenciada leva uma chave de licença, e o site dela serve um arquivo de licença. Qualquer pessoa pode conferir os dois na [página de verificação](https://netcage.aoneahsan.com/verify-license). A verificação é feita pelo nosso serviço de licenças.

## Pela chave {/* #by-key */}

Cole a chave. A resposta é uma destas: válida, emitida e ainda em preparação, revogada, ou nenhuma licença com essa chave. Uma licença válida mostra para quem ela é, as plataformas, os domínios, quando foi emitida e até quando vão as atualizações.

## Pelo domínio {/* #by-domain */}

Informe o host em que o site da cópia funciona, como `app.example.com`. O serviço busca o arquivo da licença nesse host por HTTPS e confere a chave que ele indica. A resposta diz se o domínio está licenciado, serve uma licença que não o cobre, serve um arquivo que não indica nenhuma licença válida, não serve arquivo nenhum ou não pôde ser alcançado.

## O que faço com a resposta? {/* #what-should-i-do-with-the-answer */}

| A verificação diz | O que isso quer dizer para você |
|---|---|
| Válida | A empresa indicada tem licença para os domínios e plataformas listados. Se você compra ou usa o app de outra pessoa, pergunte a ela por quê |
| Emitida e ainda em preparação | A licença está paga, e a cópia ainda não saiu. Um app com cara de pronto e essa resposta merece uma pergunta |
| Revogada | A licença foi encerrada, por uso fora dos termos ou em um domínio que ela não cobria |
| Nenhuma licença com essa chave | Primeiro procure erros de digitação na chave, depois peça o certificado a quem vendeu |
| O domínio não serve arquivo nenhum ou não pode ser alcançado | Isso não prova nada, nem a favor nem contra. O site pode estar fora do ar ou o arquivo pode faltar. Tente com a chave |

A verificação trata da licença, não do arquivo no seu celular. Ela não consegue dizer se um APK que você baixou foi alterado. Para isso, compare o SHA-256 do arquivo com o valor que quem o publica informa.

## O arquivo da licença {/* #the-licence-file */}

O site de uma cópia licenciada serve `/.well-known/netcage-white-label-license.json`:

```json
{
  "$schema": "netcage-white-label-license",
  "product": "NetCage",
  "publicKey": "NETCAGE-WL-…",
  "client": "The buyer's company",
  "domain": "app.example.com",
  "verifyUrl": "https://netcage.aoneahsan.com/verify-license?key=NETCAGE-WL-…",
  "issuedAt": "…"
}
```

A mesma pasta serve o certificado da licença como `netcage-white-label-license.pdf`. Nós acrescentamos os dois arquivos quando implantamos a cópia; o comprador não os escreve.

## O que uma verificação nunca mostra {/* #what-a-check-never-shows */}

Um endereço de e-mail, um número de telefone ou um preço. Só o que é público: o nome do cliente, os domínios licenciados, as plataformas, a situação e as datas.
