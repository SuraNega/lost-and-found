# Proposed shared data contract

The [README](../README.md) defines the field names. Keep those names across modules.

| Record | Fields |
| --- | --- |
| User | `id`, `name`, `email`, `role` |
| Report | `id`, `type`, `title`, `category`, `description`, `location`, `date`, `status`, `userId` |
| Claim | `id`, `itemId`, `userId`, `proof`, `status` |

## Report conventions

- Use `lost` or `found` for `type`. The dashboard groups reports by this field.
- Keep identifiers stable and unique. Reports reference their owner through `userId`; claims reference reports through `itemId`. The demo user is `sample-user-001`.
- Proposed categories: ID card, Phone, Book, Keys, Bag, Clothing, Wallet and Other.
- Store dates as ISO `YYYY-MM-DD`. Agree whether `date` means occurrence or submission before integration.
- Store the location as readable text. A structured campus address or coordinates would require an agreed schema change.
- The current dashboard shows `closed` reports in History and other statuses in My Reports. Agree on a shared status list and transitions; `open` and `closed` are the current common values.

## Responsibilities

The Lost Items and Found Items modules create, edit and close reports. The Claims module creates and manages claims. My Reports and My Claims read those records. The dashboard does not duplicate their operations.

Agree on report-detail routes and claim status values before connecting modules. In the prototype, the dashboard filters mock records by a demo user ID. When authentication and persistent storage are added, the server must enforce ownership for every read and write. A client-side filter is not access control.
