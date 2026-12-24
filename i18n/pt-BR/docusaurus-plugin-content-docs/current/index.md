---
title: "Configure o NetCage e conheça os limites dele"
description: "A primeira configuração do NetCage, o firewall para Android, os guias mais abertos, como manter o bloqueio ativo à noite e o que um firewall por app não faz."
slug: /
sidebar_position: 1
sidebar_label: "Visão geral"
tags: [overview, android, firewall]
last_update:
  date: 2026-12-22
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Que versão estas páginas descrevem?","acceptedAnswer":{"@type":"Answer","text":"O NetCage 1.14.0, lançado em @@DATE_LONG_1_14_0@@. O histórico de versões lista o que cada uma acrescentou, então você consegue saber se uma tela descrita aqui já está no seu celular."}},{"@type":"Question","name":"O NetCage está no Google Play?","acceptedAnswer":{"@type":"Answer","text":"Não. É um APK assinado, no site do NetCage. O Android pode pedir que você permita instalações pelo navegador ou gerenciador de arquivos usado, e o próprio NetCage avisa quando sai uma versão nova."}},{"@type":"Question","name":"O bloqueio estava desligado de manhã. Onde olhar?","acceptedAnswer":{"@type":"Answer","text":"Verifique três coisas: se outra VPN ocupou a vaga, se as configurações de bateria pararam o NetCage em segundo plano e se todos os apps escolhidos estão com internet ou com um passe temporário. O registro de eventos, em Configurações, diz qual delas foi."}},{"@type":"Question","name":"Onde ficam minhas regras?","acceptedAnswer":{"@type":"Answer","text":"No celular. Sem uma conta, elas não vão a nenhum outro lugar. Você pode exportá-las para um arquivo, ou entrar com o Google e guardar backups com versões. Importar um arquivo substitui sua configuração; as duas não são mescladas."}},{"@type":"Question","name":"Posso testar com um app e desfazer tudo?","acceptedAnswer":{"@type":"Answer","text":"Pode. Ao liberar a internet do app, ele volta na hora à conexão normal, e nada dentro dele foi mudado. Se você desinstalar o NetCage, todos os apps voltam a ficar online."}},{"@type":"Question","name":"E se minha dúvida não estiver respondida aqui?","acceptedAnswer":{"@type":"Answer","text":"O Pergunte ao NetCage, na tela Ajuda, procura nestas páginas para você. Se elas não tratarem do assunto, escreva para nós em Configurações › Sobre › Obter ajuda, ou use a página de contato do site. Quem responde é uma pessoa da equipe."}}]})}
  </script>
</head>

O NetCage é um firewall por aplicativo para Android que recusa as conexões Wi-Fi e móveis dos apps que você escolhe, enquanto o resto do celular continua online. Este site é o manual dele.

