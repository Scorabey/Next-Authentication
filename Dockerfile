# Stage deps: 01
FROM node:22-alpine AS deps
WORKDIR /opt/app
COPY package*.json ./
RUN npm ci

# Stage develop: 02:1
FROM node:22-alpine AS dev
WORKDIR /opt/app

ENV NODE_ENV=development
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=deps /opt/app/node_modules ./node_modules
COPY --chown=1000:1000 . .

EXPOSE 3000
RUN chown 1000:1000 /opt/app
USER 1000:1000
CMD ["npm", "run", "dev"]

# Stage build: 02:2
FROM node:22-alpine AS build
WORKDIR /opt/app

ARG NEXT_PUBLIC_API_PROTOCOL
ARG NEXT_PUBLIC_API_DOMAIN
ARG NEXT_PUBLIC_API_PORT
ARG STORAGE_HOSTNAME
ARG STORAGE_PATHNAME
ENV STORAGE_PATHNAME=$STORAGE_PATHNAME
ENV STORAGE_HOSTNAME=$STORAGE_HOSTNAME
ENV NEXT_PUBLIC_API_DOMAIN=$NEXT_PUBLIC_API_DOMAIN 
ENV NEXT_PUBLIC_API_PROTOCOL=$NEXT_PUBLIC_API_PROTOCOL
ENV NEXT_PUBLIC_API_PORT=$NEXT_PUBLIC_API_PORT

COPY --from=deps /opt/app/node_modules ./node_modules
COPY . .
RUN npm run build

# Stage runner: 03
FROM node:22-alpine AS prod
WORKDIR /opt/app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
COPY --from=build /opt/app/public ./public
COPY --from=build /opt/app/.next/standalone ./
COPY --from=build /opt/app/.next/static ./.next/static
EXPOSE 3000
RUN mkdir -p .next/cache && chown -R 1000:1000 .next/cache
USER 1000:1000
CMD ["node", "server.js"]
