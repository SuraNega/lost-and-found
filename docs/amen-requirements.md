# My Reports and My Claims Requirements

**Author:** Amen Sanyii  
**Branch:** `amen`  
**Date:** 29 December 2026

## Purpose

Students need one place to see the lost and found reports they have submitted and the claims they have made. The dashboard is a read-only view of records managed by the other modules, not a second implementation of their operations.

## Functional requirements

### My Reports

1. **Own reports:** Show only reports whose `userId` matches the signed-in user. Include both lost and found reports, including closed reports.
2. **Summary:** Display the number of lost reports and found reports submitted by that user, calculated from the same set of records shown in the list.
3. **Report list:** Show each report's title, type, category, location, date and current status. Display stored values without changing them.
4. **Report details:** When the Lost Items and Found Items modules provide report-detail or edit/close routes, link each report to the appropriate existing route using its `id` and `type`. The dashboard does not implement those operations. Do not show broken links before the routes are available.
5. **Empty state:** If the user has no reports, show zero for both counts and a clear message that no reports have been submitted.

### My Claims

6. **Own claims:** Show only claims whose `userId` matches the signed-in user.
7. **Claim list:** Show the claimed item, obtained using `itemId`, and the current claim status. Claim submission, approval and rejection belong to the Claims module.
8. **Empty state:** If the user has no claims, show a clear message that no claims have been submitted.

## Shared data and dependencies

Use the README field names unchanged: user `id`, `name`, `email`, `role`; report `id`, `type`, `title`, `category`, `description`, `location`, `date`, `status`, `userId`; claim `id`, `itemId`, `userId`, `proof`, `status`.

Both report creation modules use `lost`/`found`, and the categories ID card, Phone, Book, Keys, Bag, Clothing, Wallet and Other. Their current sample dates are ISO dates (YYYY-MM-DD), and they use `sample-user-001` as the sample reporter. Report status values, date meaning and format, ID generation, and route names require team alignment. The dashboard consumes values from the source modules rather than introducing a conflicting schema. Real ownership checks must be enforced by the backend when authentication and persistence are added.

## Baseline scope (29 December)

Implement requirements 1, 2, 3 and 5 only in `client/src/modules/dashboards/`. Use mock data in the agreed field structure, including reports belonging to a second user to demonstrate ownership filtering. The page must be reachable through the existing dashboard route and work on desktop and mobile. No backend, database, real login, claim list, edit/close actions or report-detail routes are required in this baseline. Requirements were agreed with AI assistance.
