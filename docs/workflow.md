# Support desk

Start with the [repository README](../README.md).

Open a priority case on Friday, claim it and simulate the Monday audit before recording a backdated public reply. Reporting revises the breach count. Clocks count whole minutes on weekdays from 09:00 to 17:00 UTC. Priority gets 30 minutes and standard gets 240.

## Service commands

- **cases** · `open` — Open ticket subject, tier, opened
- **cases** · `claim` — Claim ticket id, agent, version
- **cases** · `reply` — Record message id, visibility, body, sent
- **deadlines** · `audit` — Simulate deadline check at

## Verification

Run `npm test` from this repository.


## Extended workflow

Add the Monday closure before opening a Friday ticket. Due dates skip holidays and retain the policy revision active when the clock was created. Policy changes apply to new cases only. Rebuild replaces reporting facts from the authoritative clock history. Compare ticket IDs after the queue drains. This uses one UTC business calendar.

### Exclude business date

POST /v1/deadlines/holiday

    {"day":"2027-01-11","reason":"Office closed"}

### Set response targets

POST /v1/deadlines/policy

    {"priority":"30","standard":"240"}

### Rebuild reporting facts

POST /v1/deadlines/rebuild

    {}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Rebuild after introducing a late reply and compare the missed count with the clocks. A calendar change must never revise an already recorded due date.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Separate customer and agent portals. Add tenant calendars, time zones and a private-note review flow.
