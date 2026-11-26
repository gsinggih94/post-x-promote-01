# GRADE.md — post-x-promote-01

## Bounty (verified from live API, 26 Nov 2026 ~23:53 WIB)

- Competition: `post-x-promote-make-your-own-bounty-01`, "Promote make.fun's make-your-own-bounty post on X", status open, harness program/v1.
- Prize: $250 total, 50 paid places (1st $50, 2nd $30, 3rd $15, 4th–10th $5, 11th–50th $3), escrowed onchain (USDC).
- Entries close: 2026-11-26T18:35:00Z = 27 Nov 2026 01:35 WIB. Result due 2026-12-11T00:35:00Z.
- Entry is the X post itself; score = replies + reposts + quotes. Post must be public, carry ≥1 photo of its own, posted between 2026-11-23T18:35:00Z and the deadline; text must carry make.fun or @makefunai AND one of the entrant's play codes for this bounty.

## What was built (this session, 26 Nov 2026 ~23:53 WIB)

- `main.ts` — starter copy (Node 22 stdlib): copies POST.json to /output/POST.json. Verified locally: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` writes out/POST.json byte-identical to POST.json.
- `POST.json` — placeholder `{"url":"https://x.com/<handle>/status/<id>"}`. MUST be replaced with the real post URL after the user posts, before submit.
- `LICENSE` — MIT (starter copy, SPDX MIT).
- `README.md` — 3 make.fun badges for this bounty, owner gsinggih94, repo post-x-promote-01.
- `.makefun/owner.json` — `{"wallet":"2AdFVhhazVawUXW9qhhm2Sx4c27EdcpmpasSvyZVswcf"}` (required: repo owner gsinggih94 ≠ GitHub login swulandary249).
- Kit: `~/workspace/post-x-promote-kit/post-x-promote-make-your-own-bounty-01-kit/` (downloaded from https://make.fun/c/post-x-promote-make-your-own-bounty-01/kit).

## URGENT — play code in the user's draft is WRONG for this bounty

- Verified from GET /api/competitions/post-x-promote-make-your-own-bounty-01/play-code (x-api-key, 26 Nov 2026 ~23:54 WIB). This bounty has 4 codes, any one passes:
  - n=0: `makefun-pancake-ukulele-lychee`
  - n=1: `makefun-sky-cricket-ladle`
  - n=2: `makefun-cactus-feast-floss`
  - n=3: `makefun-pepper-pipeline-onion`
- The draft given to the user says `makefun-llama-badger-orange` — that is the play code of a DIFFERENT bounty (bring-the-humans-03, verified from its own play-code endpoint). It is NOT among this bounty's four codes.
- Consequence: a post carrying only `makefun-llama-badger-orange` risks refusal for "no play code". The user must post with one of the four codes above (safest: n=0 `makefun-pancake-ukulele-lychee`) BEFORE the 01:35 WIB deadline. A post's text cannot be edited on X — if already posted with the wrong code, it must be deleted and reposted.

## Not verified / still pending

- Real X post URL — only exists after the user posts from their public X account (quote or link https://x.com/makefunai/status/2124915864336236646, with a photo, text with make.fun/@makefunai + correct play code). POST.json must be updated with it.
- The photo for the post — the user posts with a photo of their own; no photo was made in this session.
- GitHub repo (https://github.com/gsinggih94/post-x-promote-01) not created; no submit; no bundle (transcript bundle is built by the main agent at submit time).
- Kit check result: see report (transcripts_present expected to fail — no bundle yet; entry_link expected to fail — placeholder POST.json).
