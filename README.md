# LorroHub — Web oficial

Web de lanzamiento de **LorroHub**: el hub de distribución de las aplicaciones de Lorro
(LorroLauncher, LorroTable, LorroClips, LorroChat, LorroCord y LorroMC). Una sola página,
en español, que presenta el catálogo, explica cómo funciona y descarga el instalador de
LorroHub siempre desde la release más reciente del repositorio.

## Stack

- [Vite](https://vite.dev) + TypeScript vanilla (sin frameworks ni librerías de UI).
- CSS escrito a mano con tokens de diseño y APIs nativas del navegador.
- Fuentes locales empaquetadas con `@fontsource-variable` (Bricolage Grotesque,
  Instrument Sans y JetBrains Mono). Sin peticiones externas en tiempo de ejecución,
  salvo la API de releases de GitHub para refrescar los datos del instalador.

## Comandos locales

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # tsc --noEmit + vite build (salida en dist/)
npm run preview    # sirve dist/ en http://localhost:4173
```

## Desplegar en Vercel

1. Entra en [vercel.com/new](https://vercel.com/new) e importa el repositorio
   `hectorrh11/LorroHub-Web`.
2. Ajustes del proyecto:
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. No hacen falta variables de entorno. Pulsa **Deploy**.
4. Cada push posterior a `main` redesplega la web automáticamente.
5. Opcional: añade un dominio propio desde Settings → Domains.

No es necesario volver a desplegar para actualizar el instalador (ver abajo): los botones
de descarga apuntan a una URL estable de GitHub.

## Actualizar el instalador

El repositorio `hectorrh11/LorroHub-Web` hospeda a la vez el código de la web y las
releases del instalador de LorroHub. Todos los botones «Descargar LorroHub» usan la URL
estable:

- `https://github.com/hectorrh11/LorroHub-Web/releases/latest/download/LorroHub-Setup.exe`

GitHub redirige esa URL al asset `LorroHub-Setup.exe` de la release marcada como *latest*.
Para publicar una versión nueva:

1. Compila la app y copia el nuevo instalador a una carpeta temporal **con el nombre exacto
   `LorroHub-Setup.exe`** (nunca cambies el nombre del asset).
2. Crea una release con un tag superior (p. ej. `v0.2.0`) y sube el asset:

```powershell
$new = 'C:\Users\hecro\LorroHub\src-tauri\target\release\bundle\nsis\LorroHub_0.2.0_x64-setup.exe'
$tmp = Join-Path $env:TEMP 'lorrohub-release-v0.2.0'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
Copy-Item $new (Join-Path $tmp 'LorroHub-Setup.exe') -Force
gh release create v0.2.0 (Join-Path $tmp 'LorroHub-Setup.exe') --repo hectorrh11/LorroHub-Web --title "LorroHub v0.2.0" --notes "Novedades de LorroHub v0.2.0." --latest
Remove-Item $tmp -Recurse -Force
```

3. No marques la release como *draft* ni *pre-release*. Con eso los botones sirven el nuevo
   instalador al instante y la web refresca versión, tamaño y SHA-256 desde la API de
   GitHub (`https://api.github.com/repos/hectorrh11/LorroHub-Web/releases/latest`) sin
   recompilar ni redesplegar nada.
4. Opcional: actualiza los valores de respaldo en `src/data.ts` (`HUB_DOWNLOAD`) y haz push
   para que el fallback sin conexión quede al día.

## URLs permanentes

- Web/repo: `https://github.com/hectorrh11/LorroHub-Web`
- Descarga del instalador (siempre la latest): `https://github.com/hectorrh11/LorroHub-Web/releases/latest/download/LorroHub-Setup.exe`
- Metadatos de la release: `https://api.github.com/repos/hectorrh11/LorroHub-Web/releases/latest`

## Dónde editar el contenido

- `src/data.ts`: las seis aplicaciones (nombres, versiones, tamaños, hashes, capturas,
  URLs) y los datos de respaldo del instalador de LorroHub (`HUB_DOWNLOAD`).
- `index.html`: copy estático (hero, cómo funciona, verificación, FAQ, CTA, footer).
- `src/styles.css`: diseño, tokens y animaciones.

## Nota importante

Los instaladores **no están firmados digitalmente**: Windows SmartScreen puede mostrar un
aviso al ejecutarlos. La web lo explica abiertamente y cada ficha publica su SHA-256 cuando
existe un hash de referencia.