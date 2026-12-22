# =========================================
# Stage 1: Build frontend (Vite + Tailwind)
# =========================================
FROM node:24-slim AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --ignore-scripts

COPY . .
RUN npm run build

# =========================================
# Stage 2: Production runtime
# =========================================
FROM node:24-slim

LABEL org.opencontainers.image.source=https://github.com/jls42/EurekAI
LABEL org.opencontainers.image.description="Application éducative IA : photo/texte/voix -> fiches + flashcards + quiz + podcast + traduction"
LABEL org.opencontainers.image.licenses=AGPL-3.0-only

WORKDIR /app

# Certificats racine : l'image slim n'en a aucun. Node embarque les siens, pas Lightpanda (rendu des
# pages web), qui refuserait alors toute adresse https.
RUN apt-get update && \
    apt-get install -y --no-install-recommends ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Install production dependencies (tsx en fait partie : `npm start` = `tsx server.ts`).
# --ignore-scripts: skip husky prepare hook (not needed in container)
# Le programme Lightpanda vient des dépendances optionnelles : ne pas ajouter --omit=optional.
# Un `npm install --no-save tsx` séparé ré-résolvait tout le package.json et réinstallait les
# devDependencies écartées juste avant (vitest, vite, eslint… = 395 paquets au lieu de ~140).
# Then rebuild ffmpeg-static (ffmpeg binary) and esbuild (binaire de tsx), dont les scripts
# d'installation ont été sautés par --ignore-scripts.
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev --ignore-scripts && \
    npm rebuild ffmpeg-static esbuild

# Copy built frontend from builder stage
COPY --from=builder /app/dist ./dist

# Copy server TypeScript sources (executed directly by tsx)
COPY server.ts config.ts store.ts types.ts prompts.ts profiles.ts ./
COPY routes/ ./routes/
COPY generators/ ./generators/
COPY helpers/ ./helpers/

# Copy public assets
COPY public/ ./public/

# Create non-root user
RUN groupadd -r eurekai && useradd -r -g eurekai -m eurekai

# Create output directory with correct ownership
RUN mkdir -p output && chown eurekai:eurekai output

ENV NODE_ENV=production

USER eurekai

EXPOSE 3000

VOLUME ["/app/output"]

CMD ["npm", "start"]
