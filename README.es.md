[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Este repositorio es un fork de traducción multilingüe de **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Publica la edición global y multilingüe **dsh-purge Global**, con traducciones del README y una interfaz de usuario en nueve idiomas.

<div align="center">

# dsh-purge Global

**Ayuda a que tu asistente de IA se mantenga centrado en tu aprendizaje y trabajo práctico.**

Un complemento autoalojado para DeepSeek Harness: gestión de prompts y configuración · 73 parches de host · comprobaciones de estado en capas

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Versión actual **1.9.8** · compatible con **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilidad](docs/compatibility.md)

## Actualización importante · Purge Community ahora es compatible con dsh-go

**Usa el motor DSH en tu teléfono Android o conéctate por SSH a un ordenador que ejecute DSH Web.**

[Configurar dsh-go](#dsh-go) · [Versiones probadas y límites](docs/compatibility.md#dsh-go)

**Novedades en 1.9.8** · dsh-purge Global añade nueve idiomas de interfaz, un selector de idioma en el primer inicio, recuperación de rechazos independiente del idioma y el prompt predeterminado v138. [Notas de la versión](docs/releases/1.9.8.md) · [Descargas](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Proyecto y autor originales:** mantenido de forma independiente a partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). El repositorio original vuelve a estar disponible. Se conservan la atribución original, los derechos de autor y la licencia MIT; esta distribución comunitaria no es una versión oficial del proyecto original.

[Instalar con un agente o manualmente](#install)

[Autenticación y compatibilidad del panel HTTP](docs/http-owner-admission.md)

</div>

---

## Qué es

dsh-purge Community se ejecuta por completo en tu propia máquina y reúne las partes del uso diario que más atención consumen:

- **Ver el estado** — si la instalación, los parches y la inyección de prompts están realmente listos;
- **Menos idas y vueltas** — las confirmaciones e interrupciones repetidas se agrupan en una sola opción;
- **Siempre reversible** — aplicar, revertir y cambiar interruptores queda registrado y con instantánea previa;
- **Fácil de experimentar** — prompts, reglas y ajustes preestablecidos en un solo lugar, todo reversible.

El objetivo es sencillo: dejar que el asistente respalde tu aprendizaje y tus experimentos prácticos de forma coherente, en lugar de detenerse a preguntar antes de cada paso.

Reduce la fricción de interacción para que el agente pueda seguir trabajando. No cambia el modelo en sí ni cambia lo que intentas hacer.

## Principios

| Principio | Significado |
| --- | --- |
| Local primero | Todo se ejecuta localmente; sin cambios en cuentas en la nube ni subidas de prompts o configuraciones |
| Observable | Cada acción informa del estado y las pruebas, nunca «debería estar aplicado» |
| Reversible | Instantáneas con manifiestos antes de aplicar, instalar y revertir |
| Nunca decide por ti | Solo elimina fricción; tú eliges qué cambiar y activar |

## Alcance

Aprendizaje local, proyectos personales, experimentos de automatización y tareas de mantenimiento. Úsalo en máquinas de tu propiedad o en las que estés autorizado a trabajar; pide permiso antes de tocar los sistemas de otras personas.

## Instalar

**Pídeselo a tu agente** copiando esta solicitud:

> Instala la última versión estable de https://github.com/wnduddld0513/dsh-purge-global en la instancia de DSH que uso. Lee primero la sección de instalación en AGENTS.md. Si hay una versión anterior de Purge instalada, mígrala en el lugar y conserva mi configuración. Informa de la versión y el perfil instalados. Déjame el reinicio a mí.

**Instalación manual en DSH Desktop**

1. Abre Plugins → Discover → Add index source. Si Discover no aparece, activa Custom plugin market en Plugins → Experimental plugins → More.
2. Pega `https://wnduddld0513.github.io/dsh-purge-global/index.json`, guarda y selecciona **dsh-purge Global**.
3. Verifica que el repositorio sea `wnduddld0513/dsh-purge-global`, haz clic en Install y luego comprueba la versión en la lista de plugins instalados.

Los responsables de catálogos pueden sincronizar objetivos de instalación versionados desde el [índice de dsh-purge Global](https://wnduddld0513.github.io/dsh-purge-global/index.json). Haz coincidir el nombre del paquete y el repositorio, y mantén la versión y el commit de la misma entrada.

Deja el registro de npm en su valor funcional. Si pnpm solicita `github.com/…/yaml` y obtiene un 404, abre Add plugin, pega el enlace TGZ versionado de la [última versión estable](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) en el campo del paquete, selecciona el registro oficial de npm (o tu registro privado funcional) y vuelve a intentarlo.

- Instalaciones existentes de Purge heredado o panel independiente: usa el instalador comunitario que aparece abajo para una migración en el lugar que conserve la configuración.
- Los usuarios de CLI/Web que ya tengan `dsh` en PATH y usen el perfil `web` pueden emplear el comando oficial de abajo. Los usuarios de escritorio no deben descargar otro host npx para instalarlo en su perfil de escritorio existente.

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

Usa el perfil real de la instancia y `DSH_HOME`. Este proyecto se distribuye a través de GitHub; no lo sustituyas por nombres simples de paquetes npm. El comando oficial no ejecuta nuestra comprobación adicional SHA256 de Release, la instantánea de migración ni el envoltorio de reversión.

Los [comandos de instalación copiables para macOS, Windows y Linux](docs/INSTALLATION.md) comienzan con la descarga del script; no se presupone una copia local del código fuente. macOS usa por defecto `/Applications/DeepSeek Harness.app`; Windows requiere un ejecutable identificado de forma única (de lo contrario pasa `-DshExe`). Abre DSH una vez primero para inicializar su perfil. Las rutas, los directorios home/perfiles personalizados y los comandos de recuperación se explican en la [guía de instalación](docs/INSTALLATION.md).

La ejecución en seco (dry-run) verifica los requisitos previos, la descarga y el SHA256, **no** la instalación de dependencias ni el inicio de la aplicación. Los scripts y el bootstrap proceden de la rama master de este repositorio; la suma de verificación del archivo no es una firma independiente para esos scripts. Una instalación real crea una instantánea e invoca la CLI oficial seleccionada. Para versiones de escritorio desempaquetadas puede reparar `app/runtime`; en hosts Linux de solo lectura puede preparar una copia del host propiedad del usuario y cambiar un lanzador de usuario tras completar con éxito. Nunca aplica parches de host ni reinicia DSH automáticamente, y no modifica el proxy ni el registro global de npm.

Anota el código de salida, la versión instalada y el ID de la copia de seguridad. La aplicación en ejecución puede mantener la versión antigua hasta que el usuario la vuelva a abrir manualmente. `purge-community` es un comando local del perfil, no necesariamente en el PATH global; consulta [recuperación por CLI](docs/INSTALLATION.md#cli-rollback). Referencias oficiales: [instalación de paquetes (bundle)](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) y [mercados de plugins](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

## Panel

Abre Purge en la barra lateral o en la configuración de plugins. La página de Estado muestra el host actual, las versiones instalada y cargada, y el alcance de los ajustes preestablecidos. Si una acción expira por tiempo de espera, actualiza antes de volver a intentarlo. Consulta **Acciones avanzadas** para Restaurar y Desinstalar, o **Actualizaciones y copias de seguridad** para preferencias de actualización y recuperación.

Los siguientes controles están disponibles desde la versión 1.8.11. Guarda los cambios antes de usarlos.

- **Restaurar** revierte los parches del host y deja el plugin activo.
- **Desactivar por completo** restaura los parches del host y pausa Purge en el perfil actual. La página de configuración, los prompts, las preferencias, las reglas, los ajustes preestablecidos, las habilidades y los datos de práctica siguen disponibles para reutilizarse. Los perfiles que comparten una instalación de host comparten sus archivos parcheados.
- **Aplicar** en el panel en pausa habilita Purge con la configuración guardada. Las opciones desactivadas anteriormente permanecen desactivadas.

Reinicia el proceso DSH afectado después de cada acción. Una restauración parcial informa de los archivos que fallaron. Resuelve el error y vuelve a intentarlo. Una pausa interrumpida mantiene el parcheo automático desactivado.

<a id="dsh-go"></a>

### Usar dsh-go en Android

- **Este teléfono.** Espera a que el motor local muestre En ejecución. Descarga el archivo versionado `dsh-purge-community-*.tgz` desde [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Elige **Chats → Todas las funciones → Plugins → Importar desde archivo local**, confirma la instalación y luego abre **Todas las funciones → Purge**. Tras aplicar, actualizar o revertir, guarda tu trabajo, espera a que termine la operación y elige **Chats → Motor local → Reiniciar**. Vuelve a abrir Purge y comprueba la versión cargada.
- **SSH.** [Instala Purge](#install) en el perfil utilizado por el servicio remoto DSH Web. Conéctate, selecciona **Chats → Todas las funciones → Web** (anteriormente **Cambiar a Web**) y abre **Chats y espacios de trabajo → Paneles globales → Purge**. Reinicia el servicio remoto DSH cuando sea necesario. Cada host tiene su propia configuración.
- **Actualización.** Usa **Estado → Actualizaciones y copias de seguridad → Buscar actualizaciones de la comunidad**. Las versiones anteriores muestran los controles de mantenimiento más abajo en la página. La [importación local en dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rechaza una segunda copia. Conserva tus datos evitando Desinstalar. Si el panel vuelve a Chats durante una actualización o reversión, espera a que termine y reinicia el motor correcto antes de comprobar la versión. Evita repetir la operación.

Purge Community mantiene esta integración. Las pruebas utilizaron [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) en emuladores Android 15 ARM64, el DSH 0.3.0-rc.2 incluido y un DSH Web 0.3.0-rc.5 independiente por SSH. Los teléfonos físicos y otros motores siguen sin verificar.

## Comandos

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Consulta `purge-community --help`.

## Actualizaciones

En la rama de desarrollo, el botón de deshacer del compositor de Purge, la configuración y el comando slash se han retirado. Las llamadas HTTP heredadas, la restauración de borradores y el historial de conversaciones existente siguen siendo compatibles. Usa la entrada de deshacer proporcionada por tu host o por un plugin independiente cuando esté disponible.

Si la versión del plugin cambió pero los archivos del host ya están actualizados, usa Aplicar una vez para refrescar el registro de versión. Un reinicio pendiente permanece visible hasta que el host se reinicie. [Notas de la versión](docs/releases/1.9.8.md).

Dos preferencias separadas (comprobar / instalar), por defecto solo comprobación cada seis horas. La instalación nunca reinicia la aplicación: tú decides cuándo volver a abrirla.

## Compatibilidad

Las pruebas históricas en macOS con 0.2.2-rc.2 no encontraron desviaciones en los parches. La cobertura en Windows para esa versión se limitó a tarjetas de ajustes preestablecidos y diagnósticos de inicio. El botón integrado de rebobinado ha sido retirado.

Plugin `dsh-purge-community` 1.9.8 · verificado en DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Solución de problemas

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Las nuevas versiones usan números de parche 0–99 sin ceros a la izquierda. Las versiones existentes conservan sus números originales. Consulta la [política de numeración de versiones](docs/MAINTENANCE.md#发行版本号).

Si el panel no se abre, confirma que ambos lados ejecutan la misma versión y luego sigue [MAINTENANCE.md](docs/MAINTENANCE.md); no sobrescribas `Resources/app` directamente.

## Desarrollo

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Las instrucciones orientadas a agentes se encuentran en [AGENTS.md](AGENTS.md); cuando ambos discrepen, prevalece AGENTS.md.

**Palabras clave**: plugin DSH · configuración de prompts · autocomprobación de estado · copia de seguridad y reversión · continuidad de tareas

## 1.6.39

Corrige fallos opacos de descarga en el instalador independiente con diagnósticos por etapa, reintentos acotados y alternativa con curl del sistema. La fuente HTTPS oficial, la verificación de certificados y SHA256 siguen siendo obligatorios. Las descargas fallidas no modifican la instalación existente. No se realizan cambios de proxy ni reinicio automático. Consulta las [notas de la versión](docs/releases/1.6.39.md) y los [detalles de mantenimiento](docs/maintenance-issue-52.md).

## Colaboradores

Consulta los [colaboradores del proyecto original dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) para ver los colaboradores del proyecto original. Este fork no ejecuta actualizaciones automáticas de perfiles de colaboradores; los avisos de terceros se encuentran en [NOTICE.md](NOTICE.md).

### Solución de problemas de descarga (#52)

El instalador independiente ahora informa de la etapa fallida, el host oficial, el transporte, el intento y el código de error. Los fallos transitorios obtienen un reintento con fetch seguido de curl del sistema, con tiempo e intentos acotados. Ambas rutas conservan las comprobaciones de fuente HTTPS, TLS, tamaño y SHA256. Vuelve a descargar el instalador y ejecuta primero la prueba en seco (dry-run); comparte solo las líneas de diagnóstico censuradas si sigue fallando. No se realiza ninguna configuración de proxy ni reinicio automático. Consulta los [detalles de mantenimiento](docs/maintenance-issue-52.md).

## Alcance de ajustes preestablecidos del agente

Abre Purge → Ajustes preestablecidos → Lista blanca, selecciona los ajustes preestablecidos y haz clic en Guardar y aplicar. Purge lee el registro activo de DSH y recuerda los ID exactos. Los ajustes preestablecidos nuevos, no seleccionados o no identificados no reciben ninguna función de sesión de Purge. Una lista blanca vacía no habilita ninguno. Las instalaciones existentes conservan su alcance previo y su interruptor de inyección.

Guardar conserva las correcciones existentes del shell de escritorio y restaura las ediciones compartidas verificadas. Cierra por completo y vuelve a abrir DSH cuando se te indique. Cambiar solo la selección no requiere reinicio. Los agentes seleccionados conservan las funciones de sesión. El comportamiento compartido que no puede aislarse sigue los valores predeterminados de DSH, incluidas las preferencias de registro en las solicitudes no seleccionadas. Consulta la [revisión de alcance por elemento](docs/preset-isolation.md) en chino. El historial de conversaciones existente, las reglas personales, las habilidades de DSH y otros plugins permanecen intactos. La página Reglas enumera las reglas personales, separadas del prompt predeterminado. Los archivos de práctica dedicados se cuentan por separado de las habilidades personales.

### Exclusiones heredadas de prompts por ajuste preestablecido (1.6.40)

Combina `excludePresets: [roleplay, minimal]` en la configuración de la entrada `dsh-purge` existente en el perfil actual. El valor predeterminado `[]` conserva el comportamiento existente. Hace coincidir los ID de ajuste preestablecido efectivos de forma exacta, ignorando mayúsculas/minúsculas y espacios circundantes. Todas las secciones del prompt, las reescrituras de ensamblaje y la alternativa de host utilizan la misma decisión por sesión; los subagentes usan su propio ajuste preestablecido efectivo. Las exclusiones configuradas con un contexto desconocido suprimen la inyección en lugar de filtrarla. Los comandos, la interfaz y las herramientas permanecen registrados.

Esto no revierte los parches globales del host, la configuración de despliegue ni los mensajes de chat anteriores. La instalación no aplica parches ni reinicia DSH; las llamadas de alternativa de host antiguas necesitan una aplicación programada por el usuario y un reinicio manual para pasar el contexto de sesión. Consulta [configuración, migración y límites de prueba](docs/maintenance-issue-53.md).
