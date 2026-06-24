# Agenda Demo — SvelteKit + Capacitor

Proyecto starter mínimo tipo backoffice: **AG Grid en web/desktop** y **listas con cards en mobile** (Capacitor o viewport &lt; md).

## Requisitos

- [Bun](https://bun.sh) 1.x
- Node 20+ (para herramientas nativas)
- Android Studio / Xcode (solo para abrir emuladores o dispositivos)

## Instalación

```bash
bun install
```

## Desarrollo web

```bash
bun dev
```

Abrí [http://localhost:5173](http://localhost:5173). En desktop verás dos cards con tablas AG Grid. En viewport mobile (&lt; 768px) redirige automáticamente a `/m`.

## Build web (servidor Node)

```bash
bun run build:web
node build/index.js
```

## Build mobile (Capacitor)

```bash
bun run build:mobile   # genera build/ estático con SPA fallback
bun run cap:sync       # build:mobile + cap sync
bun run cap:open:android
bun run cap:open:ios
```

La primera vez, agregá las plataformas nativas:

```bash
bunx cap add android
bunx cap add ios
```

## Scripts útiles

| Script | Descripción |
|--------|-------------|
| `bun dev` | Servidor de desarrollo |
| `bun run build:web` | Build con adapter-node |
| `bun run build:mobile` | Build estático para Capacitor |
| `bun run cap:sync` | Build mobile + sincronizar nativo |
| `bun run check` | Typecheck Svelte/TS |
| `bun run lint` | ESLint |
| `bun run format` | Prettier |

## Web vs Mobile

| | Web (`/`) | Mobile (`/m` o nativo) |
|---|-----------|------------------------|
| **UI** | AG Grid Community | Cards táctiles (DaisyUI) |
| **Datos** | `src/lib/data/mock.ts` | Mismos mocks |
| **Por qué** | Tablas densas, sort/filter en desktop | AG Grid es componente web, no nativo, mala UX táctil |

La detección usa `Capacitor.isNativePlatform()` y breakpoint `< md` (768px).

## Estructura

```
src/
  lib/
    components/   AgGridClient, DataCard, listas mobile
    data/mock.ts  Turnos y Pacientes (~8 filas c/u)
  routes/
    +page.svelte      Web con AG Grid
    m/+page.svelte    Mobile con tabs y listas
capacitor.config.ts   webDir → build/
```

## Calidad

```bash
bun run check
bun run lint
```
