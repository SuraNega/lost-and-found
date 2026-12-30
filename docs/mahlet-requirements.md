# Search Module Requirements

**Author:** Mahlet Addisu  
**Branch:** `mahlet`  
**Module:** Search and Matching (Cycle 1: Core MVP)  
**Date:** 28 December 2026

## 1. Purpose

Students and admins need an easy way to find lost and found item reports without scrolling through every post. This module lets users search items by **category**, **location**, and **date** (the day the item was lost or found).

## 2. Shared Data Fields

This module uses the shared item fields from the project `README.md`:

- `id` — unique item ID
- `type` — `lost` or `found`
- `title` — short name of the item
- `category` — chosen from a fixed (hardcoded) list, such as ID card, Phone, Book, Keys, Bag, Clothing, Wallet, Other
- `description` — short details about the item
- `location` — free text describing where the item was lost or found
- `date` — the day the item was lost or found, in `DD-MM-YYYY` format
- `status` — chosen from a fixed (hardcoded) list, such as `open`, `claimed`, `closed`
- `userId` — ID of the user who posted the report

## 3. Requirements

1. **View all items by default:** When the search page opens, show the list of available items so users can see items right away.
2. **Filter by category:** Users can pick a category from the fixed list to show only items in that category. Users can also leave it on "All" to see every category.
3. **Filter by location:** Users can type a location in a text box. The filter ignores uppercase and lowercase letters, ignores extra spaces at the start or end, and matches part of the text (for example, typing `lib` matches `Main Library`).
4. **Filter by date (using a date picker):** Users can use a date picker to filter items by the day the item was lost or found. Users can pick one single date or a date range (from–to).
5. **Filter by item type:** Users can filter results by `lost`, `found`, or both.
6. **Filter by status:** Users can filter results by item status from the fixed list.
7. **Combine filters:** Users can use one filter alone or combine any filters together (category, location, date, item type, and status). Only items that match all selected filters are shown.
8. **Show result details:** Each item in the results shows its `title`, `type`, `category`, `location`, `date`, `status`, and `description`.
9. **No results message:** If no items match the filters, show a clear message like `"No items found"` instead of an empty screen.
10. **Clear filters:** Users can click a "Clear" button to remove all filters and show the full list of items again.

## 4. Scope Notes

### Included in this week's small coding task (baseline)
- Build only **search by category** using sample data in `client/src/modules/search`.
- No backend or database is needed this week.

### Not included in Cycle 1 (Cycle 2 or excluded)
- Sorting search results (Cycle 2)
- Advanced search-input validation (Cycle 2)
- Suggested matches between lost and found reports (Cycle 2, if time allows)

## 5. Open Team Notes

- Confirm whether `closed` items should be shown or hidden by default when the page first loads.
- Confirm with the team whether to add a `createdAt` field (date and time the report was submitted) alongside `date` (the day the item was lost or found), as suggested during review.
