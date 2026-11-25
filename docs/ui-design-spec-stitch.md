# UI/UX Design Specification & Stitch Prompt Guide
## Project: Temple Management Platform (Member App & Admin Dashboard)

> **Instructions for Stitch:**  
> Use the detailed design system and screen-by-screen prompts below to generate the complete UI design for both the **Member Web Application (PWA / Mobile-first)** and the **Admin Management Dashboard (Desktop-optimized)**.

---

## 🎨 1. Global Visual Identity & Design System

### 1.1 Brand & Aesthetics
- **Theme:** Traditional Indian spiritual elegance blended with modern, clean, and accessible UI.
- **Vibe:** Reverent, trustworthy, tranquil, community-oriented, and simple for users of all age groups.
- **Color Palette:**
  - **Primary (Sacred Saffron / Deep Ochre):** `#D96B27` / `#C85A17` (Buttons, highlights, active states)
  - **Secondary (Temple Maroon / Kumkum Red):** `#8B1E1E` (Headers, brand accents, badges)
  - **Accent / Auspicious Gold:** `#E5A93C` / `#F3C05C` (Borders, icons, subtle glow)
  - **Backgrounds:**
    - Light / Cream Canvas: `#FAF7F2` (Warm sacred sandalwood/parchment tone)
    - Surface Card White: `#FFFFFF`
    - Soft Sand / Border: `#EFE6D8`
  - **Status Colors:**
    - `Paid / Approved` (Success Green): `#1B7F48`
    - `Pending Verification` (Warm Amber): `#C27803`
    - `Rejected / Cancelled` (Soft Crimson): `#C53030`
    - `Fraud Flag / Red Border` (Prominent Alert Red): `#DC2626` (thick solid red outline on member profile)
- **Typography:**
  - Headings: Serif with traditional dignity (e.g., *Cinzel*, *Rozha One*, or *Playfair Display*).
  - Body & Numbers: Clean, highly legible Sans-Serif (e.g., *Inter*, *Outfit*, or *Noto Sans*).
- **Component Styling:**
  - Subtle Indian jali/mandala or curved arch motifs in hero headers.
  - Soft card elevations with warm shadows (`rgba(139, 30, 30, 0.06)`).
  - Rounded pill badges for statuses.

---

## 📱 PART 1: MEMBER WEB APPLICATION (`apps/client`)
*Layout: Mobile-first responsive design (optimized for 390px to 430px smartphone screens, scaling smoothly to tablet/desktop).*

---

### Screen M-1: Darshan Landing Feed (Home Screen)
- **Header:**
  - Temple name & emblem/icon with warm maroon gradient background.
  - Quick action icons: Notifications Bell (with unread badge counter) and Profile Avatar.
- **Hero Section — Nearest Upcoming Event:**
  - Prominent banner showing the single closest upcoming temple event (e.g., *"Maha Shivaratri 2026"*).
  - Event cover image, countdown/date-time badge, location/mandapam tag.
  - Action Button: `"View Details & Kanikai"` (Saffron pill button).
- **Cancelled Event Notice (Conditional):**
  - If an event was recently cancelled by admin, display an amber/red banner: *"Notice: [Event Name] has been cancelled. (All contributions preserved)"* with a *"Cancelled"* badge (persists for 24 hours).
- **Section 2 — Important Temple Announcements:**
  - Carousel or card feed of admin broadcast notifications.
  - Read/unread visual distinction.
- **Section 3 — Daily Karyakrams (Daily Pooja Schedule):**
  - Tabbed or accordion list of today’s rituals:
    - *Suprabhatham (05:30 AM)*
    - *Morning Abhishekam (07:00 AM)*
    - *Uchikalam Pooja (12:00 PM)*
    - *Sayaratchai / Evening Aarti (06:30 PM)*
    - *Ardha Jama Pooja & Temple Closing (08:30 PM)*
  - Temple opening & closing hours pill banner (*"Open Today: 05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM"*).
- **Bottom Navigation Bar:**
  - 4 Navigation items: `Darshan` (Home), `Events`, `Gallery`, `My Profile`.

---

### Screen M-2: Member Authentication & Registration

