export type CategoryKey = "juegos" | "audio" | "herramientas" | "comunicacion" | "multimedia";
export type AppStatus = "stable" | "beta";

export interface AppFeature {
  title: string;
  text: string;
}

export interface AppScreenshot {
  src: string;
  caption: string;
}

export interface AppInfo {
  slug: string;
  name: string;
  category: string;
  categoryKey: CategoryKey;
  status: AppStatus;
  version: string;
  tagline: string;
  blurb: string;
  description: string;
  sizeLabel: string;
  filename: string;
  downloadUrl: string;
  releaseUrl: string;
  sha256: string | null;
  logo: string;
  accent: string;
  accentSoft: string;
  features: AppFeature[];
  screenshots: AppScreenshot[];
  note?: string;
}

export const HUB_REPO_URL = "https://github.com/hectorrh11/LorroHub-Web";

export const HUB_DOWNLOAD = {
  version: "0.2.0",
  sizeLabel: "24,1 MB",
  filename: "LorroHub-Setup.exe",
  href: HUB_REPO_URL + "/releases/latest/download/LorroHub-Setup.exe",
  apiUrl: "https://api.github.com/repos/hectorrh11/LorroHub-Web/releases/latest",
  releaseUrl: HUB_REPO_URL + "/releases/latest",
  sha256: "151f0a5617cb0f7d8b69da992af47e382e3faf556b7a694d9c2adae8905ae046",
} as const;

export const GITHUB_PROFILE = "https://github.com/hectorrh11";
export const RELEASES_REPO = "https://github.com/hectorrh11/LorroHub-Releases";
export const LAUNCHER_REPO = "https://github.com/hectorrh11/lorro-launcher";

