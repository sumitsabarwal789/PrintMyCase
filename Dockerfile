# syntax=docker/dockerfile:1

# ---- deps: install node_modules (postinstall runs `prisma generate`) ----
FROM node:24-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
RUN npm ci

# ---- builder: compile the Next.js standalone output ----
FROM node:24-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/src/generated ./src/generated
COPY . .

# NEXT_PUBLIC_* values are inlined into the client bundle at build time.
ARG NEXT_PUBLIC_SERVER_URL=http://localhost:3000
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL
ENV NEXT_TELEMETRY_DISABLED=1
ENV BUILD_STANDALONE=1
# Stripe, Resend and Kinde validate their config at module load, so `next build`
# needs non-empty values. These placeholders exist only for this step; real
# values are provided at runtime and never baked into the image.
RUN STRIPE_SECRET_KEY=sk_build_placeholder \
    RESEND_API_KEY=re_build_placeholder \
    KINDE_ISSUER_URL=https://build-placeholder.kinde.com \
    KINDE_SITE_URL=$NEXT_PUBLIC_SERVER_URL \
    KINDE_CLIENT_ID=build_placeholder \
    KINDE_CLIENT_SECRET=build_placeholder \
    KINDE_POST_LOGIN_REDIRECT_URL=$NEXT_PUBLIC_SERVER_URL \
    KINDE_POST_LOGOUT_REDIRECT_URL=$NEXT_PUBLIC_SERVER_URL \
    npm run build

# ---- runner: minimal production image ----
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
