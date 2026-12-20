# Local verification · Support desk

## Latest local verification

The application code at `d449af00316d` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:20:01.107Z |
| `npm.cmd test` | 0 | 2026-12-20T09:20:30.659Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:20:52.028Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:09:50.059Z

    Done in 122ms

## npm.cmd test

Exit 0 · 2026-12-20T09:10:23.522Z

    ✔ weekend and delayed response correction (9.4277ms)
    ✔ claim conflict and private note isolation (3.6217ms)
    ✔ holiday and policy snapshot survive rebuild (22.6572ms)
    ✔ workers require IPC and relay routes are private (157.9018ms)
    ✔ external database settings cannot start a demo (0.8202ms)
    ✔ service connection scopes reject shared databases (4.567ms)
    ✔ command limits reset and isolate principals (0.482ms)
    ✔ support-desk contract maps public commands to actual handlers (4.8848ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5704.0739ms)
    ✔ malformed event and changed rows roll back together (4389.352ms)
    ✔ stable key survives changed business state but not a different payload or caller (5677.4911ms)
    ✔ each protected retry authenticates again including revocation (9.7435ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (2.1156ms)
    ✔ token expiry, audience, revocation and private child environment (12.9819ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6242.1098ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (6375.2445ms)
    ✔ React dashboard support-desk (245.182ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 32169.7129

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:10:46.783Z

    PASS Support desk holiday

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:12:23.096Z

    UI open Saved
    UI claim Saved
    UI reply Saved
    PASS browser Support desk desktop + mobile

## Captured screenshots

- dashboard.png · 71128 bytes · SHA-256 65e48bd0117b01f8b249ce270260793b33294bc29c7fed69e10faa2cef0f411e
- mobile.png · 46168 bytes · SHA-256 f53b9711239334d12ff0d4839088961d77e4517f9f5d6ff6429c1ab16f894f2f

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
