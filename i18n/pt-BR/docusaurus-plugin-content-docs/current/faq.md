---
title: "Perguntas frequentes: VPN, bateria e contas"
sidebar_label: "Perguntas frequentes"
description: "Respostas sobre a VPN local do NetCage, quais apps ele pode listar, contas e planos, Cage Packs, bateria, a notificação e o que fazer quando o bloqueio para."
sidebar_position: 12
tags: [faq, troubleshooting]
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"O NetCage é um bloqueador de anúncios?","acceptedAnswer":{"@type":"Answer","text":"Não. O NetCage não é um bloqueador de anúncios nem de conteúdo. Ele recusa a rota de rede de um app inteiro e não filtra anúncios, rastreadores, domínios, sites, respostas de DNS nem conteúdo dentro de um app que você deixa online. Desde a versão 1.14.0, Menos anúncios pode fazer o Android consultar o AdGuard DNS, um serviço que não é nosso e que recusa servidores de anúncios conhecidos."}},{"@type":"Question","name":"Ele deixa o celular lento ou gasta bateria?","acceptedAnswer":{"@type":"Answer","text":"Os apps fora de um UID do Android bloqueado não entram no túnel do NetCage, então ele não processa o tráfego deles. O Android ainda mantém o serviço VPN de primeiro plano enquanto um bloqueio está ativo, por isso o NetCage não promete um custo exatamente zero para o celular inteiro."}},{"@type":"Question","name":"Por que o Android diz que a VPN não tem acesso à internet?","acceptedAnswer":{"@type":"Answer","text":"O Android pode informar que não há acesso à internet porque o túnel local do NetCage não tem rota para uma rede remota. Para os apps que você bloqueia, esse é o limite pretendido. Se o bloqueio aparecer como parado ou revogado, confira o estado mostrado pelo próprio NetCage."}},{"@type":"Question","name":"Posso usar outra VPN ao mesmo tempo?","acceptedAnswer":{"@type":"Answer","text":"Não. O Android permite uma VPN ativa por vez, então conectar outra substitui o NetCage, e os bloqueios dele deixam de valer até você voltar. O NetCage informa o estado revogado e não insiste contra a VPN que você escolheu."}},{"@type":"Question","name":"Ele precisa de root?","acceptedAnswer":{"@type":"Answer","text":"Não. O mecanismo com suporte usa a vaga de VPN do Android, do Android 8.0 em diante. O mecanismo root opcional é experimental, vem desligado e não foi verificado em um aparelho com root."}},{"@type":"Question","name":"Por que um app bloqueado ainda mostra conteúdo?","acceptedAnswer":{"@type":"Answer","text":"O bloqueio impede novas conexões à internet; ele não apaga o conteúdo que o app já guardou em cache. A leitura local pode continuar, e um link passado a um app fora do UID do Android bloqueado usa a rota de rede normal desse app."}},{"@type":"Question","name":"Por que falta um app na lista?","acceptedAnswer":{"@type":"Answer","text":"O NetCage enumera os apps ativados e instalados que pedem a permissão INTERNET do Android. Ele exclui a si mesmo, os apps desativados ou arquivados e os pacotes que não podem usar a internet; os apps do sistema só aparecem quando Mostrar apps do sistema está ligado."}},{"@type":"Question","name":"O NetCage vê minha navegação?","acceptedAnswer":{"@type":"Answer","text":"O NetCage lê na memória os campos de destino e de cabeçalho de transporte para poder endereçar uma recusa local. Ele não inspeciona o conteúdo dos pacotes, não resolve nomes de host e não mantém registro de DNS, de URLs ou de tráfego."}},{"@type":"Question","name":"Preciso de uma conta?","acceptedAnswer":{"@type":"Answer","text":"O firewall, a importação e a denúncia de Cage Packs funcionam sem login. O backup online, o suporte dentro do app e a publicação de um Cage Pack precisam do login do Google, porque os registros deles precisam de um dono."}},{"@type":"Question","name":"Preciso de um plano?","acceptedAnswer":{"@type":"Answer","text":"Não. O bloqueio, os perfis, os horários, os passes temporários, o widget, o botão das Configurações rápidas e o registro de eventos rodam no celular, em todos os planos, com ou sem conta."}},{"@type":"Question","name":"O que é o Pergunte ao NetCage?","acceptedAnswer":{"@type":"Answer","text":"O Pergunte ao NetCage responde com base na documentação pública e traz o link das páginas que usou. Ele recebe só sua pergunta; seu celular, seus apps e sua conta ficam fora disso."}},{"@type":"Question","name":"Bloquear um app muda o próprio app?","acceptedAnswer":{"@type":"Answer","text":"Não. O bloqueio afeta só o roteamento de rede. O app não é modificado, desativado, limpo nem desinstalado. Liberar o último pacote bloqueado de um UID do Android compartilhado devolve a esse UID a rota normal."}},{"@type":"Question","name":"Posso bloquear os dados móveis e manter o Wi-Fi?","acceptedAnswer":{"@type":"Answer","text":"Pode. A linha Bloquear em, na tela de detalhes de um app, tem uma chave para cada rede. A regra é verificada em relação à rede padrão do celular naquele momento, e não à rede de cada socket."}},{"@type":"Question","name":"O bloqueio sobrevive a uma reinicialização?","acceptedAnswer":{"@type":"Answer","text":"Sim, se Iniciar ao ligar o celular estiver ativado, a chave geral estiver ligada e houver uma regra salva ou um horário ativo. A configuração VPN sempre ativa do Android é outra forma de iniciar o serviço; os controles de segundo plano do fabricante ainda podem interferir."}},{"@type":"Question","name":"O bloqueio parou sozinho. Por quê?","acceptedAnswer":{"@type":"Answer","text":"Verifique se outra VPN ocupou a vaga, se o Android parou o serviço de primeiro plano e se todos os apps escolhidos estão, agora, com internet ou em pausa. Resolva a causa indicada no NetCage e inicie o bloqueio de novo; os apps escolhidos usam a rota normal enquanto o serviço VPN está parado, desde que a configuração Bloquear conexões sem VPN do Android continue desligada."}},{"@type":"Question","name":"O que acontece se eu desinstalar um app que tinha bloqueado?","acceptedAnswer":{"@type":"Answer","text":"O NetCage exclui a regra dele e o tira dos seus perfis e horários. Atualizar um app não exclui nada. Um backup que você restaura ainda pode trazer regras de apps que este celular não tem. Você pode removê-las em Regras de apps ausentes."}},{"@type":"Question","name":"Por que o NetCage precisa ver todos os apps instalados?","acceptedAnswer":{"@type":"Answer","text":"Um firewall por aplicativo precisa enumerar os apps ativados capazes de usar a internet, inclusive pacotes de segundo plano e sem ícone que uma consulta específica deixa de fora. O inventário completo fica neste celular; só os nomes dos pacotes em que você mexe podem sair dele, por um backup ou pela publicação de um Cage Pack."}},{"@type":"Question","name":"O NetCage manda o tráfego bloqueado para um servidor VPN?","acceptedAnswer":{"@type":"Answer","text":"Não. O NetCage devolve uma recusa local e não encaminha tráfego bloqueado. À parte disso, ele se conecta para a própria análise de uso e relatórios de falhas, e pode se conectar para os recursos opcionais de conta, suporte, backup, comunicados, atualização e Cage Packs."}},{"@type":"Question","name":"O que acontece quando importo um Cage Pack?","acceptedAnswer":{"@type":"Answer","text":"A importação cria um perfil editável e o deixa desligado. Você pode olhar os apps correspondentes antes de decidir se o ativa."}},{"@type":"Question","name":"Por que o Android mostra uma notificação permanente de VPN?","acceptedAnswer":{"@type":"Answer","text":"O Android exige que a VPN ativa funcione como serviço de primeiro plano. Se esse serviço parar, os apps selecionados voltam à rota de rede normal até você iniciar o bloqueio de novo, desde que a configuração Bloquear conexões sem VPN do Android continue desligada."}}]})}
  </script>
