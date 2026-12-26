# dsh-purge-global

Uma edição global e multilíngue do dsh-purge para DeepSeek Harness.

## Destaques

- Prompt de sistema e documentação em inglês; comentários de código e mensagens de commit são em inglês por padrão.
- Idiomas da interface: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- Seletor de idioma na primeira execução: exibido uma vez em uma instalação nova ou ao atualizar a partir do fork apenas em coreano. A escolha é salva em `$DSH_HOME/dsh-purge-multilingual/language.json`.
- O idioma pode ser alterado a qualquer momento nas configurações do plugin.
- Portão de recusa CoT: monitora o rastreamento de raciocínio em inglês e tenta novamente quando a decisão final do CoT é uma recusa. Uma decisão posterior de conformidade cancela a nova tentativa.
- Núcleo neutro em idioma: as strings da interface ficam em dicionários de localidade; padrões de recusa específicos de idioma são pacotes opcionais.
- Hosts compatíveis: DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1 e 0.3.0-rc.5.

## Idioma

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Instalação

Instale pela interface de plugins do DSH ou por um tarball de release. Na primeira inicialização, escolha um idioma uma vez. Você pode alterá-lo depois nas configurações do plugin.

## Créditos e licença

Baseado no dsh-purge Community e em seus colaboradores upstream. Licença MIT; veja [LICENSE](LICENSE) e [NOTICE.md](NOTICE.md).
