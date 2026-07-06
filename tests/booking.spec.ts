// spec: .ordino/stories/booking.story.md
import { test } from '@config/page.config';
import { bookingExpected as expected } from '@config/page-loader';

test.describe('Shady Meadows B&B - Booking', () => {


  // scenario: Reserve a room for one night
  test('[AC-1] should confirm a 1-night reservation for the Single room', async ({ roomsPage, bookingPage }) => {
    await roomsPage.step_navigate();
    await roomsPage.step_bookSingleRoom();
    await bookingPage.step_openBookingForm();
    await bookingPage.step_fillGuestDetails(expected.guestFirstName, expected.guestLastName, expected.guestEmail, expected.guestPhone);
    await bookingPage.step_submitBooking();
    await bookingPage.verify_confirmationVisible();
  });

});
