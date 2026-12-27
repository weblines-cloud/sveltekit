FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
# ADDRESS_HEADER: the client IP comes from the proxy's X-Forwarded-For, so
# event.getClientAddress() is the visitor, not the proxy. (adapter-node
# assumes https when no protocol header is set, so form actions pass the
# CSRF check behind the platform's HTTPS without more settings.)
ENV NODE_ENV=production PORT=3000 ADDRESS_HEADER=x-forwarded-for
COPY --from=build /app/build ./build
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
USER node
EXPOSE 3000
CMD ["node", "build"]
