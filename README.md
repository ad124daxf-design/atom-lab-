# AtomLab

AtomLab is an interactive Arabic-first science learning experience for exploring atoms, the periodic table, molecules, chemistry, and introductory physics. It combines a complete 118-element periodic table with an interactive 3D atom scene, a compound builder, an AI tutor, physics simulations, educational missions, and a real-time quiz game.

> This repository is prepared as an open-source starter project. Provider-specific services and deployment credentials are intentionally omitted.

## Features

- Interactive 3D atom visualization with nucleus, electron shells, labels, camera controls, and educational mode.
- Complete periodic table with element search, categories, group/period information, and responsive mobile layout.
- Compound Lab for composing formulas and viewing educational molecule representations.
- Chemistry Hub with formula recognition and guided learning content.
- Interactive lessons and an AI Tutor that supports chemistry and physics learning tracks.
- Physics Lab with projectile-motion calculations and an Ohm's-law circuit simulation.
- Daily learning missions and an AtomLab two-player quiz over WebSockets.
- Optional aggregate analytics backed by MySQL, with no names or IP addresses stored by the included analytics code.
- PWA assets, accessible semantic markup, Arabic RTL layout, SEO metadata, and responsive Liquid Glass styling.

## Technology

- React 18 and TypeScript
- Vite 5
- Three.js with `@react-three/fiber` and `@react-three/drei`
- Node.js HTTP server
- WebSockets via `ws`
- MySQL via `mysql2` for optional aggregate analytics
- Docker support for production-style deployment

## Requirements

- Node.js 22 or newer
- npm 10 or newer
- MySQL 8+ only if you want analytics persistence
- An OpenAI-compatible or Manus-compatible chat completion endpoint only if you want the AI Tutor enabled

## Run locally

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/YOUR-USERNAME/atomlab.git
   cd atomlab
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

4. Start the frontend development server:

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

5. To enable the Node API, analytics, multiplayer WebSocket server, and AI Tutor during development, load the environment file and start the API server on port 3001 in a second terminal:

   ```bash
   set -a
   source .env
   set +a
   PORT=3001 npm start
   ```

   Vite proxies `/api` requests to `http://127.0.0.1:3001`.

## Environment variables

All values in `.env.example` are placeholders. Never commit real API keys, database passwords, or admin keys.

- `PORT`: Node server port. Use `3001` for local development and `3000` for the production container.
- `BUILT_IN_FORGE_API_URL`: Server-side chat completion endpoint for the AI Tutor.
- `BUILT_IN_FORGE_API_KEY`: Server-side credential for the chat endpoint.
- `DATABASE_URL`: Optional MySQL connection string for aggregate analytics.
- `ANALYTICS_ADMIN_KEY`: Optional key for the protected analytics dashboard.
- `MANUS_API_URL` and `MANUS_API_KEY`: Optional owner-notification integration. Leave empty for a standalone deployment.
- `ALLOWED_ORIGINS`: Optional comma-separated list of allowed origins for deployments that add origin checks.

## Quality checks

```bash
npm run check
npm run build
node --check server/index.js
git diff --check
```

## Production build

Build the frontend and run the Node server:

```bash
npm ci
npm run build
PORT=3000 npm start
```

For Docker:

```bash
docker build -t atomlab .
docker run --rm -p 3000:3000 --env-file .env atomlab
```

Then open `http://localhost:3000`.

## Project structure

```text
src/
  components/       React UI and interactive learning modules
  data/             Periodic-table and compound data
  App.tsx           Main application shell
  analytics.ts      Aggregate analytics client
  i18n.ts           Localization dictionary
  main.tsx          React entry point
  styles.css        Global Liquid Glass styling
server/
  index.js          Static server, API routes, analytics, tutor, and WebSockets
public/              PWA, SEO, icons, and route metadata
```

## Safety and privacy

AtomLab is an educational simulator. It is not a replacement for a supervised laboratory. Do not use it to plan dangerous chemical experiments or unsafe electrical work. The included analytics design uses aggregate identifiers and section events; review and adapt it to your own privacy policy before deployment.

## License

AtomLab is released under the MIT License. See [LICENSE](LICENSE).
