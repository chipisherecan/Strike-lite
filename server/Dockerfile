# Strike Lite online server: downloads the newest game release from this repo's GitHub releases and runs it.
# Used by render.yaml (Render free web service); works on any host that runs Docker images.
FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends curl unzip jq ca-certificates && rm -rf /var/lib/apt/lists/*
ARG REPO=chipisherecan/Strike-lite
# Docker fetches this URL on every build and reuses the cached download below only if it is unchanged,
# so a rebuild after a new release always gets that release (a fixed ARG CACHEBUST never did)
ADD https://api.github.com/repos/$REPO/releases/latest /tmp/release.json
RUN set -eux; \
    REL=$(cat /tmp/release.json); rm /tmp/release.json; \
    ZIP=$(echo "$REL" | jq -r '.assets[] | select(.name=="strike-lite-game.zip") | .browser_download_url'); \
    SHA=$(echo "$REL" | jq -r '.assets[] | select(.name=="strike-lite-game.zip.sha256") | .browser_download_url'); \
    curl -fsSL "$ZIP" -o /tmp/game.zip; \
    [ "$(curl -fsSL "$SHA" | tr -d '[:space:]' | cut -c1-64 | tr A-F a-f)" = "$(sha256sum /tmp/game.zip | cut -c1-64)" ]; \
    mkdir /app; unzip -q /tmp/game.zip -d /app || [ $? -eq 1 ]; \
    rm -rf /tmp/game.zip /app/node; \
    echo "$REL" | jq -r .tag_name > /app/.version
COPY open-patch.mjs /tmp/open-patch.mjs
RUN node /tmp/open-patch.mjs /app/server.js && node --check /app/server.js
WORKDIR /app
# listen on all interfaces; this server is the public one, so never send players elsewhere
ENV NODE_ENV=production STRIKE_LAN=1 STRIKE_OPEN=1 STRIKE_PUBLIC_SERVER=off PORT=10000
EXPOSE 10000
CMD ["node", "server.js"]
