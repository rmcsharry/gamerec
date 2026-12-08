# 0001 — pnpm monorepo with Encore and Vue

## Metadata

- Status: Superseded by [ADR 0002](0002-fastify-api.md)
- Date: 2026-10-22
- Basis: User-requested stack and chuzqo-style monorepo.

## Context

Fine Trade needs an independent foundation with the documentation discipline of chuzqo.

## Decision

Use pnpm workspaces, `apps/api` for an Encore TypeScript application, and `apps/web` for Vue + Vite + TypeScript. Keep Encore's application root in `apps/api`. Use one repository and lockfile. Start locally without linking a cloud project.

## Alternatives considered

A repository per app would separate changes that currently belong together. A root-level Encore application would include frontend code inside its application boundary. chuzqo's Fastify/Next.js stack does not meet the requested stack.

## Consequences and rules

Framework-specific TypeScript settings remain in each application. Root scripts provide consistent entry points. Encore CLI must be available separately. API deployment packaging and frontend-to-API client generation require explicit follow-up decisions.

## Revision triggers

Revisit workspace boundaries when shared code exists, or deployment constraints require a different structure.
