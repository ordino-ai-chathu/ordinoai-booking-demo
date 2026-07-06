---
feature: booking
status: approved
version: 2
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
- [ ] AC-2: Guest can browse to the rooms section from the nav, pick a room, choose stay dates on the calendar, and see a booking confirmation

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

## Reserve a room from the rooms list [AC-2]

- Guest opens the app at the base URL
- Guest clicks "Rooms" in the nav to jump to the rooms section
- Guest picks a room's "Book now" link (recording captured the Suite room)
- Guest is moved to a future 1-night stay (computed at run time, so repeated
  runs don't collide with a date already booked by an earlier run — the
  on-page calendar does not respond to day-cell clicks once check-in/
  check-out arrive via URL query params, confirmed by direct observation)
- Guest opens the booking form via "Reserve Now"
- Guest fills in their booking details (first name, last name, email, phone)
- Guest submits the booking
- Guest sees a booking confirmation with a "Return home" link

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
- 2026-07-06: added AC-2, generated from the human-recorded "Rooms List"
  recording (`.ordino/recordings/Rooms-List.json`)
- 2026-07-06: switched AC-2's calendar day selection from the recording's
  fixed day "22" to a runtime-computed random day after a rerun collided with
  the booking the first successful run had already created
- 2026-07-06: dropped the calendar day-cell clicks entirely after live testing
  showed they have no effect once check-in/check-out are set via URL query
  params — the recording's calendar clicks were likely no-ops, and the actual
  booking always used the link's default today/tomorrow dates, which
  collided on every rerun. Replaced with a re-navigation to a computed future
  date, mirroring AC-1's fix