#### 1. Registration Screen
- Warm, welcoming illustration or temple spire silhouette.
- Form Fields:
  - Full Name (Text input)
  - Mobile Number (10-digit number with `+91` prefix)
  - Email Address (Input with explanatory subtitle: *"Immutable once registered"*)
  - Residential Address (Multi-line text area)
  - Profile Photo Upload (Circular dropzone with camera icon)
  - Password & Confirm Password (Password fields with eye toggle)
- Checkbox: *"I confirm my details are accurate."*
- Primary CTA: `"Create Member Account"` (Full-width Saffron button).
- Footer Link: *"Already have an account? Sign In"*.

#### 2. Email Verification Pending Screen
- Illustration: Email envelope with a golden temple seal.
- Title: *"Verify Your Email"*
- Description: *"We've sent a verification link to your email address. Please click the link to activate your member access."*
- Actions: `"Resend Verification Email"` and `"Back to Login"`.

#### 3. Login Screen
- Form Fields: Email Address, Password.
- Options: *"Forgot Password?"* text link.
- Primary CTA: `"Sign In to Temple Portal"`.

---

### Screen M-3: Event Discovery & Event Details

#### 1. Events List Screen
- Segmented Control / Filter tabs: `Upcoming Events` | `Past Events`.
- Event Card components:
  - Thumbnail image with rounded corners.
  - Date & Time badge (e.g., *"OCT 15, 2026 • 09:00 AM"*).
  - Event Title & short excerpt.
  - Kanikai Tag: *"Kanikai Open"* (Green) or *"Pooja Only"* (Neutral).
  - Status Tag: *"Cancelled"* badge if cancelled.

#### 2. Event Details Modal / Screen
- Large hero image carousel of the event.
- Title, full rich-text description, pooja timings, priests performing rituals.
- If `isContributionRequired` is true:
  - Sticky bottom banner: *"Support this event with your customary Kanikai"* with a prominent CTA: `"Contribute Kanikai (UPI)"`.
- Gallery preview: 4-image grid preview of photos associated with this event.

---

### Screen M-4: Kanikai / Contribution Flow (Crucial Flow)

#### Step 1: Scan & Pay Screen
- Event Context Card: *"Contributing towards: Navaratri Mahotsavam 2026"*.
- **Temple UPI QR Code Card:**
  - High-resolution, scannable UPI QR Code in a gold-bordered card.
  - Temple VPA: `templetrust@upi` (with quick `"Copy UPI ID"` button).
  - Subtitle: *"Scan using GPay, PhonePe, Paytm, or any UPI app. Customary amounts are welcome (no fixed minimum)."*
- **Contribution Amount Input:**
  - Currency input field with `₹` prefix (e.g., `501`, `1001`, `2500`, `5000` quick chips + custom input).
- **Payment Proof Screenshot Uploader:**
  - Drag-and-drop or tap-to-upload area with camera/gallery icon.
  - Help text: *"Upload a clear screenshot of your successful UPI transaction"*.
  - Image preview container showing the selected screenshot.
- Action Button: `"I Have Paid"` (Full-width button).

#### Step 2: Payment Confirmation Modal
- Popup dialog:
  - Icon: Green question checkmark.
  - Title: *"Confirm Payment Submission"*.
  - Body: *"Did you successfully transfer ₹1,001 via your UPI app and attach the correct screenshot? Pending submissions cannot be edited once sent."*
  - Actions: `"Yes, Submit for Verification"` (Primary) | `"Cancel & Review"` (Secondary outline).

#### Step 3: Submission Status Screen
- Success graphic / checkmark illustration.
- Status Badge: `PENDING ADMIN VERIFICATION` (Amber pill badge).
- Informational notice: *"Your contribution of ₹1,001 has been recorded. Temple administrators will verify the transaction screenshot shortly. You can track this in your Contribution History."*
- Button: `"View My Contribution History"` | `"Back to Darshan Feed"`.

---

### Screen M-5: Member Profile & Personal Contribution History

