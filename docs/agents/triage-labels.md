# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those
roles to the actual label strings used in this repo's issue tracker.

| Label in mattpocock/skills | Label in our tracker | Meaning                                  |
| -------------------------- | -------------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage`       | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info`         | Waiting on reporter for more information |
| `ready-for-agent`          | `ready-for-agent`    | Fully specified, ready for an AFK agent  |
| `ready-for-human`          | `ready-for-human`    | Requires human implementation            |
| `wontfix`                  | `wontfix`            | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the
corresponding label string from this table.

## Workflow labels

These follow the same conventions as the `omo` repo:

- **`spec`**: specs/PRDs from `/to-spec`. A spec is not claimable work: it
  carries `spec` and `ai-created` and never a triage label — in particular,
  never `ready-for-agent`.
- **`ticket`**: implementation tickets from `/to-tickets`. They carry `ticket`,
  `ai-created`, and `ready-for-agent` (unless instructed otherwise).
- **`ai-created`**: applied to every tracker item an agent writes (`/to-spec`,
  `/to-tickets`), so agent-created items are distinguishable from human-written
  ones. No AI-source footer is added to the body: the skills run interactively
  in the developer's identity.
- **`wayfinder:*`** (`map`, `research`, `prototype`, `grilling`, `task`): map
  and child-ticket labels for `/wayfinder`. Wayfinder items carry only their
  `wayfinder:<type>` label, never a triage label.
