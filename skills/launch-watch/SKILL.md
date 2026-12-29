---
name: launch-watch
description: Looks for damage in the first 48 hours of an A/B test without naming a winner. Use after a test starts or when a number suddenly changes.
---

# Launch watch

The question is only: does the new version break something?

## Steps

1. Check at 1, 24 and 48 hours.
2. Are there visitors in both versions? Is the split healthy? Calculate it with a script.
3. Compare add to cart and started checkouts. With fewer than 500 visitors in a version, answer WAIT.
4. Compare script errors and loading time.
5. Look at one real session of each version on a phone, without personal data.

## Answer

- **OK:** what you checked, with the time.
- **WAIT:** what is missing and when you look again.
- **STOP:** what broke, proof, and who can turn the test off. A person turns it off.

## Rules

- Never write that a version is winning. Not even as a joke.
- An early difference is not a reason to stop or to extend.
