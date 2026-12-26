# Changelog

All notable changes to this project will be documented in this file.

## [v5.0.1] - 2026-12-26
### Security
- Migrated Bills Tracker to signed admin POST API.
- Added spreadsheet formula escaping to applications and payments.
- Escaped single quotes in dashboard balance formulas.
- Escaped applicant avatar initials in Admin inbox.

## [v5.0.0] - 2026-12-26
### Added
- Switched all API calls to signed POST JSON sessions.
- Added interactive 27.9% APR Payoff Simulator in Borrower Portal.
- Added Pending Reported Payments strip and pre-filled Quick Pay.
- Added Billing-Cycle Health Bar with 1-click unpaid reminders.
- Added Recurring Bill editor and Payment Notice history table.
- Added Firebase Hosting config for dual-domain cloud sync.
### Changed
- Restyled Bills Tracker in Obsidian Purple behind Admin login.
- Replaced inline click handlers with secure data-attribute delegation.
- Added emerald credit display for negative overpaid balances.
- Upgraded mobile responsiveness, tap targets, and pinch-to-zoom.
### Fixed
- Fixed Service Worker cache bloat by excluding version checks.
- Fixed date ordinal typos and duplicate underwriting table rows.
- Removed hardcoded demo loan seeds and personal bill fallbacks.

## [v4.21.0] - 2026-12-13
### Changed
- Moved Quick Pay strip above Client Transaction History.
- Added 3-card client KPI strip and ledger filter pills.
- Added 1-click Copy Handle and Pay Full Balance chip.
- Removed fake $5,000 fallback on empty client ledgers.

## [v4.20.1] - 2026-12-13
### Fixed
- Fixed More dropdown clipping behind the Ledger table card.
- Switched Service Worker to Network-First for HTML and JS.
- Added automatic stale-tab reload on new app releases.
- Purged old Service Worker caches immediately on activation.

## [v4.20.0] - 2026-12-13
### Added
- Added 1-click View as Client button in Admin.
- Added Admin Preview Mode banner in Client Portal.
- Added Back to Admin return link to ledger.

## [v4.19.0] - 2026-12-13
### Changed
- Redesigned admin workspace with wider split-pane borrower rail.
- Added Quick Post Transaction modal with 1-click presets.
- Added live balance preview before posting transactions.
- Added 4-card borrower KPI strip and ledger filters.
- Unified payment notices and applications into Inbox tab.
- Moved email previews into a clean modal dialog.

## [v4.18.0] - 2026-10-19
### Changed
- Restored Cash App payment link directly to BrianDivaCox.
- Restored client portal payment button to $BrianDivaCox.
- Restored payment reporting dropdown to $BrianDivaCox.
- Restored admin payment modal to Cash App ($BrianDivaCox).
- Restored statement and receipt email template footers.
- Deployed Google Apps Script v82 with updated endpoints.

## [v4.17.0] - 2026-10-16
### Changed
- Updated Cash App settlement handle to Tyeesylvester.
- Updated Cash App direct links to $Tyeesylvester.
- Added Cash App (Tyeesylvester) settlement ledger logging.
- Synchronized client portal and admin payment dropdowns.
- Updated email receipt and statement footers.
- Deployed Google Apps Script v81 with normalized settlements.

## [v4.16.0] - 2026-10-16
### Added
- Added automated cloud trigger on 1st of month.
- Recurring bills post hands-free at 1:00 AM.
- Gives borrowers a 10-day window to pay.
- Added live cloud trigger status badge to dashboard.
- Clarified manual button is for instant testing only.
- Deployed Apps Script v80 with automated trigger endpoints.

## [v4.15.0] - 2026-10-16
### Added
- Consolidated Borrowers and Passwords tabs into unified Accounts directory.
- Eliminated redundant tables and vertical stacked forms.
- Added sleek modal popups for provisioning new accounts.
- Added direct password configuration modal with 1-click prefill.
- Streamlined 1-click ledger deep links from directory table.
- Reduced executive navigation to 7 clean, organized tabs.

## [v4.14.0] - 2026-10-15
### Added
- Added instant account provisioning before user activation.
- Built automated recurring monthly bills and invoicing scheduler.
- Added Bill / Expense and Invoice / Charge types.
- Added 1-click ledger reset to starting principal.
- Added 1-click password reset link dispatcher.
- Deployed Google Apps Script v79 with recurring engine.

## [v4.13.0] - 2026-10-14
### Added
- Added Report Payment Sent button to client portal.
- Built payment submission modal with Cash App and Venmo.
- Created Executive Pending Payments inbox with 1-click verification.
- Automated ledger balance deduction and audit trail recording.
- Added instant email alerts and official digital payment receipts.
- Deployed Google Apps Script v75 with payment notice endpoints.

