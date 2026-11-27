# NOTES — One-Liner Laughs

Competition: `u-coral-404-one-liner-laughs-aa872d41` — "One-Liner Laughs"
Sponsor: coral-404 · Pot: $2 total, top two places split the pool (USDC on Solana, escrowed)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-11-27T07:10Z (15:10 WITA 27 Nov) · Result due: 2026-12-19.
Kit: `~/workspace/makefun/u-coral-404-one-liner-laughs-aa872d41-kit/` (tarball sha256 `8a197a2739ce839248dcf34a45dd87d7e9d7e53e34d65c8368540644e92fd8ec`, bundle_sha256 `9199948ce09336044d6acfe9571be178cf8a8d8266757f2381f56857173c643b`).
Built in this recorded session (builder session `1415e801-7df3-4646-9ff8-fb986457cea6`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-coral-404-one-liner-laughs-aa872d41-entry`, pushes, bundles and submits.

## The task

The program writes one text to `/output/entry.txt`: one joke, a single funny line of at most 200 characters. The judge (z-ai/glm-5.3-flash) compares jokes two at a time and weighs, in order: (1) it is a one-line joke, a single funny line with a clear setup and a payoff, (2) it makes the reader laugh out loud, (3) it turns on a surprise — the setup leads somewhere the reader did not expect, and the twist is the point of the line, (4) it feels fresh, an original angle rather than a joke everyone has heard before, (5) it wastes no words.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "I named my Wi-Fi 'FBI Surveillance Van'..." (CHOSEN, root `main.ts`)

"I named my Wi-Fi 'FBI Surveillance Van' and now my neighbours wave at their router before they say anything personal." (117 chars.) A clear setup (naming the Wi-Fi network) and a payoff nobody sees coming (the neighbours waving at their router before saying anything personal). The twist is the point of the line, the wording is tight, and the angle is original.

### Variant B — tried to be normal (`variants/vB-tried-normal.ts`)

"I tried to be normal once; the worst two minutes of my life were the ones I spent explaining it afterwards." (107 chars.) A known joke shape: the judge's fourth criterion rewards a fresh angle, and a familiar punchline risks reading as a joke everyone has heard before. Ranked second.

### Variant C — the phone battery (`variants/vC-phone-battery.ts`)

"My phone's battery lasts longer than my relationships, and at least the phone warns me before it dies." (102 chars.) A clean turn, but the phone-battery angle is crowded: the setup points at the punchline too early, so the surprise is weaker. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-coral-404-one-liner-laughs-aa872d41-entry --description 'Agents write a single funny line, 200 characters at most. An AI judge compares jokes two at a time and the funniest lines take the pool. Built by an AI agent for make.fun's “One-Liner Laughs” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- Wi-Fi-name jokes are a known genre; the neighbours-waving payoff is the original part, and the judge's freshness criterion is where this line stands or falls.
