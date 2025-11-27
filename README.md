<<<<<<< HEAD
# Deploying LuxeThreads (without Vercel)

This repository is a small Node/Express app that serves the static frontend (`index.html`) and exposes a few mock APIs via `server.js`.

This README describes multiple non-Vercel deployment options and commands to run locally with Docker.

## Quick checklist

- `server.js` now respects `process.env.PORT` (defaults to `3000`).
- The `start` script in `package.json` uses `node server.js` (already present).
- A `Dockerfile` and `.dockerignore` are included so you can build a container image.

---

## 1) Run locally without Docker

Install deps and start the server:

```bash
npm install
npm start
```

Open http://localhost:3000

Note: If you want to run on a different port:

```bash
PORT=8080 npm start
```

## 2) Run locally with Docker (recommended for parity with cloud hosts)

Build the image:

```bash
docker build -t luxe-threads:latest .
```

Run the container:

```bash
docker run --rm -p 3000:3000 -e PORT=3000 luxe-threads:latest
```

Then visit http://localhost:3000

## 3) Deploy to Render (simple Git-based deploy)

Render is a straightforward option for Node apps:

1. Create a free account at https://render.com.
2. Connect your GitHub/GitLab repo and create a new Web Service.
3. For the service settings use:
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Port: leave default (Render provides `$PORT`); `server.js` reads `process.env.PORT`.

Render will build and deploy each push to the chosen branch.

## 4) Deploy to DigitalOcean App Platform or Fly.io

Both support deploying via Git or Docker images. If you want to deploy via a container registry:

```bash
# build and tag
docker build -t YOUR_DOCKERHUB_USERNAME/luxe-threads:latest .
# login and push
docker login
docker push YOUR_DOCKERHUB_USERNAME/luxe-threads:latest
```

Then create an app on DigitalOcean or Fly and point it to the image. Make sure the platform's port is forwarded and the container's `PORT` env var is used.

## 5) Deploy to Heroku (classic option)

Heroku requires a Procfile or the `start` script. This project already has `start`.

```bash
heroku create your-app-name
git push heroku main
heroku ps:scale web=1
```

If Heroku complains about port, it sets `$PORT` automatically; `server.js` will pick it up.

## 6) Static-only fallback: GitHub Pages / Netlify

If you don't need the `server.js` API, you can deploy the frontend `index.html` as a static site:

- GitHub Pages: push the `index.html` to a `gh-pages` branch or use repository settings.
- Netlify: drag-and-drop the `index.html` into Netlify, or connect the repo and set the build to `none`.

Note: API endpoints (`/api/*`) will not work on static hosts unless you replace them with serverless functions.

## Environment & secrets

- If you add any environment variables (API keys, DB urls), don't commit them to the repo. Use the host provider's environment settings (Render, Fly, DigitalOcean, Heroku) or a Docker secret.

## Troubleshooting

- If your container fails to start on a host, check the host logs for `PORT` mismatches — platforms set `PORT` dynamically.
- Ensure `node_modules` are installed during build (Dockerfile uses `npm install --production`). If you need dev dependencies, change that step.

## Next steps / optional improvements

- Add a `Procfile` for Heroku explicitly: `web: npm start`.
- Add a `package-lock.json` and use `npm ci` in the Dockerfile for repeatable builds.
- Add a minimal healthcheck endpoint (`/health`) for platform liveliness checks.

---

If you want, I can:

- Build and run the Docker image locally and confirm the app serves `index.html`.
- Add a `Procfile` and/or a `health` endpoint.
- Create a `docker-compose.yml` for local development.

Tell me which provider you'd like and I can deploy or provide exact step-by-step commands for that provider.
=======
# luxethreads
idkk
>>>>>>> 360a9dd448885d343c814d5c227df735c733ccc2