## [v4.12.1] - 2026-10-08
### Fixed
- Fixed duplicate GitHub Actions deployment failures on release tags.
- Streamlined Pages deployment to run exclusively on main branch.
- Guaranteed 100% green checkmarks for all future releases.

## [v4.12.0] - 2026-10-08
### Added
- Added 1-click Delete Borrower action to Executive Center.
- Integrated safety confirmation dialog with outstanding balance warnings.
- Automated ledger sheet tab removal and credential revocation.
- Deployed Google Apps Script v74 with borrower deletion.

## [v4.11.0] - 2026-10-08
### Added
- Connected public apply form to live Google Sheets backend.
- Added Underwriting Inbox in Executive Center with 1-click approvals.
- Integrated instant email alerts to executive for new applications.
- Built automatic ledger tab provisioning and password setup emails.
- Added live application status badges and KPI metric cards.

## [v4.10.0] - 2026-10-06
### Added
- Added Loans I Owe payables tracker to Executive Center.
- Integrated creditor cards with visual debt payoff progress meters.
- Added interactive payment logger with automatic balance recalculation.
- Built detailed chronological payment history ledger for each creditor.
- Deployed Google Apps Script v70 with full payables API.

## [v4.9.5] - 2026-10-06
### Added
- Added 4-category Bill & Debt Due Date Tracker Dashboard.
- Integrated interactive paid checkboxes with monthly auto-reset engine.
- Added live due-date countdown badges and timeline schedule view.
- Deployed live Google Apps Script Web App version 11.

## [v4.9.4] - 2026-10-05
### Added
- Added interactive Bill & Debt Due Date Tracker Dashboard.
- Integrated interactive paid checkboxes with monthly auto-reset engine.
- Added side-by-side tables and due date timeline schedules.
- Deployed live Google Apps Script Web App dashboard.

## [v4.9.3] - 2026-09-12
### Changed
- Removed loan wording from monthly statement email templates.
- Updated account activation emails with clean statement phrasing.
- Refreshed monthly statement email previews in Executive Center.
- Deployed Google Apps Script v69 with clean templates.

## [v4.9.2] - 2026-09-12
### Added
- Upgraded Firebase Google Authentication with seamless redirect fallback.
- Integrated getRedirectResult handler for popup-blocked mobile browsers.
- Removed static PIN inputs for pure OAuth 2.0 biometric security.

## [v4.9.1] - 2026-09-12
### Added
- Added Executive PIN login fallback to Executive Command Center.
- Added automatic admin session persistence across tab reloads.
- Integrated detailed Firebase error messages and instant fallback.

## [v4.9.0] - 2026-09-12
### Added
- Added per-account APR interest switches across Executive Center tables.
- Integrated borrower-level interest bypass into monthly billing engine.
- Deployed Google Apps Script v68 with live toggle endpoints.

## [v4.8.0] - 2026-09-03
### Added
- Added 1-click Automated Financial Engines to Executive Center.
- Integrated Universal 27.90% APR monthly interest calculation engine.
- Deployed Google Apps Script v67 with live bot endpoints.

## [v4.7.9] - 2026-09-02
### Added
- Added live Auth Status badges across Borrower Directory and Accounts.
- Integrated automatic 48-hour expiration calculation for invited accounts.
- Deployed Google Apps Script v66 with enhanced status engine.

## [v4.7.8] - 2026-09-02
### Added
- Added live borrower accounts auto-loader to Executive Center.
- Added 1-click email activation dispatcher for all database users.
- Integrated auto-filling borrower selector for password and invite tools.

## [v4.7.7] - 2026-09-02
### Added
- Added custom GitHub Actions workflow with luxury branding.
- Streamlined CI/CD build and deployment pipeline.
- Enabled manual workflow dispatch triggers on GitHub.

## [v4.7.6] - 2026-09-02
### Added
- Added Google Sign-In authentication for borrower portal.
- Integrated Firebase Google Auth on login page.
- Deployed Google Apps Script v65 with verified Google login.

## [v4.7.5] - 2026-09-02
### Fixed
- Hardcoded all statement and invoice links to BDC Vault.
- Executed live Google Sheets database URL synchronization across CRM rows.
- Audited 100% of email dispatchers with zero legacy links.

## [v4.7.4] - 2026-09-02
### Changed
- Purged all legacy Google Apps Script URLs from email dispatchers.
- Verified all outbound statement links point to BDC Vault.
- Deployed Google Apps Script v63 with cleaned email templates.

## [v4.7.3] - 2026-09-02
### Changed
- Updated all account statement emails with new portal URL.
- Synchronized monthly billing statement links with BDC Vault.
- Deployed Google Apps Script v62 with updated notification engine.

## [v4.7.2] - 2026-09-02
### Added
- Integrated wosBDC luxury floating app update alert system.
- Added automatic cache-busting and worker purge on update.
- Added interactive version click to check for fresh updates.
- Enabled 10-minute periodic update check and tab focus listener.