</head>

## O NetCage é um bloqueador de anúncios? {/* #is-netcage-an-ad-blocker */}

Não. O NetCage não é um bloqueador de anúncios nem de conteúdo. Ele recusa a rota de rede de um app inteiro e não filtra anúncios, rastreadores, domínios, sites, respostas de DNS nem conteúdo dentro de um app que você deixa online. Desde a versão 1.14.0, **Menos anúncios** pode fazer o Android consultar o AdGuard DNS, um serviço que não é nosso e que recusa servidores de anúncios conhecidos.

## Ele deixa o celular lento ou gasta bateria? {/* #does-it-slow-my-phone-down-or-use-battery */}

Os apps fora de um UID do Android bloqueado não entram no túnel do NetCage, então ele não processa o tráfego deles. O Android ainda mantém o serviço VPN de primeiro plano enquanto um bloqueio está ativo, por isso o NetCage não promete um custo exatamente zero para o celular inteiro.

## Por que o Android diz que a VPN não tem acesso à internet? {/* #why-does-android-say-vpn-has-no-internet-access */}

O Android pode informar que não há acesso à internet porque o túnel local do NetCage não tem rota para uma rede remota. Para os apps que você bloqueia, esse é o limite pretendido. Se o bloqueio aparecer como parado ou revogado, confira o estado mostrado pelo próprio NetCage.

## Posso usar outra VPN ao mesmo tempo? {/* #can-i-use-another-vpn-at-the-same-time */}

Não. O Android permite uma VPN ativa por vez, então conectar outra substitui o NetCage, e os bloqueios dele deixam de valer até você voltar. O NetCage informa o estado revogado e não insiste contra a VPN que você escolheu.

## Ele precisa de root? {/* #does-it-need-root */}

Não. O mecanismo com suporte usa a vaga de VPN do Android, do Android 8.0 em diante. O mecanismo root opcional é experimental, vem desligado e não foi verificado em um aparelho com root.

## Por que um app bloqueado ainda mostra conteúdo? {/* #why-can-a-caged-app-still-show-content */}