#### 1. Member Profile View
- Profile Card:
  - Member Avatar (Circular photo).
  - **Special State — Red Border Indicator:**
    - If `hasRedBorder` is true, the avatar and profile card have an unmistakable, bold solid red border (`border: 3px solid #DC2626`) with a public tag: *"Account flagged for unverified payment attempts"*.
  - Full Name, immutable Email, Mobile Number, Address.
  - Action: `"Edit Profile"` (Opens sheet to update Name, Mobile, Address, Photo).
- Account Actions:
  - Text link: `"Delete My Account"`.
  - Account Deletion Warning Modal:
    - *"Are you sure you want to delete your account? Your profile will be deactivated immediately. All your past contributions and payment proofs will remain permanently preserved in temple records."*
    - Button: `"Delete Account"` (Destructive Red).

#### 2. My Contribution History Tab
- Summary metrics: *Total Contributed: ₹5,505 | Total Offerings: 4*.
- Contribution List Cards:
  - Event Name (e.g., *"Maha Shivaratri 2026"*).
  - If event was cancelled, displays a distinct tag: `Cancelled Event`.
  - Contributed Amount: `₹1,001`.
  - Date & Time: *"12 Nov 2026, 10:30 AM"*.
  - Mode: `UPI QR`.
  - **Status Badge:**
    - `PAID` (Green badge with checkmark)
    - `PENDING` (Amber badge with clock)
    - `REJECTED` (Red badge with info: *"Proof unverified. Please resubmit if paid."*)
- Note: Strictly isolated; member never sees any other devotee's financial records.

---

### Screen M-6: Notifications Center
- Header: *"Temple Announcements"*.
- Notification Card List:
  - Bell / Announcement icon.
  - Title & Date/time.
  - Message body text.
  - Automatic Read Behavior: Cards smoothly shift from bold background to neutral read state as user views the screen.
  - Target Audience Badge (if applicable, e.g., *"For Contributing Devotees"*).

---

### Screen M-7: Event Photo Gallery
- Visual photo grid grouped by event.
- Filter chips: All Events | Brahmotsavam | Navaratri | Pradosham.
- Lightbox Modal: Tap any photo to open full-screen zoomable lightbox with photo title and date.

---

## 💻 PART 2: ADMIN MANAGEMENT DASHBOARD (`apps/admin`)
*Layout: Desktop-first workspace with collapsible left sidebar navigation, top header bar, and dense data tables.*

---

### Screen A-1: Dashboard Overview (Executive Landing)
- **Top Metric Cards (KPIs):**
  1. `Total Registered Members` (Counter with user icon).
  2. `Total Contributions Collected` (Formatted in INR, e.g., `₹4,85,250`).
  3. `Pending Verifications` (Amber alert card with counter, e.g., `14 Pending` with `"Review Now"` link).
  4. `Active Upcoming Events` (e.g., `3 Events Scheduled`).
- **Quick Verification Queue:**
  - Table showing the 5 most recent pending contribution submissions with member name, event, amount, screenshot thumbnail, and quick `"Verify"` action.
- **Temple Operations Summary:**
  - Today's pooja schedule status, quick toggle to edit daily Darshan feed.

---

### Screen A-2: Payment Verification & Kanikai Management (Core Admin Hub)
- **Top Filters & Search:**
  - Tabs: `Pending Verifications (14)` | `Approved (Paid)` | `Rejected` | `Offline Entries` | `All Records`.
  - Filter by Event dropdown, Date range picker.
- **Verification Data Table:**
  - Columns:
    1. `Receipt ID`
    2. `Date & Time`
    3. `Member Name` (with contact number & red-border warning icon if flagged)
    4. `Event Name`
    5. `Amount (₹)`
    6. `Payment Mode` (UPI QR, Cash, Direct Bank)
    7. `Screenshot Proof` (Clickable thumbnail)
    8. `Current Status` (Pill badge)
    9. `Actions`
- **Interactive Verification Drawer / Modal:**
  - When clicking a row or screenshot thumbnail:
    - Left side: Full-size high-resolution screenshot viewer with zoom and pan controls.
    - Right side: Member profile snapshot, submitted amount, event name, previous contribution history.
    - **Action Buttons:**
      - `Approve Contribution (Mark as Paid)` (Green button)
      - `Reject Submission` (Red button — opens popup requiring rejection reason, e.g., *"Blurry image / Invalid UTR"*)
      - `Flag as Fraudulent (Fake Attempt)` (Alert red with warning: *"Will increment member's fake attempt counter and apply red border if > 5 strikes"*).

