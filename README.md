# cro-agent-skills

[![test](https://github.com/JhoanT4455/cro-agent-skills/actions/workflows/test.yml/badge.svg)](https://github.com/JhoanT4455/cro-agent-skills/actions/workflows/test.yml)

Eight skills for AI agents that work on online stores. They are instructions in plain text, for Claude Code and other agents that read `SKILL.md` files.

| Skill | What the agent does |
|---|---|
| [store-review](skills/store-review/SKILL.md) | Finds what stops a visitor from buying, with proof |
| [customer-words](skills/customer-words/SKILL.md) | Finds doubts and exact words in reviews |
| [test-card](skills/test-card/SKILL.md) | Turns an idea into a complete test |
| [variant-check](skills/variant-check/SKILL.md) | Checks a version and answers GO or NO GO |
| [launch-watch](skills/launch-watch/SKILL.md) | Looks for damage in the first 48 hours |
| [read-result](skills/read-result/SKILL.md) | Gives one decision with its uncertainty |
| [easy-words](skills/easy-words/SKILL.md) | Makes text clear without changing facts |
| [safe-agent](skills/safe-agent/SKILL.md) | Sets limits for an agent that talks to customers |

## Also on Agensi

Three more skills are free on Agensi, a marketplace for agent skills.

| Skill | What it does |
|---|---|
| [Store Page Check](https://www.agensi.io/skills/store-page-check-go-or-no-go-before-launch) | Is the page ready for visitors? It answers GO, NO GO or NOT PROVEN, with proof and three fixes. |
| [Ad Promise Check](https://www.agensi.io/skills/ad-promise-check-does-your-landing-page-keep-it) | Does the page keep what the ad says? It compares every price, code, date and claim. |
| [Buyer Words](https://www.agensi.io/skills/buyer-words-customer-reviews-to-product-page-text) | Turns customer reviews into product page text. Every line points to real reviews. |

## Install

Copy one folder from `skills/` to `.claude/skills/` in your project. Then ask in normal words: "Check this version before we start the test."

## Three ideas in all of them

1. **Numbers come from scripts.** The agent does not calculate in its head. [ab-test-math](https://github.com/JhoanT4455/ab-test-math), [cro-toolkit](https://github.com/JhoanT4455/cro-toolkit) and [launch-guard](https://github.com/JhoanT4455/launch-guard) do it.
2. **A finding needs proof.** A screenshot, a quote or a number.
3. **A person decides.** The agent never buys, sends, publishes or turns a test on.

## Limits

The tests check the format of every skill. They do not check the quality of an answer. Read what the agent writes.