export const APPS: AppInfo[] = [
  {
    slug: "lorrolauncher",
    name: "LorroLauncher",
    category: "Juegos",
    categoryKey: "juegos",
    status: "stable",
    version: "1.98.5",
    tagline: "Todo tu PC gaming en un launcher",
    blurb:
      "Launcher de escritorio gratuito y sin anuncios para Windows: biblioteca con logros, gestor de descargas con hasta 32 conexiones, copias de partidas, clips y modo Big Picture.",
    description:
      "LorroLauncher reúne tu biblioteca de juegos en un solo sitio para descargar, instalar y lanzar, con logros, estadísticas y copias de partidas. Es gratuito, sin anuncios ni suscripciones, está disponible en 42 idiomas y añade modo Big Picture con mando.",
    sizeLabel: "204,6 MB",
    filename: "lorro-launcher-1.98.5-windows-setup.exe",
    downloadUrl:
      "https://github.com/hectorrh11/lorro-launcher/releases/download/v1.98.5/lorro-launcher-1.98.5-windows-setup.exe",
    releaseUrl: "https://github.com/hectorrh11/lorro-launcher/releases/tag/v1.98.5",
    sha256: null,
    logo: "./img/lorrolauncher/logo.png",
    accent: "#ffb02e",
    accentSoft: "rgba(255, 176, 46, 0.16)",
    features: [
      { title: "Biblioteca y logros", text: "Carátulas, colecciones, logros sincronizados y LorroPoints." },
      { title: "Descargas propias", text: "Hasta 32 conexiones, reanudación tras reiniciar y reintentos." },
      { title: "Big Picture", text: "Modo mando a pantalla completa, en 42 idiomas." },
      { title: "Copias y clips", text: "Backups de partidas y grabación de clips sin salir del launcher." },
    ],
    screenshots: [
      { src: "./img/lorrolauncher/libreria.png", caption: "Biblioteca con carátulas y tiempo jugado" },
      { src: "./img/lorrolauncher/inicio.png", caption: "Página de inicio con tendencias y catálogo" },
      { src: "./img/lorrolauncher/catalogo.png", caption: "Catálogo con filtros" },
      { src: "./img/lorrolauncher/descargas.png", caption: "Descarga en curso con gráfica de velocidad" },
    ],
  },
  {
    slug: "lorrotable",
    name: "LorroTable",
    category: "Audio",
    categoryKey: "audio",
    status: "stable",
    version: "1.0.0",
    tagline: "Mezcla como un profesional, desde tu propio equipo",
    blurb:
      "Mesa de DJ de dos platos con separación de voz y base, mezclador de estudio, sampler de 16 pads y editor de audio no destructivo. Todo ocurre en tu equipo.",
    description:
      "LorroTable reúne en una sola ventana una mesa de DJ de dos platos con separación de voz y base, mezclador de estudio, sampler y editor de audio no destructivo. La separación usa HT-Demucs (ONNX) y se procesa en segundo plano; todo ocurre en tu equipo.",
    sizeLabel: "724 MB",
    filename: "LorroTable-Setup-1.0.0.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorrotable-v1.0.0/LorroTable-Setup-1.0.0.exe",
    releaseUrl: "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorrotable-v1.0.0",
    sha256: "32cb245a4cfa61463d204b2d24feebeb0402468843e00dab6ce6d51fb6dce0fd",
    logo: "./img/lorrotable/logo.png",
    accent: "#ff8a1f",
    accentSoft: "rgba(255, 138, 31, 0.17)",
    features: [
      { title: "Separación Base / Voz", text: "HT-Demucs (ONNX) separa voz y base en segundo plano, por plato." },
      { title: "Mezclador de estudio", text: "EQ de tres bandas con kill, filtros, faders, medidores y crossfader." },
      { title: "Sampler de 16 pads", text: "Dos bancos de pads y ocho sonidos integrados generados por código." },
      { title: "Editor no destructivo", text: "Recorta, ajusta y compara antes/después sin tocar el archivo original." },
    ],
    screenshots: [
      { src: "./img/lorrotable/mixer-full.png", caption: "Mesa en modo Completo" },
      { src: "./img/lorrotable/mixer-simple.png", caption: "Mesa en modo Sencillo" },
      { src: "./img/lorrotable/editor.png", caption: "Editor de audio" },
      { src: "./img/lorrotable/first-run.png", caption: "Primera ejecución con la guía de inicio" },
    ],
  },
  {
    slug: "lorroclips",
    name: "LorroClips",
    category: "Herramientas",
    categoryKey: "herramientas",
    status: "stable",
    version: "0.1.0",
    tagline: "El momento justo, siempre guardado",
    blurb:
      "Grabador de clips nativo para gaming: instant replay, grabación continua, audio del sistema y micrófono, editor no destructivo y biblioteca integrada.",
    description:
      "LorroClips es un grabador de clips para gaming escrito íntegramente en Rust con interfaz nativa egui. Captura la pantalla con Windows Graphics Capture, codifica con FFmpeg (NVENC o CPU) y guarda pistas separadas de audio del sistema y micrófono.",
    sizeLabel: "169,2 MB",
    filename: "LorroClips_0.1.0_x64-setup.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorroclips-v0.1.0/LorroClips_0.1.0_x64-setup.exe",
    releaseUrl: "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorroclips-v0.1.0",
    sha256: "f0db946c58c7f8617b013f9ce214631f30ddb7376c966c0c5705f77b09d6d025",
    logo: "./img/lorroclips/logo.png",
    accent: "#f7c948",
    accentSoft: "rgba(247, 201, 72, 0.15)",
    features: [
      { title: "Instant replay", text: "Guarda los últimos segundos de tu partida con un atajo global." },
      { title: "Audio sistema y micro", text: "Pistas separadas por WASAPI loopback y micrófono, con de-click opcional." },
      { title: "Editor no destructivo", text: "Recorta, exporta y crea miniaturas sin modificar el clip original." },
      { title: "Comandos de voz", text: "Reconocimiento offline en español e inglés con wake word." },
    ],
    screenshots: [
      { src: "./img/lorroclips/app-iso-page.png", caption: "Vista principal de LorroClips" },
      { src: "./img/lorroclips/library-icons.png", caption: "Biblioteca de clips" },
      { src: "./img/lorroclips/editor-page.png", caption: "Editor no destructivo" },
      { src: "./img/lorroclips/mixer-page.png", caption: "Mezclador de audio" },
      { src: "./img/lorroclips/viewer-theater.png", caption: "Visor de clips a pantalla completa" },
    ],
  },
  {
    slug: "lorrochat",
    name: "LorroChat",
    category: "Comunicación",
    categoryKey: "comunicacion",
    status: "beta",
    version: "1.0.0-rc.2",
    tagline: "Tu WhatsApp, en tu propio PC",
    blurb:
      "Cliente de escritorio no oficial para WhatsApp, escrito en Rust nativo: historial local consultable, llamadas reales e interfaz en español.",
    description:
      "LorroChat es un cliente de escritorio no oficial e independiente para WhatsApp, hecho en Rust nativo y sin Chromium ni Electron. Guarda el historial en SQLite local, muestra multimedia con previsualización e incluye llamadas de voz y vídeo reales.",
    sizeLabel: "123,7 MB",
    filename: "lorrochat-setup-1.0.0-rc.2.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorrochat-v1.0.0-rc.2/lorrochat-setup-1.0.0-rc.2.exe",
    releaseUrl: "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorrochat-v1.0.0-rc.2",
    sha256: "1792618e55daaa285a30bce8fd13c41a647c9e013f1d699fad0a28b28a47e3f1",
    logo: "./img/lorrochat/logo.png",
    accent: "#ff9d3c",
    accentSoft: "rgba(255, 157, 60, 0.16)",
    features: [
      { title: "Mensajería completa", text: "Texto enriquecido, citas, edición, reacciones, notas de voz y vídeos." },
      { title: "Historial local", text: "Conversaciones en SQLite consultables sin conexión." },
      { title: "Llamadas reales", text: "Voz y vídeo 1 a 1 mediante WebRTC nativo." },
      { title: "Tú controlas la vinculación", text: "Se vincula como dispositivo desde tu teléfono y puedes desvincularlo allí." },
    ],
    screenshots: [
      { src: "./img/lorrochat/hikes.png", caption: "Tema oscuro: grupo con mensaje fijado" },
      { src: "./img/lorrochat/camera.png", caption: "Tema claro: conversación con acuses de lectura" },
    ],
    note: "Cliente no oficial de WhatsApp. No está afiliado ni respaldado por WhatsApp ni Meta.",
  },
  {
    slug: "lorrocord",
    name: "LorroCord",
    category: "Comunicación",
    categoryKey: "comunicacion",
    status: "beta",
    version: "0.5.1",
    tagline: "Discord nativo, ligero y bajo tu control",
    blurb:
      "Cliente de Discord no oficial escrito en Rust nativo con egui y wgpu: llamadas de voz, foros, administración de servidores y extensiones.",
    description:
      "LorroCord es un cliente de Discord no oficial y nativo: Rust puro con egui y wgpu, sin Electron, Node.js ni runtime web. Se conecta directamente al gateway y la API REST de Discord, con motor de voz propio, foros, administración de servidores y extensiones.",
    sizeLabel: "53 MB",
    filename: "LorroCord-0.5.1-windows-x64-setup.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorrocord-v0.5.1/LorroCord-0.5.1-windows-x64-setup.exe",
    releaseUrl: "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorrocord-v0.5.1",
    sha256: "d0686fa21d7b56778fe17d5bf332828338fc3af633bfe991676a92985dd825b8",
    logo: "./img/lorrocord/logo.png",
    accent: "#9aa8ff",
    accentSoft: "rgba(154, 168, 255, 0.16)",
    features: [
      { title: "Motor nativo", text: "Rust puro con egui y wgpu: sin Electron, Node.js ni runtime web." },
      { title: "Voz y pantalla", text: "Llamadas, vídeo y compartir pantalla con AEC3, RNNoise y Opus." },
      { title: "Foros y threads", text: "Canales de foro, publicaciones e hilos con indicadores de no leídos." },
      { title: "Administración", text: "Roles, permisos, stickers, logs de auditoría y ajustes de servidor." },
    ],
    screenshots: [
      { src: "./img/lorrocord/voice-calls-screenshare.png", caption: "Llamada de voz con compartir pantalla" },
      { src: "./img/lorrocord/threads-forums.png", caption: "Canales de foro" },
      { src: "./img/lorrocord/server-settings.png", caption: "Ajustes de servidor" },
      { src: "./img/lorrocord/user-settings.png", caption: "Ajustes de usuario" },
    ],
    note: "Cliente no oficial de Discord. No está afiliado ni respaldado por Discord.",
  },
  {
    slug: "lorromc",
    name: "LorroMC",
    category: "Juegos",
    categoryKey: "juegos",
    status: "stable",
    version: "0.1.0",
    tagline: "Tu Minecraft, a tu manera",
    blurb:
      "Launcher de Minecraft con identidad propia: instancias aisladas, gestión de Java y una página de Schematics. Sin ruido externo ni rastreo de terceros.",
    description:
      "LorroMC es un launcher de Minecraft de escritorio construido sobre Prism Launcher con un rebranding completo: tema esmeralda, instancias aisladas, gestión de Java y página de Schematics. Mantiene el potencial de Prism y retira los feeds externos y el rastreo de terceros.",
    sizeLabel: "19,4 MB",
    filename: "LorroMC-Setup.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorromc-v0.1.0/LorroMC-Setup.exe",
    releaseUrl: "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorromc-v0.1.0",
    sha256: "7d341046a88d05dca4f658fdea873be55e7392b30b28e96092542a9ccb852191",
    logo: "./img/lorromc/logo.png",
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.15)",
    features: [
      { title: "Instancias aisladas", text: "Cada instalación tiene su propia carpeta, mods y ajustes." },
      { title: "Gestión de Java", text: "Descarga y administra las versiones de Java que necesita Minecraft." },
      { title: "Página de Schematics", text: "Importa y organiza archivos .schem, .schematic, .litematic y .nbt." },
      { title: "Sin ruido externo", text: "Sin feeds de noticias ni rastreo de terceros." },
    ],
    screenshots: [
      { src: "./img/lorromc/emerald-main5.png", caption: "Ventana principal con tema esmeralda" },
      { src: "./img/lorromc/emerald-bright.png", caption: "Tema claro esmeralda" },
      { src: "./img/lorromc/schematics-page2.png", caption: "Página de Schematics de la instancia" },
    ],
  },
  {
    slug: "lorroplay",
    name: "LorroPlay",
    category: "Multimedia",
    categoryKey: "multimedia",
    status: "stable",
    version: "0.1.0",
    tagline: "Centro multimedia personal 100 % local",
    blurb:
      "Biblioteca que nunca mueve tus archivos, metadatos TMDB en español, reproductor GStreamer integrado y descargas con motor BitTorrent propio. Todo en Rust nativo: sin Electron.",
    description:
      "LorroPlay lee tu biblioteca de películas y series donde tú la tengas —nunca mueve, renombra ni reubica tus archivos— y la enriquece con metadatos e imágenes de TMDB en español. El vídeo se reproduce dentro de la propia ventana con un motor GStreamer integrado, con pistas de audio y subtítulos, sincronía, velocidad, reanudación y encadenado automático de episodios. Las descargas usan un motor BitTorrent nativo en Rust y un buscador compatible con los plugins Nova3 de qBittorrent ejecutado en un runtime Python embebido: no necesitas tener qBittorrent. Al terminar una descarga, LorroPlay la asocia sola al catálogo y organiza los archivos según tu preferencia. El instalador incluye el runtime de GStreamer completo y autónomo: no hace falta tenerlo instalado. Escrito íntegramente en Rust con egui: sin Chromium, sin cuentas y sin telemetría.",
    sizeLabel: "110,6 MB",
    filename: "LorroPlay-Setup-x64.exe",
    downloadUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/download/lorroplay-v0.1.0/LorroPlay-Setup-x64.exe",
    releaseUrl:
      "https://github.com/hectorrh11/LorroHub-Releases/releases/tag/lorroplay-v0.1.0",
    sha256: "D1F9A885BEE204C0A5DBFD8BEF15FA36816C32D9660A01EC7FBF975144B176BD",
    logo: "./img/lorroplay/logo.png",
    accent: "#78a0ff",
    accentSoft: "rgba(120, 160, 255, 0.16)",
    features: [
      { title: "Biblioteca sin tocar tus archivos", text: "Escaneo cancelable y parser de nombres para películas y series; las carpetas in-app son lógicas." },
      { title: "Reproductor en la ventana", text: "GStreamer en proceso, con pistas de audio y subtítulos, velocidad, reanudación y encadenado de episodios." },
      { title: "Buscadores Nova3", text: "Plugins Python oficiales y comunitarios en un runtime embebido; no requiere qBittorrent." },
      { title: "Descargas con motor propio", text: "BitTorrent nativo (librqbit) que asocia la descarga terminada a TMDB y la organiza de forma segura." },
      { title: "Seguimiento real", text: "Estados personales y estadísticas de tiempo visto con reloj monotónico: el tiempo en pausa no cuenta." },
      { title: "Metadatos en español", text: "Pósters, sinopsis y temporadas de TMDB (es-ES con fallback); la clave vive en el keyring del sistema." },
    ],
    screenshots: [
      { src: "./img/lorroplay/detalle-pelicula.png", caption: "Ficha de película con reparto, géneros y búsqueda de fuentes de vídeo" },
      { src: "./img/lorroplay/configuracion.png", caption: "Configuración: biblioteca, descargas, reproductor y aceleración por hardware" },
      { src: "./img/lorroplay/buscadores-plugins.png", caption: "Buscadores con plugins Nova3 y diálogo «Acerca de»" },
    ],
    note:
      "Reempaquetado el 30 dic (misma versión 0.1.0): el instalador ahora incluye el runtime de GStreamer completo y autónomo, ya sin dependencia de GStreamer/MSYS2 del sistema. No lleva firma de código: Windows SmartScreen puede mostrar un aviso al ejecutarlo; el SHA-256 publicado permite verificarlo antes de abrirlo. Además de Windows x64, LorroPlay tiene paquete nativo para Linux (Arch/CachyOS).",
  },
];