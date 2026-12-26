[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Este repositório é um fork de tradução multilíngue do **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Ele publica a edição global e multilíngue **dsh-purge Global**, com traduções do README e uma interface em nove idiomas.

<div align="center">

# dsh-purge Global

**Ajudando seu assistente de IA a manter o foco no seu aprendizado e no trabalho prático.**

Um complemento auto-hospedado para DeepSeek Harness: gerenciamento de prompts e configurações · 73 patches de host · verificações de status em camadas

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Versão atual **1.9.8** · compatível com **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilidade](docs/compatibility.md)

## Grande atualização · O Purge Community agora oferece suporte ao dsh-go

**Use o motor DSH no seu telefone Android ou conecte-se a um computador executando o DSH Web via SSH.**

[Configurar o dsh-go](#dsh-go) · [Versões testadas e limites](docs/compatibility.md#dsh-go)

**Novidades na 1.9.8** · O dsh-purge Global adiciona nove idiomas de interface, um seletor de idioma na primeira execução, recuperação de recusa independente de idioma e o prompt padrão v138. [Notas de lançamento](docs/releases/1.9.8.md) · [Downloads](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Projeto e autor originais:** mantido de forma independente a partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). O repositório original está disponível novamente. A atribuição original, os direitos autorais e a licença MIT são mantidos; esta distribuição da comunidade não é um lançamento oficial upstream.

[Instalar com um agente ou manualmente](#install)

[Autenticação do painel HTTP e compatibilidade](docs/http-owner-admission.md)

</div>

---

## O que é

O dsh-purge Community roda inteiramente na sua própria máquina e reúne as partes do uso diário que mais consomem atenção:

- **Veja o estado** — se a instalação, os patches e a injeção de prompt estão realmente prontos;
- **Menos idas e vindas** — confirmações e interrupções repetidas são consolidadas em uma única configuração;
- **Sempre reversível** — aplicar, reverter e alternâncias são registrados e recebem snapshot primeiro;
- **Fácil de experimentar** — prompts, regras e predefinições em um só lugar, todos reversíveis.

O objetivo é simples: permitir que o assistente apoie seu aprendizado e experimentos práticos de forma coerente, em vez de parar para perguntar antes de cada etapa.

Ele reduz o atrito de interação para que o agente possa continuar trabalhando. Ele não altera o modelo em si e não altera o que você está tentando fazer.

## Princípios

| Princípio | Significado |
| --- | --- |
| Local primeiro | Tudo roda localmente; sem alterações em contas na nuvem, sem upload de prompts ou configurações |
| Observável | Cada ação relata status e evidências, nunca "deve estar aplicado" |
| Reversível | Snapshots com manifestos antes de aplicar, instalar e reverter |
| Nunca decide por você | Ele apenas remove o atrito; você escolhe o que alterar e ativar |

## Escopo

Aprendizado local, projetos pessoais, experimentos de automação e trabalho de manutenção. Use-o em máquinas que você possui ou está autorizado a operar; peça permissão antes de mexer nos sistemas de outra pessoa.

## Instalar

**Peça ao seu agente** copiando esta solicitação:

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-global into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

**Instalar manualmente no DSH Desktop**

1. Abra Plugins → Discover → Add index source. Se Discover estiver ausente, ative Custom plugin market em Plugins → Experimental plugins → More.
2. Cole `https://wnduddld0513.github.io/dsh-purge-global/index.json`, salve e selecione **dsh-purge Global**.
3. Verifique se o repositório é `wnduddld0513/dsh-purge-global`, clique em Install e confira a versão na lista de plugins instalados.

Os mantenedores de catálogos podem sincronizar destinos de instalação versionados a partir do [índice do dsh-purge Global](https://wnduddld0513.github.io/dsh-purge-global/index.json). Corresponda o nome do pacote e o repositório, e mantenha a versão e o commit da mesma entrada.

Deixe o registro npm com seu valor funcional. Se o pnpm solicitar `github.com/…/yaml` e receber um 404, abra Add plugin, cole o link TGZ versionado da [versão estável mais recente](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) no campo de pacote, selecione o registro oficial do npm (ou seu registro privado funcional) e tente novamente.

- Instalações antigas existentes do Purge ou de painel independente: use o instalador da comunidade abaixo para uma migração no local que preserva as configurações.
- Usuários de CLI/Web que já têm `dsh` no PATH e usam o perfil `web` podem usar o comando oficial abaixo. Usuários de Desktop não devem baixar outro host npx para instalar em seu perfil de desktop existente.

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

Use o perfil real da instância e o `DSH_HOME`. Este projeto é distribuído via GitHub; não substitua por nomes simples de pacotes npm. O comando oficial não executa nossa verificação extra de SHA256 de release, snapshot de migração ou wrapper de reversão.

Os [comandos de instalação copiáveis para macOS, Windows e Linux](docs/INSTALLATION.md) começam com o download do script; nenhum checkout do código-fonte é necessário. O macOS usa `/Applications/DeepSeek Harness.app` por padrão; o Windows exige um exe identificado de forma exclusiva (caso contrário, passe `-DshExe`). Abra o DSH uma vez primeiro para inicializar seu perfil. Caminhos, home/perfil personalizados e comandos de recuperação são explicados no [guia de instalação](docs/INSTALLATION.md).

O dry-run verifica pré-requisitos, download e SHA256, **não** a instalação de dependências ou a inicialização do aplicativo. Os scripts/bootstrap vêm da branch master deste repositório; o checksum do arquivo não é uma assinatura independente para esses scripts. Uma instalação real tira um snapshot e invoca a CLI oficial selecionada. Para desktops descompactados, ela pode reparar `app/runtime`; em hosts Linux somente leitura, pode preparar uma cópia do host de propriedade do usuário e alternar um inicializador do usuário após o sucesso. Ela nunca aplica patches de host nem reinicia o DSH automaticamente, e não altera o proxy ou o registro global do npm.

Registre o código de saída, a versão instalada e o ID do backup. O aplicativo em execução pode manter a versão antiga até que o usuário o reabra manualmente. `purge-community` é um comando local do perfil, não necessariamente presente no PATH global; consulte [recuperação via CLI](docs/INSTALLATION.md#cli-rollback). Referências oficiais: [instalação de pacotes](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) e [mercados de plugins](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

## Painel

Abra o Purge na barra lateral ou nas configurações do plugin. A página Status mostra o host atual, as versões instalada e carregada e o escopo de predefinições. Se uma ação atingir o tempo limite, atualize antes de tentar novamente. Verifique **Ações avançadas** para Restaurar e Desinstalar, ou **Atualizações e backups** para preferências de atualização e recuperação.

Os controles a seguir estão disponíveis a partir da 1.8.11. Salve as edições antes de usá-los.

- **Restaurar** reverte os patches de host e deixa o plugin ativo.
- **Desativar completamente** restaura os patches de host e pausa o Purge no perfil atual. A página de configurações, prompts, preferências, regras, predefinições, habilidades e dados de exercícios permanecem disponíveis para reutilização. Perfis que compartilham uma instalação de host compartilham seus arquivos corrigidos.
- **Aplicar** no painel pausado ativa o Purge com as configurações salvas. Opções desativadas anteriormente permanecem desativadas.

Reinicie o processo DSH afetado após cada ação. Uma restauração parcial relata os arquivos que falharam. Resolva o erro e tente novamente. Uma pausa interrompida mantém a aplicação automática de patches desativada.

<a id="dsh-go"></a>

### Usando o dsh-go no Android

- **Este telefone.** Aguarde até que o motor local mostre Running. Baixe o arquivo versionado `dsh-purge-community-*.tgz` em [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Escolha **Chats → All features → Plugins → Import from local file**, confirme a instalação e abra **All features → Purge**. Após aplicar, atualizar ou reverter, salve seu trabalho, aguarde a conclusão da operação e escolha **Chats → Local engine → Restart**. Reabra o Purge e verifique a versão carregada.
- **SSH.** [Instale o Purge](#install) no perfil usado pelo serviço remoto DSH Web. Conecte-se, selecione **Chats → All features → Web** (anteriormente **Switch to Web**) e abra **Chats and workspaces → Global panels → Purge**. Reinicie o serviço DSH remoto quando necessário. Cada host tem suas próprias configurações.
- **Atualizando.** Use **Status → Updates and backups → Check for community updates**. Versões mais antigas exibem os controles de manutenção mais abaixo na página. A [importação local no dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejeita uma segunda cópia. Mantenha seus dados evitando Desinstalar. Se o painel retornar para Chats durante uma atualização ou reversão, aguarde o término e reinicie o motor correto antes de verificar a versão. Evite repetir a operação.

O Purge Community mantém esta integração. Os testes usaram o [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) em emuladores Android 15 ARM64, o DSH 0.3.0-rc.2 incluído e um DSH Web 0.3.0-rc.5 separado via SSH. Telefones físicos e outros motores permanecem não verificados.

## Comandos

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Veja `purge-community --help`.

## Atualizações

Na branch de desenvolvimento, o botão de desfazer no compositor do Purge, a configuração e o comando de barra estão descontinuados. Chamadas HTTP legadas, restauração de rascunhos e histórico de conversas existente permanecem suportados. Use a opção de desfazer fornecida pelo seu host ou por um plugin separado quando disponível.

Se a versão do plugin mudou, mas os arquivos do host já estão atualizados, use Aplicar uma vez para atualizar o registro de versão. Uma reinicialização pendente permanece visível até que o host seja reiniciado. [Notas de lançamento](docs/releases/1.9.8.md).

Duas preferências separadas (verificar / instalar), padrão de apenas verificar a cada seis horas. A instalação nunca reinicia o aplicativo — você decide quando reabri-lo.

## Compatibilidade

Testes históricos no macOS na versão 0.2.2-rc.2 não encontraram desvio de patch. A cobertura no Windows para essa versão limitou-se a cartões de predefinição e diagnósticos de inicialização. O botão integrado de retroceder foi descontinuado.

Plugin `dsh-purge-community` 1.9.8 · verificado no DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Solução de problemas

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Novas versões usam números de patch de 0 a 99 sem zeros à esquerda. Versões existentes mantêm seus números originais. Consulte a [política de numeração de versões](docs/MAINTENANCE.md#发行版本号).

Se o painel não abrir, confirme se ambos os lados estão executando a mesma versão e siga [MAINTENANCE.md](docs/MAINTENANCE.md); não sobrescreva `Resources/app` diretamente.

## Desenvolvimento

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Instruções voltadas para agentes estão em [AGENTS.md](AGENTS.md); quando houver divergência entre os dois, AGENTS.md prevalece.

**Palavras-chave**: plugin DSH · configuração de prompt · autoverificação de status · backup e reversão · continuidade de tarefas

## 1.6.39

Corrige falhas opacas de download do instalador independente com diagnósticos específicos por etapa, novas tentativas limitadas e fallback para curl do sistema. A fonte HTTPS oficial, a verificação de certificado e de SHA256 permanecem obrigatórias. Downloads com falha não modificam a instalação existente. Sem alterações de proxy ou reinicialização automática. Consulte as [notas de lançamento](docs/releases/1.6.39.md) e os [detalhes de manutenção](docs/maintenance-issue-52.md).

## Contribuidores

Consulte os [contribuidores upstream do dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) para ver os contribuidores do projeto original. Este fork não executa atualizações automáticas de perfis de contribuidores; avisos de terceiros estão em [NOTICE.md](NOTICE.md).

### Solução de problemas de download (#52)

O instalador independente agora relata a etapa com falha, o host oficial, o transporte, a tentativa e o código de erro. Falhas transitórias recebem uma nova tentativa de fetch seguida pelo curl do sistema, com tempo e tentativas limitados. Ambos os caminhos mantêm verificações de fonte HTTPS, TLS, tamanho e SHA256. Baixe novamente o instalador e execute primeiro o dry-run; compartilhe apenas linhas de diagnóstico redigidas se ainda falhar. Nenhuma configuração de proxy ou reinicialização automática é realizada. Consulte os [detalhes de manutenção](docs/maintenance-issue-52.md).

## Escopo de predefinição do agente

Abra Purge → Predefinições → Lista de permissões, selecione as predefinições e clique em Salvar e aplicar. O Purge lê o registro DSH ativo e memoriza os IDs exatos. Predefinições novas, não selecionadas ou não identificadas não recebem recursos de sessão do Purge. Uma lista de permissões vazia não ativa nenhuma. Instalações existentes mantêm seu escopo anterior e o interruptor de injeção.

Salvar mantém as correções existentes do shell de desktop e restaura edições compartilhadas verificadas. Feche completamente e reabra o DSH quando solicitado. Alterar apenas a seleção não requer reinicialização. Agentes selecionados mantêm recursos de sessão. O comportamento compartilhado que não pode ser isolado segue os padrões do DSH, incluindo preferências de log em solicitações não selecionadas. Consulte a [revisão de escopo por item](docs/preset-isolation.md) em chinês. O histórico de conversas existente, regras pessoais, habilidades do DSH e outros plugins permanecem intactos. A página Regras lista as regras pessoais, separadas do prompt padrão. Arquivos de prática dedicados são contabilizados separadamente das habilidades pessoais.

### Exclusões legadas de prompt por predefinição (1.6.40)

Mescle `excludePresets: [roleplay, minimal]` na configuração da entrada `dsh-purge` existente no perfil atual. O padrão `[]` preserva o comportamento existente. Corresponda os IDs efetivos de predefinição exatamente, ignorando maiúsculas/minúsculas e espaços em branco ao redor. Todas as seções de prompt, reescritas de montagem e o fallback de host usam a mesma decisão por sessão; subagentes usam sua própria predefinição efetiva. Exclusões configuradas com um contexto desconhecido suprimem a injeção em vez de vazá-la. Comandos, interface e ferramentas permanecem registrados.

Isso não reverte patches globais de host, configuração de implantação ou mensagens de chat anteriores. A instalação não aplica patches nem reinicia o DSH; chamadas antigas de fallback de host precisam de uma aplicação agendada pelo usuário e reinicialização manual para passar o contexto da sessão. Consulte [configuração, migração e limites de teste](docs/maintenance-issue-53.md).
