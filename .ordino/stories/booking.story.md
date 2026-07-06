---
feature: booking
status: approved
version: 1
generated: 2026-07-06
last_updated: 2026-07-06
layer: ui
source:
  - user request
---

# Intent

Verify that a guest can reserve a room for 1 night on the booking site and receive a confirmation.

# Acceptance Criteria

- [ ] AC-1: Guest can reserve the Single room for a 1-night stay and see a booking confirmation

# Scenarios

## Reserve a room for one night [AC-1]

- Guest opens the app at the base URL
- Guest picks the Single room for a 1-night stay on a future date (computed at
  run time, far enough out to avoid colliding with dates already booked by
  earlier test runs)
- Guest opens the booking form via "Reserve Now"
- Guest fills in their booking details (first name, last name, email, phone)
- Guest submits the booking
- Guest sees a booking confirmation ("Booking Confirmed") with a "Return home" link

# Out of Scope

- Multi-night stays
- Validation / error states
- Authenticated admin flows

# Change Log

- 2026-07-06: drafted from user request (reserve a room for 1 night)
- 2026-07-06: switched from a "today/tomorrow" default date to a computed
  future date after execution revealed a deterministic collision — an earlier
  grounding-phase test booking had already reserved the Single room for
  today/tomorrow, so every later run hit the same slot
