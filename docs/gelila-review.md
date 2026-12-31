# Claims baseline review

Reviewer: Amen  
Reviewed: 30 December 2026  
Rechecked: 31 December 2026

Scope: [Gelila's requirements](https://github.com/SuraNega/lost-and-found/blob/gelila/docs/gelila-requirements.md) and [submit-claim form](https://github.com/SuraNega/lost-and-found/blob/gelila/client/src/modules/claims/index.jsx).

## Defects to address

| Type | Requirement | Finding | Expected behaviour |
| --- | --- | --- | --- |
| Requirement | 8–11 | The requirements do not specify what happens to pending claims if a finder closes an item before deciding on them. | Define whether pending claims are rejected or otherwise resolved when a report is closed. |
| Code | 6 | After submitting a claim, navigating away from the form and returning allows the same student to claim the same item again. The claim is held only in component state. | A student cannot submit another claim for the same item. |
| Code | 1 | An open item with `type: "lost"` can be claimed. The eligibility check only tests status and ownership. | Only an open found-item report belonging to another student can be claimed. |

The two code defects were reproduced using isolated React DOM tests. The lost-item test used an alternate mock fixture without modifying the branch.

## Resolved requirement concern

The initial review identified a possible mismatch between requirement 9 (`claimed`) and the found-item lifecycle. [Matan's current requirements](https://github.com/SuraNega/lost-and-found/blob/matan/docs/matan-requirements.md) now explicitly define `open → claimed → closed`. No change to Gelila's requirement 9 is necessary for this concern; the shared status convention should be carried through when the branches are integrated.

## Checks that passed

- The frontend builds.
- Empty or whitespace-only proof is rejected.
- Valid proof creates a pending claim and shows confirmation.
- A student cannot claim their own item.
- A closed item cannot be claimed.

Review covers the baseline submit-claim form with sample data, not the future approval/rejection implementation or authentication. The three outstanding defects need to be addressed and rechecked before approval. No source code was changed by the reviewer.
