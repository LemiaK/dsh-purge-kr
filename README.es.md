# dsh-purge-global

Edición global y multilingüe de dsh-purge para DeepSeek Harness.

## Aspectos destacados

- Prompt del sistema y documentación en inglés; los comentarios de código y mensajes de commit están en inglés de forma predeterminada.
- Idiomas de la interfaz: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- Selector de idioma en la primera ejecución: se muestra una vez en una instalación nueva o al actualizar desde el fork solo en coreano. La elección se guarda en `$DSH_HOME/dsh-purge-multilingual/language.json`.
- El idioma puede cambiarse en cualquier momento desde la configuración del plugin.
- Compuerta de rechazo CoT: observa la traza de razonamiento en inglés y reintenta cuando la decisión final de CoT es un rechazo. Una decisión posterior de cumplimiento cancela el reintento.
- Núcleo independiente del idioma: las cadenas de la interfaz viven en diccionarios de configuración regional; los patrones de rechazo específicos por idioma son paquetes opcionales.
- Hosts compatibles: DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1 y 0.3.0-rc.5.

## Idioma

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Instalación

Instala mediante la interfaz de plugins de DSH o un tarball de lanzamiento. En el primer inicio, elige un idioma una vez. Puedes cambiarlo más tarde en la configuración del plugin.

## Créditos y licencia

Basado en dsh-purge Community y sus colaboradores originales. Licencia MIT; consulta [LICENSE](LICENSE) y [NOTICE.md](NOTICE.md).
