[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Este repositorio es una bifurcación de traducción multilingüe de **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Publica la edición global y multilingüe **dsh-purge Global**, con traducciones del README y una interfaz de usuario en nueve idiomas.

<div align="center">

# dsh-purge Global

**Ayudando a que tu asistente de IA se mantenga enfocado en tu aprendizaje y trabajo práctico.**

Un complemento autoalojado para DeepSeek Harness: gestión de prompts y configuración · 73 parches del host · comprobaciones de estado en capas

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Versión actual **1.9.8** · compatible con **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilidad](docs/compatibility.md)

## Actualización importante · Purge Community ahora es compatible con dsh-go

**Usa el motor DSH en tu teléfono Android o conéctate a una computadora que ejecute DSH Web mediante SSH.**

[Configurar dsh-go](#dsh-go) · [Versiones probadas y límites](docs/compatibility.md#dsh-go)

**Novedades en 1.9.8** · dsh-purge Global añade nueve idiomas de interfaz, un selector de idioma en el primer inicio, recuperación ante rechazos independiente del idioma y el prompt predeterminado v138. [Notas de la versión](docs/releases/1.9.8.md) · [Descargas](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Proyecto y autor originales:** mantenido de forma independiente a partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). El repositorio original vuelve a estar disponible. Se conservan la atribución original, los derechos de autor y la licencia MIT; esta distribución comunitaria no es una versión oficial original.

[Instalar con un agente o manualmente](#installation)

[Autenticación y compatibilidad del panel HTTP](docs/http-owner-admission.md)

</div>

---

## Qué es

dsh-purge Community se ejecuta íntegramente en tu propia máquina y reúne las partes del uso diario que más atención consumen:

- **Ver el estado** — si la instalación, los parches y la inyección de prompts están realmente listos;
- **Menos idas y vueltas** — las confirmaciones repetidas y las interrupciones se reducen a una sola configuración;
- **Siempre reversible** — aplicar, revertir y cambiar opciones queda registrado, con una instantánea previa;
- **Fácil de experimentar** — prompts, reglas y preajustes en un solo lugar, todos reversibles.

El objetivo es simple: dejar que el asistente apoye tu aprendizaje y tus experimentos prácticos de forma coherente, en lugar de detenerse a preguntar antes de cada paso.

Reduce la fricción de interacción para que el agente pueda seguir trabajando. No cambia el modelo en sí y no cambia lo que intentas hacer.

## Principios

| Principio | Significado |
| --- | --- |
| Local primero | Todo se ejecuta localmente; sin cambios en cuentas en la nube ni subida de prompts o configuración |
| Observable | Cada acción informa estado y evidencia, nunca "debería estar aplicado" |
| Reversible | Instantáneas con manifiestos antes de aplicar, instalar y revertir |
| Nunca decide por ti | Solo elimina fricción; tú eliges qué cambiar y qué habilitar |

## Alcance

Aprendizaje local, proyectos personales, experimentos de automatización y tareas de mantenimiento. Úsalo en máquinas de tu propiedad o en las que tengas autorización para trabajar; obtén permiso antes de tocar los sistemas de otras personas.

## Instalación

### Método 1: Instalar directamente desde el TGZ de la última versión (recomendado)

En DSH Desktop, abre **Plugins → Add plugin → Package name or address** e introduce:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Con la CLI de DSH, pasa la misma URL a `add`:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Reemplaza `<profile>` por `desktop` para la aplicación de escritorio o por `web` para CLI/Web (instalar desde la interfaz de Desktop instala directamente en tu perfil activo).

Esta URL apunta al archivo de la última versión de la bifurcación en lugar del código fuente del repositorio de GitHub. El paquete de la versión incluye `official-installer.exe` para Windows y un manifiesto SHA-256, por lo que no faltan los auxiliares necesarios. Después de instalar, reinicia DSH por completo, abre el panel Purge y pulsa **Apply**, luego vuelve a reiniciar DSH una vez más.

> **Nota:** Para fijar una versión específica, usa el Método 3 que aparece abajo. No instales la URL del repositorio Git (`https://github.com/wnduddld0513/dsh-purge-global.git` o `github:wnduddld0513/dsh-purge-global`) directamente para instalaciones normales, porque pueden faltar auxiliares y marcadores de origen, y el traspaso de la actualización oficial o el reemplazo de `app.asar` pueden fallar.

> **Nota:** Si ya hay instalado un `dsh-purge` antiguo o un panel independiente, no lo elimines primero. Migra en el sitio con el instalador comunitario (consulta docs/INSTALLATION.md) más adelante si es necesario para conservar tu configuración.

### Método 2: Interfaz oficial de DSH (primera instalación)

1. Inicia DSH una vez para inicializarlo.
2. Abre **Plugins → Experimental plugins → More** y habilita **Custom plugin market**.
3. Ve a **Browse → Add index source** y añade:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. Selecciona `dsh-purge-community` (fuente: `wnduddld0513/dsh-purge-global`) e instala.

> **Nota:** Mantén el registro de npm en su configuración predeterminada. Si `GET https://github.com/.../yaml` devuelve un error 404, elige el registro oficial de npm o tu registro privado en **Plugins → Add plugin → Install source** y vuelve a intentarlo. Consulta [ejemplos de direcciones de instalación](docs/INSTALLATION.md#install-addresses) para más detalles.

### Método 3: Fijar el TGZ de una versión específica (CLI oficial de DSH)

Para fijar una versión específica de lanzamiento con la CLI de DSH (por ejemplo, `v1.9.8`), ejecuta `dsh plugin --profile <profile> add` con la URL de la versión fijada:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

Configura `<profile>` para que coincida con el perfil que usas (`desktop` para la aplicación de escritorio o `web` para CLI/Web). Como este proyecto se distribuye como una versión de GitHub, usa la URL del TGZ en lugar de nombres de paquete simples como `dsh-purge` o `dsh-purge-community`. Para verificación SHA256, respaldo automático y migración, usa el instalador comunitario (consulta docs/INSTALLATION.md).

## Panel

Abre Purge en la barra lateral o en la configuración del complemento. La página de estado muestra el host actual, las versiones instalada y cargada, y el alcance de preajustes. Si una acción agota el tiempo de espera, actualiza antes de volver a intentarlo. Revisa **Advanced actions** para restaurar y desinstalar, o **Updates and backups** para las preferencias de actualización y recuperación.

Los siguientes controles están disponibles desde la versión 1.8.11. Guarda los cambios antes de usarlos.

- **Restore** revierte los parches del host y deja el complemento activo.
- **Fully disable** restaura los parches del host y pausa Purge en el perfil actual. La página de configuración, los prompts, las preferencias, las reglas, los preajustes, las habilidades y los datos de práctica permanecen disponibles para reutilizarse. Los perfiles que comparten una instalación del host comparten sus archivos parcheados.
- **Apply** en el panel en pausa habilita Purge con la configuración guardada. Las opciones deshabilitadas previamente permanecen desactivadas.

Reinicia el proceso de DSH afectado después de cada acción. Una restauración parcial informa los archivos que fallaron. Resuelve el error y vuelve a intentarlo. Una pausa interrumpida mantiene desactivado el parcheo automático.

<a id="dsh-go"></a>

### Uso de dsh-go en Android

- **This phone.** Espera a que el motor local muestre Running. Descarga el archivo versionado `dsh-purge-community-*.tgz` desde [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Elige **Chats → All features → Plugins → Import from local file**, confirma la instalación y luego abre **All features → Purge**. Después de aplicar, actualizar o revertir, guarda tu trabajo, espera a que la operación termine y elige **Chats → Local engine → Restart**. Vuelve a abrir Purge y comprueba la versión cargada.
- **SSH.** [Instala Purge](#installation) en el perfil utilizado por el servicio remoto DSH Web. Conéctate, selecciona **Chats → All features → Web** (anteriormente **Switch to Web**) y abre **Chats and workspaces → Global panels → Purge**. Reinicia el servicio remoto de DSH cuando sea necesario. Cada host tiene su propia configuración.
- **Updating.** Usa **Status → Updates and backups → Check for community updates**. Las versiones anteriores muestran los controles de mantenimiento más abajo en la página. [La importación local en dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rechaza una segunda copia. Conserva tus datos evitando Uninstall. Si el panel vuelve a Chats durante una actualización o reversión, espera a que termine y reinicia el motor correcto antes de comprobar la versión. Evita repetir la operación.

Purge Community mantiene esta integración. Las pruebas utilizaron [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) en emuladores Android 15 ARM64, el DSH 0.3.0-rc.2 incluido y un DSH Web 0.3.0-rc.5 independiente mediante SSH. Los teléfonos físicos y otros motores siguen sin verificarse.

## Comandos

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Consulta `purge-community --help`.

## Actualizaciones

En la rama de desarrollo, se han retirado el botón de deshacer del redactor de Purge, su ajuste y su comando de barra diagonal. Las llamadas HTTP heredadas, la restauración de borradores y el historial de conversaciones existente siguen siendo compatibles. Usa la entrada de deshacer proporcionada por tu host o un complemento independiente cuando esté disponible.

Si la versión del complemento cambió pero los archivos del host ya están actualizados, usa Apply una vez para actualizar el registro de la versión. Un reinicio pendiente permanece visible hasta que el host se reinicie. [Notas de la versión](docs/releases/1.9.8.md).

Dos preferencias separadas (comprobar / instalar), por defecto solo comprobar cada seis horas. Instalar nunca reinicia la aplicación: tú decides cuándo volver a abrirla.

## Compatibilidad

Las pruebas históricas de macOS en 0.2.2-rc.2 no encontraron desviaciones en los parches. La cobertura en Windows para esa versión se limitó a las tarjetas de preajustes y los diagnósticos de inicio. El botón integrado de rebobinado ha sido retirado.

Complemento `dsh-purge-community` 1.9.8 · verificado en DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Solución de problemas

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Las nuevas versiones usan números de parche de 0 a 99 sin ceros a la izquierda. Las versiones existentes conservan sus números originales. Consulta la [política de numeración de versiones](docs/MAINTENANCE.md#发行版本号).

Si el panel no se abre, confirma que ambos lados ejecutan la misma versión y luego sigue [MAINTENANCE.md](docs/MAINTENANCE.md); no sobrescribas `Resources/app` directamente.

## Desarrollo

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Las instrucciones dirigidas al agente están en [AGENTS.md](AGENTS.md); cuando ambos difieran, AGENTS.md prevalece.

**Palabras clave**: complemento DSH · configuración de prompts · autocomprobación de estado · respaldo y reversión · continuidad de tareas

## 1.6.39

Corrige fallos opacos de descarga del instalador independiente con diagnósticos específicos por etapa, reintentos acotados y respaldo con curl del sistema. La fuente HTTPS oficial, la verificación de certificados y la comprobación SHA256 siguen siendo obligatorias. Las descargas fallidas no modifican la instalación existente. Sin cambios de proxy ni reinicio automático. Consulta las [notas de la versión](docs/releases/1.6.39.md) y los [detalles de mantenimiento](docs/maintenance-issue-52.md).

## Colaboradores

Consulta los [colaboradores originales de dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) para ver a los colaboradores del proyecto original. Esta bifurcación no ejecuta actualizaciones automáticas de perfiles de colaboradores; los avisos de terceros están en [NOTICE.md](NOTICE.md).

### Solución de problemas de descarga (#52)

El instalador independiente ahora informa la etapa que falló, el host oficial, el transporte, el intento y el código de error. Los fallos transitorios reciben un reintento de fetch seguido de curl del sistema, con tiempo e intentos acotados. Ambas rutas mantienen las comprobaciones de fuente HTTPS, TLS, tamaño y SHA256. Vuelve a descargar el instalador y ejecuta primero una prueba en seco (dry-run); comparte solo las líneas de diagnóstico censuradas si sigue fallando. No se realiza ninguna configuración de proxy ni reinicio automático. Consulta los [detalles de mantenimiento](docs/maintenance-issue-52.md).

## Alcance de preajustes del agente

Abre Purge → 预设 → 白名单, selecciona los preajustes y haz clic en 保存并生效. Purge lee el registro activo de DSH y recuerda los ID exactos. Los preajustes nuevos, no seleccionados o no identificados no reciben funciones de sesión de Purge. Una lista de permitidos vacía no habilita ninguno. Las instalaciones existentes conservan su alcance previo y su interruptor de inyección.

Guardar mantiene las correcciones existentes del shell de escritorio y restaura las ediciones compartidas verificadas. Cierra completamente y vuelve a abrir DSH cuando se te indique. Cambiar solo la selección no requiere reinicio. Los agentes seleccionados conservan las funciones de sesión. El comportamiento compartido que no puede aislarse sigue los valores predeterminados de DSH, incluidas las preferencias de registro en las solicitudes no seleccionadas. Consulta la [revisión de alcance por elemento](docs/preset-isolation.md) en chino. El historial de conversaciones existente, las reglas personales, las habilidades de DSH y otros complementos permanecen intactos. La página Rules enumera las reglas personales, separadas del prompt predeterminado. Los archivos de práctica dedicados se cuentan por separado de las habilidades personales.

### Exclusiones heredadas de prompts por preajuste (1.6.40)

Combina `excludePresets: [roleplay, minimal]` en la configuración de la entrada `dsh-purge` existente en el perfil actual. El valor predeterminado `[]` conserva el comportamiento existente. Coincide exactamente con los ID de preajustes efectivos, ignorando mayúsculas/minúsculas y espacios en blanco circundantes. Todas las secciones de prompts, reescrituras de ensamblaje y el respaldo del host usan la misma decisión por sesión; los subagentes usan su propio preajuste efectivo. Las exclusiones configuradas con un contexto desconocido suprimen la inyección en lugar de filtrarla. Los comandos, la interfaz y las herramientas permanecen registrados.

Esto no revierte los parches globales del host, la configuración de implementación ni los mensajes de chat anteriores. La instalación no aplica parches ni reinicia DSH; las llamadas heredadas de respaldo del host necesitan una aplicación programada por el usuario y un reinicio manual para pasar el contexto de la sesión. Consulta la [configuración, migración y límites de prueba](docs/maintenance-issue-53.md).
