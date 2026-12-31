# Found Items Module Requirements

**Author:** Matan Workneh  
**Branch:** `matan`  
**Module:** Found Items  
**Date:** 29 December 2026

## 1. Purpose

The Found Items module lets users report items they have found on campus, edit their own reports, and close their own reports after returning the item. These are the approved requirements for the module.

## 2. Scope

### Overall module responsibility

The module covers:

1. Posting a found-item report.
2. Editing an existing found-item report.
3. Closing a found-item report after the item is returned.

### Baseline coding scope

This baseline coding task implements **only the Post Found Item form** in React, using sample data. Editing and closing are documented in this file but are not implemented during the baseline.

## 3. Shared Data Fields

Found-item reports must use the agreed field names for the Lost and Found application. Alternative names such as `name` or `date` must not be introduced. The project `README.md` still documents the old `date` field and needs a separate team-level schema update to document `dateFound` and `createdAt`.

| Field | Meaning for a found-item report |
| --- | --- |
| `id` | Unique identifier for the report |
| `type` | Always `found` |
| `title` | Title of the item; required |
| `category` | Category of the item; required and chosen from the approved list |
| `description` | Description of the item; required |
| `location` | Location where the item was found; required |
| `dateFound` | Actual date the item was found, entered manually by the reporter; required, with today and past dates allowed and future dates rejected |
| `createdAt` | Date and time the report was submitted, generated automatically by the system as an ISO timestamp at submission time; not entered or modifiable by the reporter |
| `status` | Shared lifecycle: `open` when posted, `claimed` after a claim is approved, and `closed` after the item is returned to its owner |
| `userId` | ID of the authenticated reporter who owns the report |

`dateFound` records when the item was found and is entered manually by the reporter. `createdAt` records when the report was submitted and is generated automatically by the system; the reporter cannot enter or modify it.

### Private identifying detail

The private identifying detail field is optional. It must not appear in public listings or search results and must not be exposed through public API responses. Only the finder who posted the report and authorized administrators can view this field; claimants cannot view it. The field is not part of the shared item fields, so its field name and storage approach remain unresolved team decisions.

## 4. Categories

The approved category values are:

- ID card
- Phone
- Book
- Keys
- Bag
- Clothing
- Wallet
- Other

The form must offer only these category values.

## 5. Functional Requirements

### Posting a found-item report

1. **Submit a report:** Users can submit found-item reports.
2. **Required fields:** Item title, category, description, found location, and `dateFound` are required. A submission with any required field missing must be rejected, no report may be created, and the form must show clear validation feedback.
3. **Category values:** The report category must be chosen from the approved category list in Section 4.
4. **Date found validation:** The `dateFound` field means the actual date the item was found. Today and past dates are allowed. A future date must be rejected with clear validation feedback, and no report may be created.
5. **Automatic fields:** On a valid submission, the system automatically assigns `type = "found"`, `status = "open"`, and `createdAt` as an ISO timestamp generated at submission time. The reporter cannot enter or modify `createdAt`.
6. **Reporter association:** The report is associated with the authenticated reporter through `userId`.
7. **Private identifying detail:** The reporter may provide an optional private identifying detail. Leaving it empty must not block a valid submission. The private detail must not be exposed in public listings or search results or through public API responses. Only the finder who posted the report and authorized administrators can view the private detail; claimants cannot view it.
8. **Submission confirmation:** After a successful submission, the page displays a successful submission confirmation.

### Editing a found-item report

9. **Edit own report:** Reporters can edit their own reports unless the report is `closed`. A closed report cannot be edited; the attempt must be rejected with an appropriate message, and the report must remain unchanged with status `closed`. Edited reports must satisfy the same validation rules as newly created reports: required fields cannot be empty, and future `dateFound` dates are not allowed. If validation fails, the edit must be rejected, an appropriate error must be displayed, and the original report must remain unchanged.
10. **Protect other users' reports:** Users cannot edit other people's reports, and another user's report must remain unchanged.

