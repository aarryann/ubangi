# Ubangi documentation map

The roadmap sequences delivery. The feature register indexes specs and owns
status. Specs own detailed acceptance criteria and test references.

| Record | Purpose |
|---|---|
| [Product context](product-context.md) | Users, scope and principles |
| [Roadmap](roadmap.md) | Milestones, dependencies and exit criteria |
| [Feature register](feature-register.md) | Stable IDs, milestone membership and status |
| [Feature specs](features/README.md) | Behavior, criteria, test seams and evidence links |
| [ADRs](decisions/README.md) | Architectural decisions and trade-offs |
| [Glossary](glossary.md) | Shared domain terms |
| [Architecture](architecture.md) and [design](design/README.md) | Boundaries and technical contracts |
| [Tickets](tickets/README.md) | Local implementation slices |
| [Testing](testing/README.md) | Seams, TDD and planned cycles |
| [Verification](verification/README.md) | Actual results and gaps |
| [Handoff](handoff.md) | Current checkpoint and next action |
| [Templates](templates/README.md) | Starting points for new records |
| [Archive](archive/) | Historical source material |

## Traceability

Product → milestone → feature spec and decisions → ticket → tests and
verification → feature status → milestone exit review → handoff.

Keep criteria in the spec and link to them from tickets and verification.
Use stable IDs. Test at the boundary that proves the behavior and add browser
or host checks for claims that need them. Record results when checks run.
