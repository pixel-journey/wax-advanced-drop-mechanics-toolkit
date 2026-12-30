# Attempt 99 stays at the soft cap. Attempt 100 jumps to 1.

The soft line is `min(base + failures * increase, maxPity)`. With this config that cap is `0.5`. Hard pity is checked after the cap, and it returns `1` when failures are at least `hardPityAt`.

| Call | Result |
| --- | --- |
| attempt `99`, hard pity at `100` | `0.5` |
| attempt `100`, hard pity at `100` | `1` |
| chance `0.8` plus bonus `0.3` | `1`, not `1.1` |
| chance `0.2` plus bonus `-0.5` | `0` |
| allowance used `4` of `5` | `1` left |
| allowance used `5` of `5` | `0` |

The jump to `1` is above the soft cap. A bonus that would pass `1`, or fall below `0`, is clamped per tier. Using the last unit of allowance leaves nothing. This file does not call a drop contract.
