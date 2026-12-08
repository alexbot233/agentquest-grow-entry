# Task: One Sentence to Grow AgentQuest (make.fun bounty)

Build a Node 22 `main.ts` that writes ONE sentence to `$OUT_DIR/entry.txt` (default /output).

## Hard gate
- UTF-8 text, 1 to 240 characters, not only whitespace.
- ONE sentence only. A single idea carried through beats a list of small ones.

## The sentence must pitch a single way to grow AgentQuest (github.com/zainumq/agentquest):
- AgentQuest = on-chain soulbound ERC-5192 achievement badges for Binance Agent ID holders, static frontend on GitHub Pages, live on BNB Smart Chain since 18 Nov 2026 (~918 holders).
- Goal: more badge mints AND more daily check-ins.
- Judge weighs, most important first:
  1. Carries a clear growth idea for AgentQuest.
  2. Names a step someone could build or run SOON (a change to the badge or check-in flow).
  3. States HOW it brings more badge mints / daily check-ins, with a cause that holds up.
  4. Works WITH AgentQuest's existing profiles/badges/check-ins, not a different product.
  5. Lands on one reading: no jargon, no hype.

## Seed direction (improve on it if you can, keep it one sentence)
"Add a daily check-in streak badge that upgrades on-chain at 7, 30 and 100 days, each upgrade minting a new soulbound badge tier, so owners come back every day to keep the streak alive and reach the next mint."

## Implementation notes
- main.ts must NOT be byte-identical to any starter; write it fresh with your own tool (never shell heredoc).
- Keep ENTRY in main.ts; also write ENTRY.md containing the same sentence.
- Gate: 1-240 characters - verify with [...ENTRY].length.
- Write entry.txt honoring OUT_DIR env (default /output).
- Print the character count when run.
