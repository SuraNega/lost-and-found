# My Reports: proposed requirements changes

29 December 2026 | Branch `amen`

The original eight requirements remain in [amen-requirements.md](amen-requirements.md).

- R2. Replace report counts with search and filters for type, category, location and the stored report date. Apply them only to the user's reports.
- R5. Show an empty state if the user has no reports. Show a separate message if search or filters return no matches. Remove the zero-count requirement.
- R1 and R3. Group active reports by lost or found. Show closed reports in History. Display the stored title, category, location, date and status.
- R4. Link reports to detail, edit or close routes when the other modules provide them. Do not show broken links or duplicate their operations.
- R6 to R8 remain requirements only.

The current page uses mock records and a demo user ID. It does not authenticate users or enforce ownership on the server.

The shared layout and components are a proposal for team review, separate from the dashboard requirements.

Shared conventions: [contributing](../CONTRIBUTING.md), [data contract](data-contract.md), [design system](design-system.md).