## [v4.7.1] - 2026-09-02
### Changed
- Removed subtitle from main navigation banner for clean luxury aesthetic.
- Updated version badge display to v4.7.1.
- Streamlined navbar branding across desktop and mobile.

## [v4.7.0] - 2026-09-02
### Added
- Added App Store style "What's New" update modal.
- Added interactive version badges across all page navigation bars.
- Enabled 1-click changelog inspection on version badge click.
- Added version.json descriptor for dynamic live update broadcasts.

## [v4.6.0] - 2026-09-02
### Added
- Added automatic install detection to suppress prompts for installed app.
- Built real-time update notification banner with 1-click refresh action.
- Enabled automated 15-minute background version check and tab polling.
- Added Service Worker skipWaiting support for seamless live updates.

## [v4.5.0] - 2026-09-02
### Added
- Added live borrower user directory to Executive Command Center.
- Built full ledger transaction editor with edit and delete actions.
- Enabled automatic running balance recalculation upon transaction edits.
- Deployed Google Apps Script v61 with detailed ledger API.

## [v4.4.1] - 2026-09-02
### Added
- Added borrower account & password manager in Executive Center.
- Enabled direct password configuration for any borrower email.
- Enabled 1-click email invitations for self-service password activation.
- Deployed Google Apps Script v60 with encrypted auth management.

## [v4.4.0] - 2026-09-02
### Added
- Converted BDC Vault into an installable Progressive Web App.
- Added PWA manifest, Service Worker, and luxury vault icons.
- Enforced mandatory borrower session authentication on client statement portal.
- Removed unauthenticated public search for complete account confidentiality.
- Added 1-tap app install triggers for iOS and Android.

## [v4.3.4] - 2026-09-02
### Fixed
- Resolved executive Google Sign-In verification and authorized account access.
- Enabled dual cryptographic SHA-256 and server-side authentication checks.
- Connected frontend to latest production Apps Script API deployment.

## [v4.3.3] - 2026-09-02
### Added
- Updated hero banner headline to Secured by BDC Vault.
- Harmonized public landing page and account application branding.
- Updated all website cards, footers, and copyright notices.

## [v4.3.2] - 2026-09-02
### Added
- Relocated Email Showcase Suite inside authenticated Executive Command Center.
- Locked down all automated email previews behind Google Authentication.
- Added executive tab navigation for portfolio, ledger, and emails.
- Secured standalone email previews route with instant authentication redirect.

## [v4.3.0] - 2026-09-02
### Added
- Integrated Firebase Google Sign-In with instant popup authentication.
- Added automatic executive account verification for Brian Cox.
- Enabled real-time auth state listeners and persistent sessions.
- Integrated Google profile photo and administrator name badges.

## [v4.2.1] - 2026-09-02
### Added
- Updated all automated email dispatchers with BDC Vault branding.
- Synchronized email templates across statements, receipts, and late notices.
- Added interactive account welcome invitation preview to Email Showcase.
- Updated all web portal headers and statement page titles.

## [v4.2.0] - 2026-09-02
### Added
- Added Google Sign-In authentication for Executive Command Center.
- Restricted administrator access exclusively to authorized Google account.
- Integrated dual Google OAuth and master PIN 2FA verification.
- Added executive session management and secure sign-out controls.

## [v4.1.0] - 2026-08-21
### Added
- Added email invitation system for new borrower account onboarding.
- Built secure password creation and activation flow via email.
- Added salted SHA-256 password hashing in Google Sheets.
- Created dedicated borrower sign-in portal with password recovery.
- Added one-click password setup invitation dispatch in Admin Center.

## [v4.0.0] - 2026-08-21
### Added
- Transformed entire platform into official Bank of Diva fintech suite.
- Added luxury homepage with instant client statement search.
- Upgraded Executive Command Center with one-click financial automations.
- Built luxury client portal with payoff progress meters.
- Integrated dual Cash App and Venmo payment buttons.
- Created interactive Branded HTML Email Showcase suite.
- Upgraded branded HTML monthly statements and alert emails.
- Created standalone web app package ready for GitHub Pages.

## [v3.0.0] - 2026-07-05
### Added
- Replaced basic text emails with responsive HTML emails.
- Added dark mode toggle for dashboard and client view.
- Added Pay with Cash App button into Client Portal.
- Integrated unified pay button in all outgoing emails.
- Added automated $40 late fee calculation on 11th.
- Integrated URL shortening for client portal links.
- Allowed PDF statement downloads directly from portal.
- Added visual payoff progress bar in Client Portal.
- Highlighted new transactions with glowing badge for 3 days.

## [v2.0.0]
### Added
- Initial creation of Advanced Web App interface.
- Built sidebar for Google Sheets integration.
- Created admin center and client transaction viewing.
- Basic monthly interest calculation job.