### Closing a found-item report

11. **Close own report:** Reporters can close their own reports after returning the item. A closed report cannot be closed again; the attempt must be rejected with an appropriate message, and the report's status must remain `closed`.
12. **Closed status:** Closing a report changes its `status` to `closed`.
13. **Protect other users' reports:** Users cannot close other people's reports, and another user's report must not be changed to `closed`.

### Status lifecycle

14. **Status lifecycle:** The module uses the shared team statuses `open`, `claimed`, and `closed`. A newly posted found-item report starts as `open`. After a claim is approved, its status becomes `claimed`. After the item is returned to its owner, its status becomes `closed`.

## 6. Baseline Coding Scope

For the baseline coding task:

- Implement only the **Post Found Item form** described by requirements 1–8.
- Build the form in `client/src/modules/found-items/` using React, Vite, and sample data.
- Capture item title, category, description, found location, `dateFound`, and the optional private identifying detail.
- Provide the approved category choices.
- Reject missing required fields and future `dateFound` dates with clear feedback.
- On a valid submission, create a sample report using the agreed field names, with `type = "found"`, `status = "open"`, the entered `dateFound`, a system-generated ISO `createdAt`, and a sample authenticated reporter's ID as `userId`.
- Do not add a form input for `createdAt`; it is generated automatically on valid submission.
- Display a successful submission confirmation.
- Keep the private identifying detail out of any public report display.
- Do not implement editing or closing controls, pages, or actions during the baseline.
- Do not implement authentication, a backend, or a database for the baseline. A sample reporter ID stands in for the authenticated user.
- Do not change agreed field names, other modules, or the shared application routes.

Sample report structure:

```js
{
  id: "FR-0001",
  type: "found",
  title: "...",
  category: "...",
  description: "...",
  location: "...",
  dateFound: "YYYY-MM-DD",
  createdAt: "YYYY-MM-DDTHH:mm:ss.sssZ",
  status: "open",
  userId: "sample-user-001",
}
```

## 7. Unresolved Team Alignment Decisions

The following decisions are not defined by the approved requirements or the current repository. They must be agreed with the team before becoming project-wide rules.

- **Private detail field name and storage:** The optional private identifying detail has no shared field name. The team must agree on its field name or storage approach and how the backend will prevent it from appearing in public listings and search results.
- **Shared schema documentation:** The project `README.md` still documents the old `date` field. The team must update the shared schema to document `dateFound` and `createdAt` consistently before integration.
- **`id` generation:** No rule exists for generating report IDs. Sample IDs may be used for the baseline; the team must agree on the real convention when persistence is added.
- **Authentication and ownership enforcement:** The Users module and login are not implemented yet. The baseline uses a sample reporter ID. The team must agree how authentication supplies `userId` and how edit and close permissions are enforced outside the UI.
- **Edit and close details:** Which fields may be edited, whether closing requires confirmation, and what happens after closing beyond the required `closed` status and restrictions remain unresolved. These implementation decisions must be agreed before the Edit and Close features are implemented.

## 8. Baseline Acceptance Checks

The Post Found Item form is ready for the baseline when:

- It is reachable from the existing Found Items navigation link.
- The category field offers exactly the eight approved categories.
- Submitting with any required field empty is rejected with clear feedback, and no report is created.
- A future `dateFound` is rejected with clear feedback, and no report is created.
- Today and past `dateFound` values are accepted.
- The form provides no input to manually enter or modify `createdAt`.
- Leaving the optional private identifying detail empty does not block submission.
- A valid submission creates a sample report with `type = "found"`, `status = "open"`, the sample reporter's `userId`, the entered `dateFound`, and a system-generated ISO `createdAt`, then shows a successful submission confirmation.
- Any displayed sample report does not expose the private identifying detail.
- No edit or close controls are implemented in the baseline.
