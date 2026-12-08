# 0002 — Fastify API

## Metadata

- Status: Accepted
- Date: 2026-12-08
- Basis: User-requested migration from Encore.dev to Fastify.

## Context

The API currently has one public greeting route. Encore-specific hosting and generated bindings add framework constraints without domain behavior that needs them. The API needs to run as a regular Node.js service and remain independently deployable from the Vue frontend.

## Decision

Keep the pnpm monorepo and Vue + Vite frontend. Replace the Encore TypeScript application with a Fastify Node.js service in `apps/api`. Use Fastify's injection API for route tests, `tsx` for local development, and TypeScript compilation for production. The API listens on `PORT` (default 4000) and `HOST` (default `0.0.0.0`).

## Alternatives considered

Keep Encore and implement the requested runtime change outside it: rejected because the user explicitly requested Fastify. Move the API to a separate repository: rejected because the current monorepo already owns frontend/API integration and shared release checks.

## Consequences and rules

Encore Cloud cannot deploy the Fastify runtime. The API requires a Node.js host; Cloudflare continues hosting static frontend assets. CORS is enabled for the public unauthenticated API. Revisit origin restrictions when authentication is introduced. There are no generated API bindings; keep request/response contracts small until shared domain code emerges.

## Revision triggers

Revisit hosting if the API needs platform-specific services or persistent infrastructure.