---

### Screen A-3: Offline Contribution Entry (Manual Record Modal)
- Clean, focused modal for admin to log cash, direct transfer, or physical UPI offerings:
  - Member Selection: Searchable dropdown of registered members.
  - Event Selection: Dropdown of active or past events.
  - Amount Input: `₹` amount.
  - Payment Mode: Radio buttons (`Cash`, `UPI`, `Direct Bank Transfer`).
  - Status Selection: Radio buttons (`Paid`, `Not Paid`).
  - Administrative Notes: Optional textarea.
- Footer: Shows *"Recording Admin: Administrator (You) • Timestamp will be audited"*.
- Action: `"Save Contribution Record"`.

---

### Screen A-4: Event Management & Creation Hub

#### 1. Events List View
- Action: `"+ Create New Event"` (Primary button).
- Cards/Table showing:
  - Event Title, Event Date & Time, Expiry Date & Time.
  - Contribution Requirement toggle status (`Kanikai Enabled` vs `Disabled`).
  - Status: `UPCOMING`, `PAST`, `CANCELLED`.
  - Actions: `Edit`, `Manage Gallery Images`, `Cancel Event`.
- **Cancel Event Confirmation Dialog:**
  - Destructive warning modal:
    - *"Are you sure you want to cancel [Event Name]? All existing member contributions and audit records will remain permanently intact and labeled under a Cancelled Event. This event will show on member feeds for 24 hours before moving to the past archive."*
    - Button: `"Confirm Event Cancellation"` (Crimson Red).

#### 2. Event Editor / Creation Form
- Form Sections:
  - Event Basic Info: Title, Rich-text Description.
  - Schedule: Event Date & Time Picker, Expiry Date & Time Picker.
  - Kanikai Settings: Toggle *"Enable Devotee Contributions / Kanikai for this event"*.
  - Image Upload Manager: Multi-image dropzone with re-ordering, preview thumbnails, and a badge: *"Leave empty to use default temple sanctuary imagery"*.

---

### Screen A-5: Collection Reports & Financial Audits
- Event-wise Financial Breakdown:
  - Select Event dropdown.
  - Summary metrics: `Total Contributors: 142` | `Total Amount Collected: ₹1,84,500` | `Offline Amount: ₹24,000` | `Pending: ₹6,500`.
- Detailed audit grid showing every individual contribution transaction.
- **Export Toolbar:**
  - Primary button: `"Export as Excel (.xlsx)"` (Green spreadsheet icon).
  - Secondary button: `"Export as CSV"` (Table icon).

---

### Screen A-6: Member Directory & Fraud Governance

#### 1. Member Directory Table
- Search by Name, Email, or Mobile Number.
- Table Columns:
  1. `Member Name` (With photo thumbnail)
  2. `Mobile Number`
  3. `Email Address`
  4. `Address`
  5. `Registered Date`
  6. `Status` (`Active` or `Self-Deleted`)
  7. `Fake Payment Strikes` (e.g., `0 / 5`, or `6 Strikes - Red Border Active`)
  8. `Actions` (`View Details`, `Manage Fraud Status`)

#### 2. Fraud & Red-Border Management Drawer
- Displays full audit log of all fake payment attempts flagged by admin for this member:
  - Flagged Date, Related Contribution ID, Admin Notes, Screenshot link.
- **Red Border Override Control:**
  - If member currently has `hasRedBorder = true`:
    - Warning banner: *"This member's profile is currently displayed with a public red border due to exceeding 5 confirmed fake attempts."*
    - Action: `"Manually Remove Red Border"` (with mandatory reason log input).

---

### Screen A-7: Darshan Page Manager (Daily Operations)
- Dedicated operational control panel to manage what members see on the Darshan feed:
  - **Pooja Timings Editor:** Markdown/rich-text editor for temple pooja timings.
  - **Temple Operational Hours:** Inputs for Opening Time (AM) and Closing Time (PM) for Morning and Evening sessions.
  - **Daily Karyakrams Dynamic List:**
    - List builder where admin can add/edit/delete routine items:
      - Time input (e.g., `06:00 AM`) + Ritual Title (e.g., `Nithya Abhishekam`) + Details.
  - Action: `"Publish Darshan Updates"` (Instantly updates member app).

