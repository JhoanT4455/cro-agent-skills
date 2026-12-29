---
name: variant-check
description: Checks a finished A/B test version before visitors see it and answers GO or NO GO with proof. Use before the start of a test or after every change to its code.
---

# Variant check

Try to break the new version. A check without proof did not happen.

## Steps

1. Read the test card. Without it you cannot know what is right.
2. Open both versions in Chrome, Firefox and Safari, on phone and desktop.
3. Version A must be exactly the page of today.
4. Go through the list below and save one proof for each line.
5. Fix nothing while you check. Write a bug report with steps that can be repeated.
6. After a fix, run the full list again.

## List

- No flicker on a slow connection
- Every variant reaches the cart with the right size, quantity and price
- Sold out and sale states
- Sticky button, cart drawer and quick add
- Longest text, other languages, large text size
- Keyboard, focus and names for screen readers
- Nothing is tracked before consent
- The exposure is counted once, in both versions, at the same moment
- Back, reload and page changes without a reload
- No new errors in the console

## Answer

First line: GO or NO GO. Then what was checked, what failed, and what you did not check. A wrong product or price in the cart is always NO GO.
