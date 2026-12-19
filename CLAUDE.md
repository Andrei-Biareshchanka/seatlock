# SeatLock

Showcase fullstack project: seat booking with concurrency control, real-time updates and an AI assistant.

## Conventions

- Everything in the repo is in English: code, commits, logs, README.
- Fixed ports: API 4000, web 3000. Never rely on auto-increment of ports.
- `packages/shared` is built as CommonJS to match the API output (the API compiles to CommonJS with `module: NodeNext`; Nest 12 packages are ESM and are loaded through `require`, which needs Node 22.12+).
- The API depends on the built `dist` of `packages/shared`: run `pnpm build:shared` before typecheck or dev.
- TypeScript is pinned to 6.x: Nest CLI needs the compiler API that TypeScript 7 does not expose yet.
- Types are derived from Zod schemas with `z.infer`, never duplicated by hand.
- Do not enable `incremental` in tsconfig (conflicts with Nest `deleteOutDir`).

## Before starting servers

Check for orphan Node processes: `netstat -ano | grep ":3000"`
