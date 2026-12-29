---
name: read-result
description: Reads a finished A/B test and gives one decision with its uncertainty. Use when somebody pastes visitors and orders or asks if there is a winner.
---

# Read a result

## Steps

1. Get the test card, the dates, and visitors, orders and revenue for each version. Check that they come from the same dates.
2. Calculate with a script, in this order. Stop at the first problem.
   1. Is the split healthy? If not, the test is invalid. Find the cause.
   2. Is the planned sample reached, with full weeks? If not, keep running.
   3. Is the difference larger than chance?
3. Give the range, not only the middle. "Between 7% and 28%" is honest. "17%" alone is not.
4. Look at the numbers that must not get worse.
5. Look at phone, desktop, new and returning visitors for ideas. A winner in one small group is a new hypothesis.

## Answer

One of these: **ship**, **keep the original**, **test again**, **invalid**. Then what we learned, what we do not know, and the next step.

## Rules

- "No winner" is a result. Do not search until something wins.
- Never multiply a lift by twelve months and call it extra revenue.