O bloqueio impede novas conexões à internet; ele não apaga o conteúdo que o app já guardou em cache. A leitura local pode continuar, e um link passado a um app fora do UID do Android bloqueado usa a rota de rede normal desse app.

## Por que falta um app na lista? {/* #why-is-an-app-missing-from-the-list */}

O NetCage enumera os apps ativados e instalados que pedem a permissão INTERNET do Android. Ele exclui a si mesmo, os apps desativados ou arquivados e os pacotes que não podem usar a internet; os apps do sistema só aparecem quando Mostrar apps do sistema está ligado.

## O NetCage vê minha navegação? {/* #does-netcage-see-my-browsing */}

O NetCage lê na memória os campos de destino e de cabeçalho de transporte para poder endereçar uma recusa local. Ele não inspeciona o conteúdo dos pacotes, não resolve nomes de host e não mantém registro de DNS, de URLs ou de tráfego.

## Preciso de uma conta? {/* #do-i-need-an-account */}

O firewall, a importação e a denúncia de Cage Packs funcionam sem login. O backup online, o suporte dentro do app e a publicação de um Cage Pack precisam do login do Google, porque os registros deles precisam de um dono.

## Preciso de um plano? {/* #do-i-need-a-plan */}

Não. O bloqueio, os perfis, os horários, os passes temporários, o widget, o botão das Configurações rápidas e o registro de eventos rodam no celular, em todos os planos, com ou sem conta.  [Planos, Family e convites](./plans-and-family.md) mostra o que Plus e Family acrescentam.

## O que é o Pergunte ao NetCage? {/* #what-is-ask-netcage */}

O Pergunte ao NetCage responde com base na documentação pública e traz o link das páginas que usou. Ele recebe só sua pergunta; seu celular, seus apps e sua conta ficam fora disso.  Veja [Pergunte ao NetCage e Falar](./ask-and-speak.md).

## Bloquear um app muda o próprio app? {/* #does-caging-an-app-change-the-app-itself */}

Não. O bloqueio afeta só o roteamento de rede. O app não é modificado, desativado, limpo nem desinstalado. Liberar o último pacote bloqueado de um UID do Android compartilhado devolve a esse UID a rota normal.

## Posso bloquear os dados móveis e manter o Wi-Fi? {/* #can-i-block-mobile-data-but-allow-wi-fi */}

Pode. A linha Bloquear em, na tela de detalhes de um app, tem uma chave para cada rede. A regra é verificada em relação à rede padrão do celular naquele momento, e não à rede de cada socket.

## O bloqueio sobrevive a uma reinicialização? {/* #will-the-cage-survive-a-reboot */}

Sim, se Iniciar ao ligar o celular estiver ativado, a chave geral estiver ligada e houver uma regra salva ou um horário ativo. A configuração VPN sempre ativa do Android é outra forma de iniciar o serviço; os controles de segundo plano do fabricante ainda podem interferir.

## O bloqueio parou sozinho. Por quê? {/* #the-cage-stopped-by-itself-why */}

Verifique se outra VPN ocupou a vaga, se o Android parou o serviço de primeiro plano e se todos os apps escolhidos estão, agora, com internet ou em pausa. Resolva a causa indicada no NetCage e inicie o bloqueio de novo; os apps escolhidos usam a rota normal enquanto o serviço VPN está parado, desde que a configuração Bloquear conexões sem VPN do Android continue desligada.

## O que acontece se eu desinstalar um app que tinha bloqueado? {/* #what-happens-when-i-uninstall-an-app-i-had-caged */}

O NetCage exclui a regra dele e o tira dos seus perfis e horários. Atualizar um app não exclui nada. Um backup que você restaura ainda pode trazer regras de apps que este celular não tem. Você pode removê-las em Regras de apps ausentes.

## Por que o NetCage precisa ver todos os apps instalados? {/* #why-does-netcage-need-full-installed-app-access */}

Um firewall por aplicativo precisa enumerar os apps ativados capazes de usar a internet, inclusive pacotes de segundo plano e sem ícone que uma consulta específica deixa de fora. O inventário completo fica neste celular; só os nomes dos pacotes em que você mexe podem sair dele, por um backup ou pela publicação de um Cage Pack.

## O NetCage manda o tráfego bloqueado para um servidor VPN? {/* #does-netcage-send-caged-traffic-to-a-vpn-server */}

Não. O NetCage devolve uma recusa local e não encaminha tráfego bloqueado. À parte disso, ele se conecta para a própria análise de uso e relatórios de falhas, e pode se conectar para os recursos opcionais de conta, suporte, backup, comunicados, atualização e Cage Packs.

## O que acontece quando importo um Cage Pack? {/* #what-happens-when-i-import-a-cage-pack */}

A importação cria um perfil editável e o deixa desligado. Você pode olhar os apps correspondentes antes de decidir se o ativa.

## Por que o Android mostra uma notificação permanente de VPN? {/* #why-does-android-show-an-ongoing-vpn-notification */}

O Android exige que a VPN ativa funcione como serviço de primeiro plano. Se esse serviço parar, os apps selecionados voltam à rota de rede normal até você iniciar o bloqueio de novo, desde que a configuração Bloquear conexões sem VPN do Android continue desligada.
