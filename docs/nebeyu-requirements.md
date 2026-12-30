# Lost Items Module - Requirements
**Author:** Nebeyu Essayas  
**Date:** December 28, 2026  
**Module:** Lost Items - Post, edit and close a lost-item report  
**Small Task:** Post-lost-item form

## Functional Requirements

### FR1: Post a Lost Item Report
**Description:** Users must be able to submit a new lost item report with all required information.

**Input Fields:**
- Title (required, text, max 100 characters)
- Category (required, dropdown: ID card, Phone, Book, Keys, Bag, Clothing, Wallet, Other)
- Description (required, text area, max 500 characters)
- Location (required, text, where the item was lost)
- Date (required, date picker, when the item was lost)

**Validation Rules:**
- All required fields must be filled
- Title cannot be empty or only whitespace
- Description must be at least 10 characters
- Date cannot be in the future
- Date cannot be more than 90 days in the past

**Success Criteria:**
- Form displays all required fields clearly
- Validation messages show for invalid inputs
- On successful submission, user sees confirmation message on the same page
- Submitted item has status set to "open" by default
- System records userId of the person who submitted the report

### FR2: View My Lost Item Reports
**Description:** This feature is handled by the Dashboards module (see Amen's "My Reports" page). Lost Items module only creates reports; viewing the list is out of scope for this module.

**Note:** The Dashboards module will display lost item reports submitted by the user.

### FR3: Edit a Lost Item Report
**Description:** Users must be able to edit their own lost item reports.

**Editable Fields:**
- Title
- Category
- Description
- Location
- Date lost

**Business Rules:**
- Only the user who created the report can edit it
- Cannot edit a report that is marked as "closed"
- All validation rules from FR1 apply

**Success Criteria:**
- Edit form pre-fills with current data
- Changes are saved when user submits
- User sees confirmation message after successful edit

### FR4: Close a Lost Item Report
**Description:** Users must be able to close their lost item reports when the item is found or no longer needed.

**Business Rules:**
- Only the report owner can close their report
- Once closed, the report cannot be reopened
- Closed reports remain visible in "My Reports" but are marked as closed

**User Actions:**
- User clicks "Close Report" button
- System shows confirmation dialog: "Are you sure you want to close this report? This cannot be undone."
- On confirmation, status changes to "closed"

**Success Criteria:**
- Status updates to "closed"
- User sees confirmation message
- Report shows "closed" badge/indicator
- Edit and Close buttons are disabled for closed reports

### FR5: Form Usability
**Description:** The post-lost-item form must be accessible and easy to use.

**Requirements:**
- Each field has a visible label describing what to enter
- Placeholder text provides examples (e.g., "e.g., Black Leather Wallet")
- Error messages appear directly below the relevant field
- Submit button is positioned at the bottom of the form
- Cancel/Reset button to clear the form is placed next to the submit button
- Form layout adapts to screen width (responsive design)

## Non-Functional Requirements

### NFR1: Performance
- Form submission completes within 2 seconds (measured on a 10 Mbps connection with 50ms latency)
- Form loads within 1 second (measured on a 10 Mbps connection with 50ms latency)

### NFR2: Validation Feedback
- Validation errors display immediately after user leaves a field (on blur)
- Error messages are specific and helpful (not just "Invalid input")

### NFR3: Data Consistency
- Use exact field names from shared specification: `id`, `type`, `title`, `category`, `description`, `location`, `date`, `datePosted`, `status`, `userId`
- Type field must be set to `"lost"` for all lost items
- The `datePosted` field is automatically set by the system when the report is created

### NFR4: Browser Compatibility
- Works on Chrome, Firefox, Safari (latest versions)

## Test Cases

### TC1: Submit Valid Lost Item Report
**Steps:**
1. Navigate to "Report Lost Item" page
2. Fill in all required fields with valid data
3. Click Submit

**Expected Result:** 
- Success message displays
- Item appears in "My Reports"
- Item has status "open"

### TC2: Submit with Missing Required Fields
**Steps:**
1. Navigate to "Report Lost Item" page
2. Leave Title field empty
3. Click Submit

**Expected Result:**
- Error message: "Title is required"
- Form does not submit

### TC3: Submit with Invalid Date (Future)
**Steps:**
1. Fill in all fields
2. Set date to tomorrow
3. Click Submit

**Expected Result:**
- Error message: "Date cannot be in the future"
- Form does not submit

### TC4: Edit Existing Report
**Steps:**
1. Go to "My Reports"
2. Click Edit on an open report
3. Change description
4. Click Save

**Expected Result:**
- Changes are saved
- Updated description shows in report list

### TC5: Close a Report
**Steps:**
1. Go to "My Reports"
2. Click "Close Report" on an open item
3. Confirm in dialog

**Expected Result:**
- Status changes to "closed"
- Edit and Close buttons are disabled

### TC6: Try to Edit Closed Report
**Steps:**
1. Try to click Edit on a closed report

**Expected Result:**
- Edit button is disabled or not visible

## Data Model

```javascript
{
  id: "uuid-string",
  type: "lost",
  title: "Black Leather Wallet",
  category: "Wallet",
  description: "Black leather wallet with student ID inside",
  location: "Library 2nd floor",
  date: "2026-12-27", // Date the item was lost
  datePosted: "2026-12-28", // Date the report was created (set by system)
  status: "open", // "open" | "closed" (status values from shared specification)
  userId: "user-uuid"
}
```

**Status Field Values:**
- `"open"` - Report is active and item has not been found (set automatically when report is created)
- `"closed"` - Report owner has closed the report (set by user action in FR4)

## UI/UX Notes

- Use a clean, simple form layout
- Group related fields together
- Use date picker component for date selection
- Use dropdown for category selection
- Show character count for description field
- Provide clear visual feedback for validation errors
- Use consistent styling with the rest of the app

## Dependencies

- React for frontend
- Form state management (React hooks)
- Date picker library (or HTML5 date input)
- Sample data for development (no backend required this week)

## Out of Scope (This Week)

- Image upload for lost items
- Real-time notifications
- Database integration (use sample data)
- Email notifications
- Search functionality (handled by Search module)
- Claim management (handled by Claims module)
