# SeatLock

Showcase fullstack project: seat booking with concurrency control, real-time updates and an AI assistant.

## Conventions

- Everything in the repo is in English: code, commits, logs, README.
- Fixed ports: API 4000, web 3000. Never rely on auto-increment of ports.
- `packages/shared` is built as CommonJS (ESM breaks the Nest side).
- Types are derived from Zod schemas with `z.infer`, never duplicated by hand.
- Do not enable `incremental` in tsconfig (conflicts with Nest `deleteOutDir`).

## Before starting servers

Check for orphan Node processes: `netstat -ano | grep ":3000"`
