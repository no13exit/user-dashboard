# User Dashboard — implementation plan

Stack: React, TypeScript, Vite, CSS. Homework deadline: 31 December 2026. Work on one stage at a time, following AGENTS.md. Mandatory requirements come before optional features.

## 1. Setup and cleanup
- [x] Create GitHub repository.
- [x] Initialize Vite React TypeScript template (reported by student).
- [x] Add AGENTS.md.
- [x] Clean starter App.tsx and unused demo assets/styles; preserve working entry point. Render a main element with heading «Мой личный кабинет». Verify build and browser rendering (checked by student).

## 2. Static dashboard
- [x] Define User, Subscription and Device types in src/types; prepare initial data in src/data. Device has id, name and type; subscription has isActive and expiresAt.
- [x] UserInfo: name and email via typed props.
- [x] SubscriptionInfo: active/inactive label based on isActive; display expiry date. Do not derive status from date in the mandatory version.
- [x] DeviceList and DeviceCard: typed props, map with stable keys, device name/type, count derived from array length.
- [x] Add readable CSS, spacing and cards. Verify static requirements (code review, build and lint passed; browser appearance not checked by agent).

## 3. Interactivity
- [x] Store devices in App with useState; keep form fields local to DeviceForm.
- [x] Add device form with name and type, unique ID and reset after successful addition.
- [x] Validate name using trim(); reject empty/whitespace input and show «Введите название устройства.»
- [x] Delete device by ID using filter(); verify count and empty-list message «У вас пока нет добавленных устройств.»
- [x] Verify mandatory features in browser and run build/lint; agree on test tooling before adding dependencies.

Implementation reviewed; build and lint passed. No test script is configured. Deletion, derived count and empty-list message are implemented. The student confirmed browser checks and code review for stage 3.

## 4. Optional extensions (one at a time, after approval)
- [x] Edit device name with validation (browser checks confirmed by the student).
- [x] Search devices by name (browser checks confirmed by the student).
- [ ] Persist devices in localStorage; handle invalid stored data safely (build, lint and 12 loader checks passed; awaiting student browser checks).
- [x] Show days until subscription expiry or expired message; keep original status semantics (build, lint and 8 component checks passed; browser checks confirmed by the student).
- [x] Implement settings singleton using a closure (shared settings used by App and SubscriptionInfo; build, lint and singleton checks passed).
- [x] Student browser regression check after settings extraction: date formatting and device persistence.
- [x] Add a UI button to switch the date format (browser checks confirmed by the student).

- [ ] Persist the selected date format in localStorage (build, lint and 8 loader checks passed; awaiting student browser checks).

## 5. Delivery
- [x] Review code and unused imports/files; build, lint and diff checks passed. No unused source files found; no configured test script.
- [ ] Student final browser verification using the README checklist, including invalid localStorage data recovery.
- [x] Update README with purpose, stack, install/run commands, implemented features, limitations, manual checks, future improvements and author information.
- [x] Review git diff and prepare repository link and submission summary.
- [ ] Commit/push only with explicit student approval (not performed by the agent).

Repository: https://github.com/no13exit/user-dashboard
Submission summary: React + TypeScript dashboard with typed components, subscription status and dates, device CRUD and search, validated localStorage persistence, and closure-based shared settings.

## Workflow
For each stage: inspect existing code, explain intended changes, implement only the agreed task, run relevant checks, summarize diff and actual check results, mark verified items complete, then stop for review. Do not add a backend, registration, authentication or payments.
