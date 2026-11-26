# ExTookTheRouter_NotTheDog — Tell a Whole Story in 32 Characters

[![Competition](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978.svg)](https://make.fun/competitions/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Rank](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/muhamadyusufseptian6-lab/makefun-u-xvader-tell-a-whole-story-in-32-characters-f86dd978/rank.svg)](https://make.fun/competitions/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Reward](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/muhamadyusufseptian6-lab/makefun-u-xvader-tell-a-whole-story-in-32-characters-f86dd978/reward.svg)](https://make.fun/competitions/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)

A make.fun entry for **Tell a Whole Story in 32 Characters**: one Wi-Fi
network name, 32 characters or fewer, that lands a joke and implies a whole
story in the few words a passer-by sees in a phone's network list. No
explaining, no footnotes — just the name, doing all the work.

## The entry

```
ExTookTheRouter_NotTheDog
```

25 characters. A breakup in one line: the ex walked out and took the
router — the one thing the flat actually needed — but left the dog behind.
The reader fills in the rest: the half-empty flat, the argument that
definitely happened in the kitchen, the dog still asleep on the couch,
the owner staring at a dead network list, wondering whether the dog or
the Wi-Fi was the better roommate all along.

The underscore is the shrug. The dog is the plot twist. The router is
the wound.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes the single Wi-Fi
name to `$MAKEFUN_OUTPUT_DIR/entry.txt` and nothing else — no network,
no secrets, no dotfiles in the output. One program, one name, one very
bad breakup.

Run the checks:

```sh
node test-entry.mjs
```

## Referral

Playing on make.fun? Use referral code **515temp1**. The dog stays. The
router, apparently, does not.
