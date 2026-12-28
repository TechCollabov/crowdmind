# One image for every region. The region is a setting, not part of the build.
FROM node:22-slim AS build
WORKDIR /app
COPY package.json ./
RUN npm install --legacy-peer-deps --no-package-lock --no-audit --no-fund
COPY . .
RUN NITRO_PRESET=node-server npm run build

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build --chown=node:node /app/.output ./.output
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", ".output/server/index.mjs"]