---

### Screen A-8: Announcements & Notifications Manager
- **Create Announcement Panel:**
  - Notification Title.
  - Notification Message.
  - **Target Audience Radio Group:**
    - `All Registered Members`
    - `Paid Members Only` (Contributed to at least one event)
    - `Unpaid Members Only`
    - `Selected Individual Members` (Search and multi-select devotee picker)
  - Expiry Date Picker.
  - Multi-channel delivery notice: *"This notification will appear in the member web feed and will automatically be dispatched via email."*
  - Action: `"Broadcast Announcement"`.
- **Existing Notifications Table:**
  - View sent notifications, audience reach, expiration status, and Delete action.

---

## 🚀 2. Recommended Prompt to Feed Directly into Stitch

You can copy and paste the following prompt directly into Stitch to generate the complete design:

```markdown
Design a comprehensive, responsive UI system for a Temple Management Platform with two distinct applications:

1. MEMBER WEB APPLICATION (Mobile-first PWA, 390px viewport scaling to desktop):
- Visual Theme: Traditional Indian spiritual elegance (Sacred Saffron #D96B27, Deep Temple Maroon #8B1E1E, Auspicious Gold #E5A93C, Warm Sandalwood Cream #FAF7F2). Clean, modern, highly readable typography (Cinzel for titles, Inter for body).
- Key Screens to generate:
  a. Darshan Landing Feed: Hero card with nearest upcoming event, Daily Karyakrams pooja timetable (Suprabhatham, Abhishekam, Aarti timings), temple opening hours banner, broadcast notifications carousel, and bottom navigation bar.
  b. Member Registration & Verification: Clean signup form (Name, 10-digit Mobile, immutable Email, Address, Profile Photo, Password) and Email Verification notice screen.
  c. Event Discovery & Detail Modal: Upcoming & past events filter, rich event details with image carousel, and "Contribute Kanikai" CTA.
  d. Kanikai Payment Flow: Event contribution card, high-res static Temple UPI QR code card with "Copy UPI ID", amount input box (₹501, ₹1001, custom), payment screenshot proof upload box, "I Have Paid" button, confirmation popup dialog, and "Pending Admin Verification" status tracker.
  e. Member Profile & Contribution History: Profile card (including a special public Red Border state if fraud strikes > 5), self-account deletion modal, and private contribution history table with status badges (Paid, Pending, Rejected, Cancelled Event).
  f. Event Photo Gallery: Event-based photo album grid and full-screen lightbox.

2. ADMIN DASHBOARD (Desktop-first web application, 1440px):
- Visual Theme: Professional administrative portal with clean left sidebar navigation, top header, high-density data tables, and quick action drawers.
- Key Screens to generate:
  a. Dashboard Overview: KPI cards for Total Members, Total Collected (₹), Pending Verifications (Amber alert counter), and Upcoming Events, with quick verification preview table.
  b. Payment Verification Hub: Data table with status filters (Pending, Paid, Rejected, Offline), and interactive side drawer with high-resolution screenshot zoom viewer, member summary, Approve, Reject (with reason popup), and "Flag as Fraudulent" buttons.
  c. Offline Contribution Modal: Form to log cash, direct bank transfer, or offline UPI payments with admin audit timestamp.
  d. Event Management: Event list, Create/Edit Event form with multi-image uploader and expiry date picker, and Event Cancellation dialog (preserving all financial records).
  e. Collection Reports: Event-wise collection summary with contributor counts, total funds, and "Export to Excel (.xlsx)" and "Export to CSV" buttons.
  f. Member & Fraud Management: Member list with fake payment strike counters, and Red Border management drawer allowing manual removal of red border status.
  g. Darshan Page Settings: Schedule builder for daily poojas, opening/closing hours, and daily announcements.
  h. Notifications Manager: Broadcast creator with target audience selector (All, Paid, Unpaid, Individual), expiry date, and email dispatch notice.
```
