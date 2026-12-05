FROM node:22-alpine AS deps
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

FROM node:22-alpine AS builder
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Produksi Docker / Dokploy selalu memakai PostgreSQL 16
RUN cp prisma/schema.postgres.prisma prisma/schema.prisma
ENV NEXT_OUTPUT_STANDALONE=true
RUN npx prisma generate \
  && npm run build \
  && ./node_modules/.bin/esbuild prisma/seed.ts \
     --bundle --platform=node --format=cjs \
     --external:@prisma/client --external:bcryptjs \
     --outfile=prisma/seed.cjs

FROM node:22-alpine AS runner
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV STORAGE_DIR=/data/ppid-storage

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/storage/public ./storage/public
COPY --from=builder /app/node_modules/prisma ./node_modules/prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/bcryptjs ./node_modules/bcryptjs
COPY --from=builder /app/scripts/docker-entrypoint.sh ./scripts/docker-entrypoint.sh

RUN chmod +x ./scripts/docker-entrypoint.sh \
  && mkdir -p /data/ppid-storage/public/dip /data/ppid-storage/public/sop /data/ppid-storage/public/regulasi \
     /data/ppid-storage/private/identities /data/ppid-storage/private/responses /data/ppid-storage/private/dik \
  && chown -R nextjs:nodejs /app/storage /app/prisma /data/ppid-storage

USER nextjs
EXPOSE 3000
CMD ["./scripts/docker-entrypoint.sh"]
