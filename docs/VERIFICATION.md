# Local verification · Support desk

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:40:55.590Z

    Done in 1946ms

## npm.cmd test

Exit 0 · 2026-12-20T08:45:05.752Z

    ✔ weekend and delayed response correction (20.5225ms)
    ✔ claim conflict and private note isolation (7.5296ms)
    ✔ holiday and policy snapshot survive rebuild (85.0675ms)
    ✔ workers require IPC and relay routes are private (821.8015ms)
    ✔ external database settings cannot start a demo (2.2548ms)
    ✔ service connection scopes reject shared databases (6.9025ms)
    ✔ command limits reset and isolate principals (0.5962ms)
    ✔ support-desk contract maps public commands to actual handlers (29.287ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (13010.2241ms)
    ✔ malformed event and changed rows roll back together (5419.2241ms)
    ✔ token expiry, audience, revocation and private child environment (12.9988ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6184.6313ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (11197.5627ms)
    ✔ React dashboard support-desk (606.0931ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 47728.5749

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:45:27.829Z

    PASS support_desk 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:50:20.967Z

    PASS Support desk holiday

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:41:33.235Z

    UI open Saved
    UI claim Saved
    UI reply Saved
    PASS browser Support desk desktop + mobile

## Captured screenshots

- dashboard.png · 71128 bytes · SHA-256 65e48bd0117b01f8b249ce270260793b33294bc29c7fed69e10faa2cef0f411e
- mobile.png · 46168 bytes · SHA-256 f53b9711239334d12ff0d4839088961d77e4517f9f5d6ff6429c1ab16f894f2f

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
