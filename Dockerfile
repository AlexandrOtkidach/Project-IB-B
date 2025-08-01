# Stage 1: Build Nuxt app
FROM node:22.3.0-alpine AS build-stage

WORKDIR /app

RUN apk --no-cache add openssh g++ make python3 git

COPY package.json /app/
COPY package-lock.json /app/

COPY .npmrc .npmrc

RUN npm install @rollup/rollup-linux-x64-musl --save-dev
RUN npm install sass-embedded-linux-musl-x64 --save-dev

RUN npm ci && npm cache clean --force

COPY . /app

RUN npm run build

# Stage 2: Run Nuxt app
FROM node:22.3.0-alpine

WORKDIR /app

COPY --from=build-stage /app/.output .output
COPY --from=build-stage /app/.nuxt .nuxt

EXPOSE 3000

ENTRYPOINT ["node", ".output/server/index.mjs"]