**Baixar o app:** [baixe o APK assinado](https://netcage.aoneahsan.com/download) para Android 8.0 ou mais recente. Sem root, sem conta. Os [planos e preços](https://netcage.aoneahsan.com/pricing) estão no site, e [Baixar o NetCage](/apps) mostra todos os lugares onde ele é publicado.

Há no seu celular um app que não deveria estar online. Estas páginas tratam do que vem depois: instalar o NetCage, tirar o app da rede, mantê-lo fora dela e saber quando algo ainda consegue passar.

O NetCage funciona ocupando a vaga de VPN do Android, e a maioria das dúvidas que chegam aqui parte desse único fato. É por isso que o Android pergunta sobre uma VPN quando você só queria bloquear um jogo. É por isso que o celular pode dizer que a VPN não tem acesso à internet, o que é verdade e não causa problema. E é por isso que a VPN do trabalho e o NetCage não podem funcionar ao mesmo tempo. [Como funciona](./how-it-works.md) explica o túnel, e [Limitações](./limitations.md) diz o que ele não alcança.

O resto depende mais do seu celular. As configurações de bateria decidem se o bloqueio ainda estará ativo amanhã de manhã, e uma chave do Android, **Bloquear conexões sem VPN**, cortaria a rede de todos os apps que você não bloqueou. [Instalação e configuração](./install-and-setup.md) trata das duas na ordem em que o celular pergunta.

Ainda na dúvida? [O site do NetCage](https://netcage.aoneahsan.com) mostra o app em si. Se você já usa outro firewall, leia primeiro [o que ganharia e perderia com a troca](./compare/index.md). Para algumas pessoas, o melhor é ficar onde estão.

## Do que seu celular precisa primeiro {/* #what-your-phone-needs-first */}

O NetCage pede muito pouco, e nada do que ele pede é irreversível.

- **Android 8.0 ou mais recente.** Sem root e sem computador. O APK vem do site, então o Android vai perguntar uma vez se o navegador ou gerenciador de arquivos usado pode instalar apps.
- **A autorização de VPN do Android.** É a única permissão sem a qual o bloqueio não funciona. O Android mostra o mesmo aviso para todo app de VPN; o NetCage explica primeiro o que faz com a vaga.
- **Notificações, no Android 13 e mais recentes.** O Android exige um aviso permanente enquanto o bloqueio está ativo. Com as notificações permitidas, esse aviso traz **Pausar 15 min** e **Parar**; sem elas, o serviço ainda aparece na lista de apps ativos do Android.
- **A exceção de bateria.** Não é obrigatória, mas é o que mantém o bloqueio ativo durante a noite na maioria dos celulares.
- **O acesso ao uso, se você quiser totais de dados.** Ele ativa os números de **Dados usados** de cada app e nada mais. O bloqueio nunca depende dele.

Os horários não precisam de permissão de alarme. O NetCage não tem nenhuma permissão de alarme exato, então não há etapa para isso, e o [guia de configuração](./install-and-setup.md#do-schedules-need-a-timing-permission) explica como ele acerta a hora sem ela.

## Comece aqui {/* #start-here */}

1. [Instale o APK](./install-and-setup.md#how-do-i-install-netcage). Compare o SHA-256 dele com o valor da página inicial do site antes de abri-lo.
2. [Dê ao NetCage a vaga de VPN](./install-and-setup.md#why-does-netcage-need-vpn-permission). Ele se explica primeiro, depois o Android pergunta. Nada pode ser bloqueado até você concordar.
3. [Corte a internet de um app](./caging-apps.md#how-do-i-cage-one-app) com a chave na linha dele e abra esse app. Ele deve dizer que está sem internet.
4. [Libere o NetCage da otimização de bateria](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background), para que seja menos provável o Android parar o bloqueio enquanto você dorme.
5. [Ative a VPN sempre ativa](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) se o bloqueio deve voltar sozinho depois de reiniciar. Deixe desligada a chave logo abaixo dela.

## Guias mais abertos {/* #popular-guides */}

- [Bloquear um app nos dados móveis, mas não no Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule): uma regra por rede, definida na tela de detalhes do app.
- [Cortar a internet de todos os navegadores ou jogos de uma vez](./caging-apps.md#how-do-i-cage-or-release-several-apps): filtre a lista e corte a internet do que aparece, com opção de desfazer.
- [Bloquear pelo relógio](./schedules-and-day-passes.md): à noite, no horário de aula ou de madrugada, e o que acontece quando o relógio muda.
- [Liberar um app por dez minutos](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass): um passe temporário que termina sozinho.
- [Salvar um conjunto de apps como perfil](./profiles.md): trabalho, viagem ou estudo, ativado de uma vez.
- [Controlar o bloqueio pela aba de notificações](./widgets-and-tile.md): o botão das Configurações rápidas e o widget da tela inicial.
- [Chamadas de spam](./spam-calls.md): Bloqueie um número, todos os que começam igual, países inteiros ou números ocultos no Android 10 e mais novos, e denuncie o spam para que conte para todos.
- [Bloqueio de apps e apps ocultos](./app-lock-and-hidden-apps.md): Ponha um PIN ou sua digital em qualquer app, ou oculte-o da tela inicial, da lista de apps e da busca. O que fazer se esquecer o PIN ou remover o NetCage.
- [Apps pré-instalados](./preinstalled-apps.md): Desative ou remova sem computador os apps que vieram com o celular: quais o NetCage permite, como trazê-los de volta e quanto espaço isso libera.
- [Menos anúncios, sem apps novos](./fewer-ads-and-no-new-apps.md): Impeça que alguém instale apps no seu celular e veja menos anúncios em apps e navegadores com o AdGuard DNS: como ativar cada um e o que eles não barram.
- [Tela ligada](./keep-the-screen-on.md): Impeça a tela de apagar por uma hora, quatro horas, durante a carga ou até você parar, em todos os apps ou só em alguns, com um nível de bateria para encerrar.
- [Mensagens](./messages.md): Copie os SMS do seu celular Android para a sua conta do NetCage e leia-os no site, inclusive os códigos. Eles são trancados no celular, e só você consegue abri-los.
- [Mandar sua configuração para alguém](./cage-packs.md): um Cage Pack chega desligado, para a pessoa olhar antes de usar.
- [Passar para um celular novo](./account-and-sync.md#how-does-backup-work): backup opcional com login do Google, ou um arquivo que você mesmo leva.
- [Instalar uma atualização](./app-updates.md): nenhuma loja faz isso por você, então veja como fazer e por que o Android pode recusar um arquivo.
- [Ver o que Plus e Family acrescentam](./plans-and-family.md): limites e preços lado a lado. O firewall é o mesmo nos três.
- [Ler o que sai do seu celular](./privacy.md): cada provedor, o que recebe e o que dá início a isso.

## Quatro ideias que explicam quase todo o NetCage {/* #four-ideas-that-explain-most-of-netcage */}

Quase toda surpresa que as pessoas relatam volta a uma destas. Leia-as uma vez e o resto do manual fica mais rápido.

### O bloqueio é um túnel que não leva a lugar nenhum {/* #the-cage-is-a-tunnel-that-goes-nowhere */}

O NetCage ocupa a vaga de VPN do Android e monta um túnel que termina no celular. O Android leva para ele os apps que você bloqueou, e o NetCage responde a cada tentativa de conexão com uma recusa: um reset TCP ou um “port unreachable” ICMP quando consegue endereçá-la, e silêncio quando não consegue. Nada é encaminhado, então não há servidor, nem teste de velocidade a fazer, nem país a escolher. Os apps que você não bloqueou nunca entram no túnel. Até a consulta DNS de um app bloqueado entra no mesmo túnel e recebe a mesma recusa; o NetCage não define nenhum servidor DNS. [Como funciona](./how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) traz os detalhes.

### O Android separa apps por UID, não por nome {/* #android-sorts-apps-by-uid-not-by-name */}

O Android dá a cada app um ID de usuário, e o roteamento da VPN trabalha com esses IDs. A maioria dos apps tem um só para si. Alguns compartilham um, em geral porque a mesma empresa os criou, e o Android não consegue separá-los. Bloqueie um, e os que dividem o ID com ele ficam bloqueados junto. [Por que alguns apps são bloqueados juntos?](./caging-apps.md#why-are-some-apps-caged-together) mostra como saber.

### Os horários só acrescentam {/* #schedules-only-ever-add */}

Você pode cortar a internet de um app à mão, por um perfil ou por um horário. Tudo isso se soma. Dois horários que se sobrepõem mantêm o app bloqueado durante os dois inteiros, e o fim de um horário nunca libera um app que você bloqueou à mão. Só três coisas soltam um app bloqueado: você o libera, um [passe temporário](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) está valendo, ou você pausa tudo com **Pausar 15 min** ou com a chave geral. Uma pausa deixa cada seleção exatamente como estava. [Como os horários se combinam?](./schedules-and-day-passes.md#how-do-schedules-combine) percorre um exemplo.

### Uma regra de rede segue a rede padrão do celular {/* #a-network-rule-follows-the-phones-default-network */}

“Bloquear só nos dados móveis” é verificado em relação à rede que o Android está usando como padrão naquele momento. Um app não consegue ver qual rede cada conexão de outro app usa, então a regra muda quando o celular passa do Wi-Fi para os dados móveis, e não conexão por conexão. [Limitações](./limitations.md#why-do-transport-rules-follow-the-default-network) explica por quê.

## Sua primeira semana, um passo por dia {/* #your-first-week-a-step-a-day */}

A configuração põe o bloqueio para funcionar. Esta é a ordem em que nós aprenderíamos o resto, uma coisa pequena por dia, para que cada controle tenha um dia para se provar antes do próximo.

1. **Corte a internet de um app e olhe o registro.** Escolha algo que você quase não usa, abra-o e depois abra o [registro de eventos](./settings-and-data.md#how-do-i-read-the-event-log). Você verá o bloqueio começar e o app sem internet. O registro fica no celular e nunca é enviado.
2. **Separe um app por rede.** Abra a tela de detalhes de um app e feche só a rota móvel dele. Desligue e ligue o Wi-Fi e veja a regra seguir a rede padrão.
3. **Crie um perfil.** Reúna os apps que andam juntos, como tudo o que você não quer no trabalho, e [aplique-os de uma vez](./profiles.md#how-do-i-activate-a-profile).
4. **Ponha o perfil em um horário.** Adicione os dias e as horas. Pouco antes de uma mudança, o Android pode mostrar uma notificação silenciosa que diz *Toque para gerenciar*: é o NetCage acordando antes para a mudança cair na hora. [O que acontece em uma mudança](./schedules-and-day-passes.md#what-happens-at-a-boundary) explica esses despertares.
5. **Dê um passe temporário.** Na tela de detalhes de um app bloqueado, escolha 5 min, 15 min, 1 h ou uma duração sua, de até 720 minutos. A linha mostra quando ele volta a ser bloqueado, e **Cancelar** encerra o passe antes.
6. **Deixe a chave à mão.** Adicione o [botão das Configurações rápidas](./widgets-and-tile.md#how-do-i-add-the-quick-settings-tile) para a chave geral, ou fixe alguns apps no widget da tela inicial.
7. **Guarde uma cópia.** [Exporte sua configuração](./settings-and-data.md#how-do-i-export-a-configuration) para um arquivo, ou entre com o Google e deixe o [backup](./account-and-sync.md#how-does-backup-work) guardar versões para você.

## Quando algo não está certo {/* #when-something-isnt-right */}

Comece pelo que você vê. Cada linha aponta para a página que trata do assunto.

| O que você vê | A causa de sempre | Leia |
| --- | --- | --- |
| O Android diz que a VPN não tem acesso à internet | É o túnel funcionando: ele não tem rede remota, de propósito | [Limitações](./limitations.md#why-does-android-say-the-vpn-has-no-internet) |
| O bloqueio estava desligado de manhã | As configurações de bateria pararam o serviço, ou o celular reiniciou sem Iniciar ao ligar o celular | [Manter o bloqueio ativo](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) |
| O NetCage informa que a permissão foi revogada | Outra VPN ocupou a vaga | [Uma VPN por vez](./limitations.md#why-can-only-one-vpn-run) |
| Um app bloqueado ainda mostra o feed | Ele mostra o que já tinha salvado | [Conteúdo em cache](./limitations.md#why-does-cached-content-remain) |
| Um link de um app bloqueado abriu mesmo assim | O navegador o buscou pela própria rota | [Links passados adiante](./limitations.md#why-can-a-handoff-still-connect) |
| Dois apps ficaram offline quando você bloqueou um | Eles compartilham um UID do Android | [Bloqueados juntos](./caging-apps.md#why-are-some-apps-caged-together) |
| Um app não está na lista | É um app do sistema, está desativado ou arquivado, ou nunca pede internet | [O que aparece na lista](./caging-apps.md#what-appears-in-the-list) |
| Todos os apps perderam a conexão | **Bloquear conexões sem VPN**, do Android, está ligado | [Deixe desligado](./limitations.md#why-should-block-connections-without-vpn-stay-off) |
| O Android não instala a versão nova | O arquivo não foi assinado com a chave do NetCage | [Atualizações](./app-updates.md#why-does-android-refuse-the-new-version) |
| O link de um Cage Pack diz que ele está indisponível | O autor o removeu, ele está em análise, ou a conta do autor não existe mais | [Cage Packs](./cage-packs.md#why-is-a-cage-pack-unavailable) |
| Você perdeu o celular que tem seu app autenticador | Use um código de recuperação | [Login em duas etapas](./two-step-sign-in.md#what-if-i-lose-my-phone) |

Se nada disso bater, [Limitações](./limitations.md#what-should-i-do-if-the-cage-stops) lista as três verificações a fazer sempre que o bloqueio parar.

## Onde fica cada coisa no app {/* #where-things-live-in-the-app */}

Os nomes de menu aqui são os que o app mostra. As configurações do próprio Android variam um pouco de um fabricante para outro.

| Para fazer isto | Abra |
| --- | --- |
| Concluir as permissões que a configuração pediu | **Configurações › Avançado › Configuração e permissões** |
| Mostrar apps do sistema na lista | **Configurações › Comportamento › Mostrar apps do sistema** |
| Trazer o bloqueio de volta depois de reiniciar | **Configurações › Comportamento › Iniciar ao ligar o celular** |
| Mudar a duração inicial de um passe temporário personalizado | **Configurações › Comportamento › Duração padrão do passe temporário** |
| Trazer de volta um app que você ocultou | **Configurações › Dados › Apps ocultos** |
| Remover regras de apps que este celular não tem mais | **Configurações › Dados › Regras de apps ausentes** |
| Desbloquear o autor de um Cage Pack | **Configurações › Dados › Autores bloqueados** |
| Escolher a aparência dos ícones | **Configurações › Aparência › Ícones dos apps** |
| Entrar ou restaurar um backup mais antigo | **Configurações › Conta**, depois **Versões de backup** |
| Ver os Cage Packs que você publicou | **Configurações › Conta › Seus Cage Packs** |
| Convidar alguém para o Family | **Configurações › Conta › Family** |
| Ativar o login em duas etapas | **Configurações › Conta › Segurança** |
| Excluir a conta online | **Configurações › Conta › Excluir conta** |
| Escrever para a equipe | **Configurações › Sobre › Obter ajuda** |
| Experimentar o mecanismo root experimental | **Configurações › Mecanismo root** |

A chave VPN sempre ativa do Android fica nas configurações do próprio celular, em geral em **Rede e internet › VPN**, atrás da engrenagem ao lado do NetCage. [Instalação e configuração](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) traz o caminho completo.

## Passar para um celular novo {/* #moving-to-a-new-phone */}

Há duas maneiras de levar uma configuração, e cada uma serve a pessoas diferentes.

**Um arquivo que você mesmo leva.** No celular antigo, [exporte a configuração](./settings-and-data.md#how-do-i-export-a-configuration). No novo, instale o NetCage, conceda a vaga de VPN e [importe o arquivo](./settings-and-data.md#how-do-i-import-a-configuration). Nenhuma conta entra nisso. A importação substitui o que o celular novo tinha, e é verificada antes: um arquivo de um NetCage mais novo, ou que uma edição tenha deixado inválido, é recusado inteiro, e não aplicado pela metade. Se o app for fechado no meio, ele termina o trabalho na próxima abertura, antes que qualquer coisa leia suas regras.

**Backup com login do Google.** Ative **Sincronizar este dispositivo** e o NetCage guarda versões das suas regras, perfis, horários, preferências, apps ocultos e fixados e referências de ícones personalizados. Entre no celular novo e ele pergunta qual configuração manter, **Usar a da conta** ou **Usar a deste celular**, e não substitui nada até você escolher. As [versões de backup](./account-and-sync.md#how-do-i-restore-an-earlier-backup) permitem voltar a uma cópia mais antiga.

De um jeito ou de outro, duas coisas ficam para trás: um passe temporário em andamento e uma pausa em curso. As duas são prazos presos ao relógio do celular antigo, então não viajam. E um app que o celular novo não tem mantém a regra em **Configurações › Dados › Regras de apps ausentes** até você instalá-lo ou remover a regra.

## O que fica no celular {/* #what-stays-on-the-phone */}

Suas regras, perfis, horários e o registro de eventos vivem no celular. Sem login, nada disso vai a lugar algum, a menos que você mesmo exporte um arquivo. Entrar com o Google acrescenta backups com versões, respostas do suporte, ícones personalizados guardados e a possibilidade de publicar um Cage Pack; cada um guarda o que precisa e nada além. O bloqueio em si lê só os campos de cabeçalho de que precisa para montar uma recusa, não guarda nenhum registro do que um app bloqueado tentou alcançar e nunca vê os apps que você deixou online.

Uma coisa funciona com ou sem login: a análise de uso e os relatórios de falhas estão ativos desde a primeira abertura, e o NetCage avisa isso uma vez. Eles não recebem nomes de pacotes, nomes de perfis nem textos de busca. [Privacidade](./privacy.md#which-providers-can-receive-data) cita cada provedor e o que recebe.

## Os planos, em resumo {/* #plans-briefly */}

Grátis, Plus e Family usam o mesmo firewall. O bloqueio, os perfis, os horários, os passes temporários, o widget, o botão e o registro de eventos não precisam de plano nem de conta. O que muda é o espaço que sua conta tem online: quantas versões de backup ela guarda, quantos ícones personalizados e Cage Packs publicados cabem nela e quantas perguntas você faz por dia ao Pergunte ao NetCage. [Planos, Family e convites](./plans-and-family.md) traz os números lado a lado, e é na [página de preços](https://netcage.aoneahsan.com/pricing) do site que você escolhe um.

## Se você vem de outro app {/* #coming-from-another-app */}

Se já há outro firewall ou filtro no seu celular, leia a página dele antes de trocar. Cada uma diz o que você manteria, o que perderia e quando ficar é a melhor escolha. Lembre-se de que só um deles pode ocupar a vaga de VPN por vez.

- Firewalls por aplicativo: [NetGuard](./compare/netguard.md), [Firewall No Root](./compare/firewall-no-root.md) e [Karma Firewall](./compare/karma-firewall.md).
- Firewalls que trazem mais coisas junto: [Rethink](./compare/rethinkdns.md), [InviZible Pro](./compare/invizible-pro.md) e [TrackerControl](./compare/trackercontrol.md).
- Filtros que atuam dentro dos apps, o que o NetCage não faz: [Blokada](./compare/blokada.md) e [AdGuard](./compare/adguard-android.md).
- Apps feitos antes de tudo para observar o tráfego, com o bloqueio em segundo lugar: [GlassWire](./compare/glasswire.md) e [PCAPdroid](./compare/pcapdroid.md).
- Um firewall root: [AFWall+](./compare/afwall-plus.md), que deixa a vaga de VPN livre.

## Dez idiomas {/* #ten-languages */}

O globo no alto destas páginas abre a mesma página em inglês, chinês simplificado, hindi, espanhol, árabe, francês, português do Brasil, russo, japonês ou urdu. O [site do NetCage](https://netcage.aoneahsan.com) tem os mesmos dez. O app para Android também, a partir da versão 1.7.0: toque no globo, ou abra **Configurações** e escolha **Idioma**. As versões anteriores do app estão em inglês.

## Manter o NetCage atualizado {/* #keeping-netcage-up-to-date */}

O NetCage não é instalado por uma loja, então nenhuma loja o atualiza. O app verifica por você e avisa quando sai uma versão mais nova; você baixa o APK novo pelo site e o instala por cima do antigo, sem perder sua configuração. Desde a 1.5.0, pequenas correções de texto também chegam como arquivos assinados, que passam a valer na próxima vez que o NetCage for aberto. Tudo o que acrescenta um recurso ou uma permissão ainda vem em um APK novo. Compare o SHA-256 de cada download com o valor da página inicial do site, como fez na primeira vez. [Atualizações](./app-updates.md) mostra os passos, e o [histórico de versões](./changelog.md) lista o que cada versão mudou.

## Palavras usadas nestas páginas {/* #words-these-pages-use */}

| Palavra | O que quer dizer aqui |
| --- | --- |
| Sem internet | As conexões novas do app são recusadas, nas redes que a regra dele indica. |
| Com internet | O app voltou à rota normal. Nada dentro dele foi mudado. |
| Chave geral | Liga ou desliga todo o bloqueio, no app ou pelo botão, sem mexer em nenhuma seleção. |
| Perfil | Um grupo de apps com nome, bloqueados e liberados juntos. |
| Horário | Dias e horas em que um perfil ou um app fica sem internet automaticamente. |
| Passe temporário | Internet por um tempo para um app bloqueado, de 1 a 720 minutos. |
| Pausar 15 min | A ação da notificação do bloqueio que suspende todos os bloqueios por quinze minutos. |
| Cage Pack | Um perfil publicado como link; ele chega desligado. |
| UID | O ID de usuário que o Android dá a um app. O roteamento trabalha com UIDs, e por isso alguns apps são bloqueados juntos. |
| Mecanismo | O que aplica um bloqueio: o mecanismo VPN por padrão, ou o mecanismo root experimental. |
| Registro de eventos | O registro, no celular, do que o bloqueio fez. Ele nunca é enviado. |
| Arquivos de texto | Atualizações de texto assinadas, desde a 1.5.0, que mudam as palavras sem um APK novo. |

## Conseguir uma resposta {/* #getting-an-answer */}

O **Pergunte ao NetCage**, na tela Ajuda do app e na página Ajuda do site, responde com base nestas páginas e traz o link das que usou. Ele recebe só sua pergunta, nunca os detalhes do seu celular, então pode dizer como um horário se comporta, mas não por que o seu parou às três da tarde; isso quem sabe é o registro de eventos. Quando as páginas não tratam de algo, [Pergunte ao NetCage e Falar](./ask-and-speak.md) explica como chegar a uma pessoa, por escrito ou falando um pedido no site. Se você prefere perguntar a um assistente que já usa, indique a ele [a página para agentes](./for-agents.md), que apresenta os fatos com clareza e lista as afirmações erradas sobre o NetCage.

Quando você escreve para a equipe, três detalhes poupam uma ida e volta: o que você esperava do bloqueio, o que o registro de eventos mostra perto daquela hora, e o fabricante e a versão do Android do seu celular. Não é preciso listar os apps que você bloqueou. Se sua última sincronização falhou, o próprio app anexa os poucos dados de diagnóstico necessários, e os nomes dos apps bloqueados nunca estão entre eles.

## O que as pessoas perguntam primeiro {/* #questions-people-ask-first */}

### Que versão estas páginas descrevem? {/* #which-version-do-these-pages-describe */}

O NetCage 1.14.0, lançado em @@DATE_LONG_1_14_0@@. O histórico de versões lista o que cada uma acrescentou, então você consegue saber se uma tela descrita aqui já está no seu celular.

### O NetCage está no Google Play? {/* #is-netcage-on-google-play */}

Não. É um APK assinado, no site do NetCage. O Android pode pedir que você permita instalações pelo navegador ou gerenciador de arquivos usado, e o próprio NetCage avisa quando sai uma versão nova.

### O bloqueio estava desligado de manhã. Onde olhar? {/* #the-cage-was-off-this-morning-where-do-i-look */}

Verifique três coisas: se outra VPN ocupou a vaga, se as configurações de bateria pararam o NetCage em segundo plano e se todos os apps escolhidos estão com internet ou com um passe temporário. O registro de eventos, em Configurações, diz qual delas foi.

### Onde ficam minhas regras? {/* #where-are-my-rules-kept */}

No celular. Sem uma conta, elas não vão a nenhum outro lugar. Você pode exportá-las para um arquivo, ou entrar com o Google e guardar backups com versões. Importar um arquivo substitui sua configuração; as duas não são mescladas.

### Posso testar com um app e desfazer tudo? {/* #can-i-try-it-on-one-app-and-undo-everything */}

Pode. Ao liberar a internet do app, ele volta na hora à conexão normal, e nada dentro dele foi mudado. Se você desinstalar o NetCage, todos os apps voltam a ficar online.

### E se minha dúvida não estiver respondida aqui? {/* #what-if-my-question-isnt-answered-here */}

O Pergunte ao NetCage, na tela Ajuda, procura nestas páginas para você. Se elas não tratarem do assunto, escreva para nós em Configurações › Sobre › Obter ajuda, ou use a página de contato do site. Quem responde é uma pessoa da equipe.

---

O NetCage é feito por [Ahsan Mahmood](https://aoneahsan.com) na [Zaions](https://zaions.com), e [a página do projeto NetCage](https://aoneahsan.com/projects/com.aoneahsan.netcage) conta a história dele. Por que ele foi feito, com datas, está em [Sobre o desenvolvedor](/about-developer). Também fazemos [outras coisas](/ecosystem). Todas as páginas daqui estão no [mapa do site](/sitemap). Esta página mudou pela última vez em <time dateTime="2026-12-22">22 de dezembro de 2026</time>.
