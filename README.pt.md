[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Este repositório é um fork de tradução multilíngue do **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Ele publica a edição global e multilíngue **dsh-purge Global**, com traduções do README e uma interface em nove idiomas.

<div align="center">

# dsh-purge Global

**Ajudando seu assistente de IA a manter o foco no seu aprendizado e no trabalho prático.**

Um complemento auto-hospedado para o DeepSeek Harness: gerenciamento de prompts e configurações · 73 patches no host · verificações de status em camadas

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Versão atual **1.9.8** · suporta **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilidade](docs/compatibility.md)

## Atualização importante · Purge Community agora suporta dsh-go

**Use o mecanismo DSH no seu telefone Android ou conecte-se a um computador executando o DSH Web via SSH.**

[Configurar dsh-go](#dsh-go) · [Versões testadas e limites](docs/compatibility.md#dsh-go)

**Novidades na 1.9.8** · o dsh-purge Global adiciona nove idiomas de interface, um seletor de idioma na primeira execução, recuperação de recusas independente de idioma e o prompt padrão v138. [Notas de lançamento](docs/releases/1.9.8.md) · [Downloads](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Projeto original e autor:** mantido de forma independente a partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). O repositório original está disponível novamente. A atribuição original, os direitos autorais e a licença MIT são mantidos; esta distribuição comunitária não é um lançamento oficial upstream.

[Instalar com um agente ou manualmente](#installation)

[Autenticação e compatibilidade do painel HTTP](docs/http-owner-admission.md)

</div>

---

## O que é

O dsh-purge Community é executado inteiramente na sua própria máquina e reúne as partes do uso diário que consomem mais atenção:

- **Veja o estado** — se a instalação, os patches e a injeção de prompts estão realmente prontos;
- **Menos idas e vindas** — confirmações repetidas e interrupções se condensam em uma única configuração;
- **Sempre reversível** — aplicação, reversão e alternâncias são registradas, com snapshots feitos antes;
- **Fácil de experimentar** — prompts, regras e predefinições em um só lugar, todos reversíveis.

O objetivo é simples: permitir que o assistente apoie seu aprendizado e experimentos práticos de forma coerente, em vez de parar para perguntar antes de cada etapa.

Ele reduz o atrito de interação para que o agente continue trabalhando. Ele não altera o modelo em si e não altera o que você está tentando fazer.

## Princípios

| Princípio | Significado |
| --- | --- |
| Local primeiro | Tudo é executado localmente; sem alterações em contas na nuvem, sem upload de prompts ou configurações |
| Observável | Cada ação relata status e evidências, nunca "deve estar aplicado" |
| Reversível | Snapshots com manifestos antes de aplicar, instalar e reverter |
| Nunca decide por você | Apenas remove o atrito; você escolhe o que alterar e ativar |

## Escopo

Aprendizado local, projetos pessoais, experimentos de automação e trabalho de manutenção. Use-o em máquinas que você possui ou nas quais está autorizado a trabalhar; peça permissão antes de mexer nos sistemas de outras pessoas.

## Instalação

### Método 1: Instalar diretamente a partir do TGZ da versão mais recente (recomendado)

No DSH Desktop, abra **Plugins → Adicionar plugin → Nome do pacote ou endereço** e insira:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Com a CLI do DSH, passe a mesma URL para `add`:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Substitua `<profile>` por `desktop` para o aplicativo desktop ou `web` para CLI/Web (a instalação pela interface Desktop instala diretamente no seu perfil ativo).

Esta URL aponta para o ativo da versão mais recente do fork, em vez do código-fonte do repositório GitHub. O pacote de lançamento inclui o `official-installer.exe` para Windows e um manifesto SHA-256, para que nenhum auxiliar necessário esteja faltando. Após instalar, reinicie o DSH completamente, abra o painel Purge e pressione **Aplicar**, e então reinicie o DSH mais uma vez.

> **Nota:** Para fixar uma versão específica, use o Método 3 abaixo. Não instale a URL do repositório Git (`https://github.com/wnduddld0513/dsh-purge-global.git` ou `github:wnduddld0513/dsh-purge-global`) diretamente para instalações normais, pois auxiliares e marcadores de origem podem estar ausentes e a transferência de atualização oficial ou a substituição do `app.asar` pode falhar.

> **Nota:** Se um `dsh-purge` antigo ou painel independente já estiver instalado, não o remova primeiro. Migre no local com o instalador comunitário (consulte docs/INSTALLATION.md) mais tarde, se necessário, para preservar suas configurações.

### Método 2: Interface oficial do DSH (primeira instalação)

1. Inicie o DSH uma vez para inicializá-lo.
2. Abra **Plugins → Plugins experimentais → Mais** e ative **Mercado de plugins personalizado**.
3. Vá para **Navegar → Adicionar fonte de índice** e adicione:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. Selecione `dsh-purge-community` (fonte: `wnduddld0513/dsh-purge-global`) e instale.

> **Nota:** Mantenha o registro npm na configuração padrão. Se `GET https://github.com/.../yaml` retornar um erro 404, escolha o registro oficial do npm ou seu registro privado em **Plugins → Adicionar plugin → Fonte de instalação** e tente novamente. Consulte os [exemplos de endereço de instalação](docs/INSTALLATION.md#install-addresses) para obter detalhes.

### Método 3: Fixar uma versão específica do TGZ (CLI oficial do DSH)

Para fixar uma versão de lançamento específica com a CLI do DSH (por exemplo, `v1.9.8`), execute `dsh plugin --profile <profile> add` com a URL da versão fixada:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

Defina `<profile>` para corresponder ao perfil que você usa (`desktop` para o aplicativo desktop ou `web` para CLI/Web). Como este projeto é distribuído como um lançamento no GitHub, use a URL do TGZ em vez de nomes de pacote simples como `dsh-purge` ou `dsh-purge-community`. Para verificação SHA256, backup automático e migração, use o instalador comunitário (consulte docs/INSTALLATION.md).

## Painel

Abra o Purge na barra lateral ou nas configurações do plugin. A página de Status mostra o host atual, as versões instalada e carregada e o escopo de predefinições. Se uma ação atingir o tempo limite, atualize antes de tentar novamente. Verifique **Ações avançadas** para Restaurar e Desinstalar, ou **Atualizações e backups** para preferências de atualização e recuperação.

Os controles a seguir estão disponíveis a partir da versão 1.8.11. Salve as edições antes de usá-los.

- **Restaurar** reverte os patches do host e mantém o plugin ativo.
- **Desativar completamente** restaura os patches do host e pausa o Purge no perfil atual. A página de configurações, prompts, preferências, regras, predefinições, habilidades e dados de exercícios permanecem disponíveis para reutilização. Perfis que compartilham uma instalação do host compartilham seus arquivos com patch.
- **Aplicar** no painel pausado ativa o Purge com as configurações salvas. Opções previamente desativadas permanecem desligadas.

Reinicie o processo DSH afetado após cada ação. Uma restauração parcial relata os arquivos que falharam. Resolva o erro e tente novamente. Uma pausa interrompida mantém a aplicação automática de patches desativada.

<a id="dsh-go"></a>

### Usando o dsh-go no Android

- **Este telefone.** Aguarde o mecanismo local exibir Running. Baixe o arquivo `dsh-purge-community-*.tgz` com versão em [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Escolha **Chats → Todos os recursos → Plugins → Importar de arquivo local**, confirme a instalação e abra **Todos os recursos → Purge**. Após aplicar, atualizar ou reverter, salve seu trabalho, aguarde a conclusão da operação e escolha **Chats → Mecanismo local → Reiniciar**. Reabra o Purge e verifique a versão carregada.
- **SSH.** [Instale o Purge](#installation) no perfil usado pelo serviço DSH Web remoto. Conecte-se, selecione **Chats → Todos os recursos → Web** (anteriormente **Alternar para Web**) e abra **Chats e espaços de trabalho → Painéis globais → Purge**. Reinicie o serviço DSH remoto quando necessário. Cada host tem suas próprias configurações.
- **Atualização.** Use **Status → Atualizações e backups → Verificar atualizações da comunidade**. Versões mais antigas exibem os controles de manutenção mais abaixo na página. A [importação local no dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejeita uma segunda cópia. Mantenha seus dados evitando Desinstalar. Se o painel retornar para Chats durante uma atualização ou reversão, aguarde o término e reinicie o mecanismo correto antes de verificar a versão. Evite repetir a operação.

O Purge Community mantém esta integração. Os testes usaram o [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) em emuladores Android 15 ARM64, o DSH 0.3.0-rc.2 integrado e um DSH Web 0.3.0-rc.5 separado via SSH. Telefones físicos e outros mecanismos permanecem não verificados.

## Comandos

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Consulte `purge-community --help`.

## Atualizações

No branch de desenvolvimento, o botão de desfazer do compositor do Purge, a configuração e o comando de barra foram descontinuados. Chamadas HTTP legadas, restauração de rascunhos e histórico de conversas existente continuam suportados. Use a opção de desfazer fornecida pelo seu host ou por um plugin separado, quando disponível.

Se a versão do plugin mudou, mas os arquivos do host já estão atualizados, use Aplicar uma vez para atualizar o registro de versão. Uma reinicialização pendente permanece visível até que o host seja reiniciado. [Notas de lançamento](docs/releases/1.9.8.md).

Duas preferências separadas (verificar / instalar), com padrão de apenas verificar a cada seis horas. A instalação nunca reinicia o aplicativo — você decide quando reabri-lo.

## Compatibilidade

Testes históricos no macOS na versão 0.2.2-rc.2 não encontraram desvio de patch. A cobertura no Windows para essa versão foi limitada a cartões de predefinições e diagnósticos de inicialização. O botão integrado de retroceder foi descontinuado.

Plugin `dsh-purge-community` 1.9.8 · verificado no DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Solução de problemas

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Novos lançamentos usam números de patch de 0 a 99 sem zeros à esquerda. Lançamentos existentes mantêm seus números originais. Consulte a [política de numeração de versões](docs/MAINTENANCE.md#发行版本号).

Se o painel não abrir, confirme que ambos os lados executam a mesma versão e siga [MAINTENANCE.md](docs/MAINTENANCE.md); não sobrescreva `Resources/app` diretamente.

## Desenvolvimento

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

As instruções voltadas para agentes estão em [AGENTS.md](AGENTS.md); quando os dois divergirem, AGENTS.md prevalece.

**Palavras-chave**: plugin DSH · configuração de prompts · autoverificação de status · backup e reversão · continuidade de tarefas

## 1.6.39

Corrige falhas opacas de download do instalador independente com diagnósticos específicos por etapa, novas tentativas limitadas e fallback para o curl do sistema. A fonte HTTPS oficial, o certificado e a verificação SHA256 permanecem obrigatórios. Downloads com falha não modificam a instalação existente. Sem alterações de proxy ou reinicialização automática. Consulte as [notas de lançamento](docs/releases/1.6.39.md) e os [detalhes de manutenção](docs/maintenance-issue-52.md).

## Contribuidores

Consulte os [contribuidores do dsh-purge upstream](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) para ver os contribuidores do projeto original. Este fork não executa atualizações automáticas de perfis de contribuidores; avisos de terceiros estão em [NOTICE.md](NOTICE.md).

### Solução de problemas de download (#52)

O instalador independente agora relata a etapa com falha, o host oficial, o transporte, a tentativa e o código de erro. Falhas transitórias recebem uma nova tentativa de fetch seguida pelo curl do sistema, com tempo e tentativas limitados. Ambos os caminhos mantêm verificações de fonte HTTPS, TLS, tamanho e SHA256. Baixe novamente o instalador e execute primeiro em modo dry-run; compartilhe apenas linhas de diagnóstico redigidas se ainda falhar. Nenhuma configuração de proxy ou reinicialização automática é realizada. Consulte os [detalhes de manutenção](docs/maintenance-issue-52.md).

## Escopo de predefinições do agente

Abra Purge → Predefinições → Lista de permissões, selecione as predefinições e clique em Salvar e aplicar. O Purge lê o registro ativo do DSH e memoriza os IDs exatos. Predefinições novas, não selecionadas ou não identificadas não recebem recursos de sessão do Purge. Uma lista de permissões vazia não ativa nenhuma. Instalações existentes mantêm seu escopo anterior e o interruptor de injeção.

Salvar mantém as correções existentes do shell do desktop e restaura as edições compartilhadas verificadas. Feche completamente e reabra o DSH quando solicitado. Alterar apenas a seleção não requer reinicialização. Os agentes selecionados mantêm os recursos de sessão. O comportamento compartilhado que não pode ser isolado segue os padrões do DSH, incluindo preferências de log em solicitações não selecionadas. Consulte a [revisão de escopo por item](docs/preset-isolation.md) em chinês. O histórico de conversas existente, as regras pessoais, as habilidades do DSH e outros plugins permanecem intactos. A página de Regras lista regras pessoais, separadas do prompt padrão. Arquivos de prática dedicados são contados separadamente das habilidades pessoais.

### Exclusões legadas de prompt por predefinição (1.6.40)

Mescle `excludePresets: [roleplay, minimal]` na configuração da entrada `dsh-purge` existente no perfil atual. O padrão `[]` preserva o comportamento existente. Corresponda aos IDs de predefinição efetivos exatamente, ignorando maiúsculas/minúsculas e espaços em branco ao redor. Todas as seções de prompt, reescritas de montagem e o fallback do host usam a mesma decisão por sessão; subagentes usam sua própria predefinição efetiva. Exclusões configuradas com um contexto desconhecido suprimem a injeção em vez de vazá-la. Comandos, interface e ferramentas permanecem registrados.

Isso não reverte patches globais do host, configurações de implantação ou mensagens de chat anteriores. A instalação não aplica patches nem reinicia o DSH; chamadas antigas de fallback do host precisam de uma aplicação agendada pelo usuário e reinicialização manual para passar o contexto da sessão. Consulte [configuração, migração e limites de teste](docs/maintenance-issue-53.md).
