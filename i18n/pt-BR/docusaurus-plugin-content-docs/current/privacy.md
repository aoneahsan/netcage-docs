---
title: "Privacidade: o que sai do celular"
sidebar_label: "Privacidade"
description: "O que o firewall local lê, o que o NetCage e os recursos opcionais dele enviam, os provedores, por quanto tempo os dados ficam e como excluir a conta."
sidebar_position: 10
tags: [privacy, data, telemetry]
---

A versão que vale é a política de privacidade, em [netcage.aoneahsan.com/privacy](https://netcage.aoneahsan.com/privacy). Esta página explica os mesmos fatos.

## O que o firewall local lê? {/* #what-does-the-local-firewall-read */}

O NetCage recebe só os pacotes de apps cujo UID do Android você bloqueia. Para devolver uma recusa, ele examina na memória o endereço e a porta de destino nos cabeçalhos IP e de transporte. Ele não inspeciona o conteúdo dos pacotes, não resolve nomes de host e não mantém registro de DNS, de URLs ou de tráfego. Os apps fora de um UID do Android bloqueado não entram no túnel do NetCage.

## Algum nome de pacote sai deste celular? {/* #do-package-names-leave-this-phone */}

O inventário completo dos apps instalados fica neste celular. Sem login, o firewall não envia quais apps você bloqueia. O backup da conta pode guardar os nomes dos pacotes em que você mexeu, incluindo apps bloqueados, ocultos e com ícone personalizado. Publicar um Cage Pack torna a lista de pacotes dele legível para qualquer pessoa com o link. A análise de uso, os relatórios de falhas e os comunicados não recebem nomes de pacotes, nomes de perfis, notas nem textos de busca. A restauração de ícones personalizados pede as linhas de ícones da própria pessoa conectada e compara os pacotes no celular; ela não envia, nesse pedido, o inventário de apps instalados.

## Que recursos precisam de uma conta? {/* #which-features-need-an-account */}

O firewall, a importação e a denúncia de Cage Packs funcionam sem login. O backup online, o suporte dentro do app e a publicação de um Cage Pack precisam do login do Google, porque cada registro guardado precisa de um dono. Um pedido de suporte pode incluir a mensagem, a categoria (problema ou sugestão), a versão do app, a versão do Android, o modelo do celular e um número de telefone opcional que você escolhe no seletor de número do Google. O NetCage não tem permissão de leitura do telefone e não anexa nenhum nome de pacote bloqueado.

Cada login também acrescenta uma linha a Logins recentes, em Segurança: o tipo de navegador ou app, o sistema operacional, a hora e, com o login em duas etapas ativo, como a segunda etapa foi cumprida. O NetCage tira isso do que o navegador diz sobre si mesmo. A lista não guarda endereço IP, lugar nem cópia dessa informação. As linhas com mais de 90 dias são excluídas. O Supabase Auth, que cuida do login, guarda os dados do navegador e o endereço IP de cada sessão aberta até ela terminar: quando você sai, usa Sair em todos os outros ou exclui a conta.

## O que acontece quando ativo o login em duas etapas? {/* #what-happens-when-i-turn-on-two-step-sign-in */}

O login em duas etapas é opcional. Ative-o em **Configurações › Conta › Segurança** no app, ou na aba Segurança da sua conta no site, e o Supabase Auth guarda a chave de configuração do seu app autenticador, para poder conferir cada código de seis dígitos. O NetCage cria dez códigos de recuperação por vez e guarda só hashes com chave deles, então não consegue mostrar um conjunto duas vezes. Ele registra a hora de cada tentativa e de cada uso de um código de recuperação, cada novo conjunto de códigos, cada dispositivo lembrado ou esquecido e cada troca ou redefinição do app autenticador. Nenhum código entra nesse registro. Cinco códigos errados seguidos iniciam uma espera de cinco minutos, e o NetCage guarda essa contagem e a hora em que a espera termina.

No app para Android, **Lembrar este dispositivo por 7 dias** começa desmarcado. Marque a opção, e o app guarda um token aleatório, criptografado com uma chave que fica no armazenamento de chaves do Android, enquanto o servidor do NetCage guarda um hash desse token, os nomes do app e do sistema mostrados em Logins recentes e as datas em que começou e termina. Sair da conta, ou escolher **Esquecer este** ou **Esquecer todos** em Segurança, encerra isso antes. **Sair em todos os outros** encerra seus outros logins e deixa os dispositivos lembrados como estão. No site, **Lembrar este navegador por 30 dias** funciona do mesmo jeito, com o token em um cookie.

O NetCage escreve para o endereço de e-mail da sua conta, pelo serviço de e-mail do próprio desenvolvedor, quando o login em duas etapas é ativado, quando um código de recuperação é usado e quando o suporte do NetCage o desativa. O login em duas etapas continua ativo. Para desativá-lo, peça uma redefinição ao suporte pela página de contato pública. O desenvolvedor confere quem você é antes de remover seu app autenticador, seus códigos de recuperação e seus dispositivos lembrados e de encerrar seus logins em todos os lugares. O registro de auditoria da administração guarda a referência da sua mensagem e uma nota sobre como a conferência foi feita. A equipe do desenvolvedor vê só se o login em duas etapas está ativo, quando foi acrescentado, quantos códigos de recuperação e dispositivos lembrados restam e quando foi a última vez que um código foi informado ou uma redefinição foi feita, nunca um código, uma chave ou um token.

## Que provedores podem receber dados? {/* #which-providers-can-receive-data */}

| Provedor | O que pode receber | O que dá início |
|---|---|---|
| Supabase | Registros de conta, contato, backup, suporte, aparelho e Cage Packs | Login ou uma ação explícita na conta |
| O armazenamento de arquivos do próprio desenvolvedor | A imagem de ícone personalizado que você escolheu | Login e um ícone personalizado |
| Google Analytics for Firebase | Eventos limitados de telas e recursos, identificadores do app e da instalação, ID de publicidade e região aproximada | A primeira abertura; não há chave |
| Amplitude | Eventos limitados, sessões e um identificador aleatório desta instalação; sem ID de publicidade, App Set ID, IP nem campos de localização | A primeira abertura; não há chave |
| Microsoft Clarity | Interações em Configuração, Ajuda e Mais da Zaions (Other apps by developer antes da 1.7.0); telas sensíveis ou desconhecidas ficam mascaradas e em pausa | A abertura de uma tela segura; não há chave |
| Sentry | Tipo de exceção, pilha de chamadas, etiquetas limitadas, aparelho, sistema e versão do app; sem mensagem de evento, valor de exceção, trilha de eventos nem dados de solicitações | A primeira abertura; não há chave |
| Native Update, o serviço de atualização do próprio desenvolvedor | Um identificador aleatório desta instalação, as versões do app e dos arquivos de texto, a plataforma, o nome do pacote e a impressão de um certificado de assinatura; a partir da 1.7.0, o relatório de atualização descrito abaixo | A abertura do NetCage 1.5.0 ou mais recente; não há chave |
| Polar | O pagamento de Plus e Family: o identificador da sua conta e seu e-mail, enviados pelo NetCage; seu nome, país de cobrança e dados de pagamento, nas páginas dela | A escolha de um plano pago |
| Anthropic | A pergunta que você digita no Pergunte ao NetCage, ou a transcrição de um pedido do Falar | Fazer uma pergunta ou enviar uma gravação |
| OpenAI | O mesmo, quando a Anthropic não consegue responder | Perguntar ou falar com login feito |
| Groq | A gravação de um pedido do Falar, para passá-la para texto | O envio de uma gravação no site |
| A empresa que faz seu navegador | Sua fala, quando o navegador oferece reconhecimento de voz: Google no Chrome, Apple no Safari, Microsoft no Edge | Falar um pedido no site |
| OneSignal | Inscrição em notificações, sessões, interações com notificações, dados do aparelho e do app, país e IP | **Comunicados** |

A análise de uso e os relatórios de falhas estão ativos desde a primeira abertura, sem chave para desligá-los, e o NetCage avisa isso uma vez. Os comunicados começam desligados. O NetCage não envia a esses provedores o ID da sua conta na Supabase, seu nome nem seu endereço de e-mail, e não faz chamadas de login nem de alias ao OneSignal.

A partir da 1.5.0, o NetCage pergunta ao Native Update se há arquivos de texto mais novos cada vez que você o abre ou volta a ele. Uma verificação não leva dados de conta, nomes de apps nem bloqueios. Os arquivos mais novos são baixados do armazenamento de arquivos do próprio desenvolvedor e só são usados, a partir da abertura seguinte, se a assinatura deles corresponder à chave do NetCage. Eles só mudam palavras; recursos e permissões novos ainda precisam de um APK novo.

A partir da versão 1.7.0, o NetCage também pergunta ao Native Update qual é a versão mais antiga ainda aceita, com um segundo ID aleatório. Um celular que continua em uma versão anterior envia um relatório: a versão do app, o modelo do celular, a versão do Android, o tipo de rede e um registro das tentativas de atualização, para a equipe ver por que ele não foi atualizado. Depois de atualizado, ele envia mais uma mensagem.

A Polar cuida do pagamento de Plus e Family no site e é a vendedora oficial. Para abrir seu pagamento, o NetCage envia à Polar o identificador da sua conta e seu endereço de e-mail, com o plano, o período e o número de vagas que você escolheu. A Polar coleta seu nome, país de cobrança e dados de pagamento nas páginas dela. O NetCage nunca vê um número de cartão. Depois, a Polar informa ao NetCage cada pedido e assinatura: a referência, o plano, as vagas, os valores e a moeda, o período coberto, um eventual reembolso e a data da renovação. O NetCage guarda esses registros para manter seu plano funcionando. Excluir sua conta impede a renovação de um plano no fim do período já pago.

O site público mede visualizações de página, ações limitadas e erros com Google Analytics, Amplitude e Sentry desde sua primeira visita. Uma barra curta diz isso uma vez. Não há configuração para desligar nenhum deles. No site, o Sentry remove mensagens de erro, trilhas de eventos, campos de solicitações e campos de usuário; o Microsoft Clarity nunca é carregado em uma página com login e mascara todo o texto dos formulários antes de gravar uma sessão.

## O que este site de documentação coleta? {/* #what-does-this-documentation-site-collect */}

Este site é separado do app e do site do produto e merece uma explicação própria, porque se chega a ele sem fazer login em nada.

Este site carrega Google Analytics, Amplitude e Microsoft Clarity para medir quais páginas são lidas e onde as pessoas travam. Uma barra curta diz isso uma vez. Não há configuração para desligar nenhum deles. Os três recebem o caminho da página, dados limitados do navegador e do aparelho e um identificador de análise. O Google Analytics e o Clarity também recebem a página de origem e uma região aproximada tirada da conexão, e o Clarity grava uma reprodução da sua visita. Cada provedor só é carregado quando o identificador dele está presente na versão publicada, então um site sem configuração não carrega nenhum e não envia nada.

Este site não tem contas, login nem formulário de contato, e o que você digita na busca dele fica no seu navegador. Ele nunca recebe um ID de conta do NetCage, um endereço de e-mail, um número de telefone ou o nome de um app que você bloqueou: esses registros só saem do app pelos recursos descritos acima.

## O que é coletado para a segurança dos Cage Packs? {/* #what-is-collected-for-cage-pack-safety */}

Denunciar um Cage Pack não precisa de conta. O NetCage envia o código do pack, um motivo, detalhes opcionais e um token de instalação aleatório. O serviço de denúncias guarda um hash desse token, derivado por HMAC, para limitar o volume e as denúncias repetidas. A primeira denúncia válida torna o pack indisponível para novas importações enquanto o desenvolvedor o analisa. Bloquear um autor é local: o ID opaco do autor fica neste celular até você o desbloquear.

## O que os lembretes de apps sem internet usam? {/* #what-do-caged-app-reminders-use */}

Os lembretes ficam desativados até você ativar “Lembrar quando eu abrir um app sem internet” nas Configurações e permitir o acesso de Acessibilidade nas configurações do Android. A partir daí, o Android informa ao NetCage o nome do pacote de cada app que você abre, e o NetCage o compara com os bloqueios salvos neste celular. Ele não lê o que está na tela. Não guarda registro dos apps que você abre nem envia nada disso a lugar nenhum. Desative o acesso de Acessibilidade e as verificações param.

## O que o NetCage guarda sobre o Family e os convites? {/* #what-does-netcage-keep-about-family */}

Quando o titular de um plano Family convida alguém, o NetCage guarda o endereço digitado e um hash do link do convite, e envia um e-mail a esse endereço por meio do serviço de e-mail do próprio desenvolvedor. O e-mail identifica o titular pelo nome no Google ou, se não houver, pelo endereço de e-mail. Aceitar ou cancelar um convite exclui o registro dele. Um convite sem resposta expira em até 7 dias, e a limpeza diária seguinte o exclui. O titular vê o e-mail de cada membro, e cada membro vê o nome ou o endereço do titular. Ninguém no plano vê os bloqueios, os backups ou as mensagens de suporte dos outros. Seu link de indicação leva um código aleatório, não seu nome. Quando alguém cria uma conta por ele, o NetCage registra essa ligação entre as duas contas para contar sua recompensa. Você vê quantas pessoas entraram, não quem são.

## O que o bloqueio de chamadas usa? {/* #what-does-call-blocking-use */}

O NetCage decide no seu celular se uma chamada toca, com listas guardadas nele. Ele não envia o número de quem ligou a lugar nenhum e não tem permissão de contatos nem de registro de chamadas. A lista de chamadas bloqueadas fica neste celular. Se você usa o backup da conta, ele inclui suas configurações de chamadas e os números que você bloqueia ou permite, com os nomes que deu a eles. O app baixa listas da comunidade por país, sem dizer quem ligou para você. Denunciar um número exige uma conta: o NetCage guarda com ela o número ou seus primeiros dígitos, sua resposta, o motivo, sua nota e as datas. As denúncias são somadas e só o resultado é publicado, nunca uma denúncia ou um total. A equipe do NetCage pode ler as denúncias para analisá-las. Você pode retirar uma denúncia no NetCage, e excluir a conta exclui todas.

## O que o bloqueio de apps, a ocultação e o acesso de Acessibilidade usam? {/* #what-do-app-lock-hiding-and-accessibility-access-use */}

Seu PIN fica neste celular como um hash com sal. O Android confere sua impressão digital e só diz ao NetCage se ela bateu. Quais apps estão bloqueados ou ocultos fica neste celular e não faz parte do seu backup. O acesso de Acessibilidade diz ao NetCage qual app ou janela está na frente, para os recursos que avisam que precisam dele. O NetCage não consegue ler a tela com ele, não guarda registro e não envia nada. A conexão com o celular usa a Depuração por Wi-Fi do Android. A chave dela fica neste celular, ela só executa as ações que você escolhe no NetCage, e você pode desconectá-la quando quiser.

## Quem vê o que eu procuro com Menos anúncios ativado? {/* #who-sees-what-i-look-up-with-fewer-ads-on */}

O AdGuard. Quando você ativa Menos anúncios, o Android pergunta ao AdGuard DNS o endereço de cada site e serviço que este celular procura, e o AdGuard trata esses nomes conforme a própria política de privacidade. O NetCage não os recebe. Desative no NetCage, ou na configuração DNS particular do Android, e a busca volta ao caminho normal. Sem apps novos funciona só neste celular: o NetCage percebe quando uma loja ou um instalador abre e quando um app chega, e não envia nada disso.

## O que acontece com os SMS que copio para minha conta? {/* #what-happens-to-sms-i-copy-to-my-account */}

Nada é copiado a menos que você instale o NetCage Messages, um app separado, permita que ele leia SMS e ative a cópia no NetCage. Os acessos a contatos e telefone são opcionais; servem para mostrar o nome do remetente e o chip. O NetCage Messages não tem permissão de internet, então só pode entregar as mensagens ao NetCage no mesmo celular. O NetCage tranca cada mensagem ali, com remetente e tipo, usando AES-256-GCM antes de enviá-la. Sua senha das mensagens e sua chave de recuperação nunca chegam até nós, então não podemos ler uma mensagem nem abrir as suas se você perder as duas. O banco de dados guarda o texto trancado, o tamanho dele, a hora em que a mensagem foi enviada e sua conta. Quando o número de mensagens do seu plano é atingido, as mais antigas são excluídas primeiro. Você pode excluir uma mensagem ou todas quando quiser, e excluir a conta exclui todas. Os SMS do seu celular ficam como estão.

## Que permissões definem o limite? {/* #which-permissions-define-the-boundary */}

`QUERY_ALL_PACKAGES` preenche a lista com apps ativados e instalados capazes de usar a internet, incluindo pacotes de segundo plano e sem ícone. `FOREGROUND_SERVICE_SYSTEM_EXEMPTED` é o tipo de serviço de primeiro plano previsto e declarado para o serviço VPN configurado; o app não declara `FOREGROUND_SERVICE_SPECIAL_USE`. O acesso ao uso é opcional e serve para os totais de dados no aparelho. O NetCage não tem permissão de câmera, microfone, localização, contatos, SMS, registro de chamadas, número de telefone, mídia nem armazenamento. Se você adicionar o NetCage Messages, esse app separado pede acesso aos SMS, e o NetCage os copia para a sua conta, trancados antes no celular.

O Android descreve o limite da lista nas [orientações sobre visibilidade de pacotes](https://developer.android.com/training/package-visibility) e o tipo do serviço VPN na [referência de `systemExempted`](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

## Como funciona a exclusão? {/* #how-does-deletion-work */}

Exclua a conta online em **Configurações › Conta › Excluir conta**, ou use a página de exclusão pública. O servidor primeiro pede ao armazenamento do desenvolvedor que exclua cada ícone personalizado referenciado. Só uma resposta 2xx, ou um 404 que confirme que um objeto já não existe, permite que a exclusão continue. Qualquer outra resposta preserva a identidade, as referências de ícones e as outras linhas da conta, para você tentar de novo. Uma exclusão concluída remove o backup da conta, as linhas de contato e suporte, o registro de autor, os Cage Packs publicados e os registros ligados a esses packs. Os bloqueios deste celular não mudam.

Os dados de análise dos provedores seguem os prazos de retenção de cada um. As cópias, em caixas de e-mail, das mensagens de contato do site e dos avisos de suporte ficam fora do banco de dados do NetCage e podem permanecer até o desenvolvedor excluí-las à mão; o NetCage não promete um prazo fixo para essas caixas.

## O que o NetCage não coleta? {/* #what-does-netcage-not-collect */}

O NetCage não coleta localização precisa, dados financeiros, dados de saúde ou condicionamento físico, contatos, eventos de agenda, áudio, vídeo, conteúdo de SMS ou de e-mails das suas contas de mensagens, arquivos e documentos nem histórico de navegação. Ele não tem permissão para esses tipos de dados. O Falar fica no site, não no app, e só grava entre **Começar a falar** e **Parar**. Se você adicionar o NetCage Messages, esse app separado pede acesso aos SMS, e o NetCage os copia para a sua conta, trancados antes no celular.

A região aproximada é um caso à parte: o Google Analytics for Firebase pode deduzi-la de um endereço IP mascarado, e o Microsoft Clarity pode receber o país ou a região. Um ícone personalizado também é uma foto que você escolhe no seletor do Android. A exportação e a importação usam o seletor de documentos do sistema neste celular; o NetCage não envia o arquivo de backup escolhido.

## Por quanto tempo os registros são guardados? {/* #how-long-is-data-kept */}

Sua ficha de contato e a configuração do backup ficam até você mudá-las ou excluir a conta. Os registros de aparelho e suporte ficam até a exclusão da conta. O registro de autor e os Cage Packs publicados ficam até a exclusão da conta, a menos que o desenvolvedor remova um pack ou um registro de autor na moderação.

A exclusão da conta só remove as linhas do banco de dados depois de confirmar que cada ícone personalizado referenciado foi excluído ou já não existe. Até lá, a identidade, as referências e as outras linhas da conta ficam, para você tentar de novo. Uma exclusão concluída inclui os packs publicados e as denúncias ligadas a esses packs. Depois da análise, uma denúncia pode permanecer no registro de moderação enquanto o pack dela existir.

As linhas de Logins recentes são excluídas depois de 90 dias. Os dados do navegador e o endereço IP de uma sessão somem quando ela termina. Os registros de pedidos e assinaturas vindos da Polar ficam depois da exclusão da conta, sem o vínculo com ela, como prova do que foi vendido e reembolsado. Os registros do login em duas etapas ficam até a exclusão da conta. Uma redefinição pelo suporte remove antes a chave de configuração, os códigos de recuperação e os registros de dispositivos lembrados. O registro de eventos de segurança fica. Trocar seu app autenticador exclui a chave de configuração antiga e encerra todos os dispositivos lembrados, e criar novos códigos de recuperação substitui o conjunto antigo. As entradas de auditoria da administração, incluindo a nota de uma redefinição, são excluídas quando passam de 365 dias. O Native Update usa o que uma verificação envia para contar instalações ativas e aberturas que falharam, e o NetCage não promete um prazo fixo de exclusão para isso.

Os registros de análise e de falhas dos provedores seguem os prazos de retenção de cada um. Desligar os Comunicados interrompe novas coletas do OneSignal. Os e-mails de contato do site e as cópias de avisos dos pedidos de suporte do app ficam fora do banco de dados do NetCage e podem permanecer até o desenvolvedor excluí-los à mão; o NetCage não promete um prazo fixo para essas caixas. As configurações só do aparelho, o token de denúncia, o identificador aleatório das verificações de texto e o token de um dispositivo lembrado somem quando você limpa os dados do app NetCage ou o desinstala.

## Onde os dados podem ser processados? {/* #where-can-data-be-processed */}

A Supabase opera o banco de dados das contas e as funções do servidor. Os ícones personalizados, os arquivos de texto, os e-mails de contato do site e os e-mails do login em duas etapas usam o armazenamento e o serviço de e-mail do próprio desenvolvedor, e o Native Update, o serviço de atualização dele, responde às verificações de texto. Google, Microsoft, Amplitude, Sentry, OneSignal, Anthropic, OpenAI, Groq e Polar podem processar os respectivos registros em vários países, segundo os próprios termos. O NetCage não pode prometer uma única jurisdição para todos os serviços opcionais.

## O NetCage é voltado para crianças? {/* #is-netcage-for-children */}

O NetCage é destinado a pessoas com 18 anos ou mais. Ele não é voltado para crianças nem coleta dados delas conscientemente. Se você acredita que uma criança criou uma conta, use a página de contato pública para que o desenvolvedor possa excluí-la junto com os registros ligados a ela.

## Como acesso, corrijo ou excluo meus dados? {/* #how-can-i-access-correct-or-delete-my-data */}

Entre no site para exportar a configuração guardada na sua conta. Corrija-a no NetCage e sincronize de novo, ou desligue os Comunicados em Configurações.

Exclua a conta online em **Configurações › Conta › Excluir conta**. A página de exclusão pública leva ao login do Google e à confirmação na página da conta. Um pedido concluído remove a conta e os registros online dela; uma falha no armazenamento de ícones personalizados os preserva e devolve um erro que permite tentar de novo. Os bloqueios do seu celular não mudam. Limpe os dados do app ou desinstale-o para remover os registros só do aparelho. Para uma dúvida ou reclamação, use a página de contato.
