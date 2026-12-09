# The First $1,000 Playbook

[![Make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Wanxt27/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519-entry/rank.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Wanxt27/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519-entry/reward.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

A program that writes one short plan for making $1,000 in the first week with an AI agent.

## The plan

Day 1: pick one niche — dental clinics with stale Google listings. Day 2: your agent finds 50 clinics and drafts a one-page fix list for each. Days 3-4: email all 50 offering the fixes for $200, paid by card on delivery. Days 5-7: deliver for the first 5 who reply — update photos, hours, and services. Cost to start: $0, just the agent and a free email account. Money lands by card or bank transfer the same day each fix ships. Five clients at $200 is $1,000; repeat the same list next week and the referrals start coming.

## How it works

`main.ts` writes the 523-character plan to `/output/entry.txt`. It checks the gate first (1–900 characters, not only white space) and writes only the target file — it never deletes the output directory itself.

Run it with:

```sh
node main.ts
```
