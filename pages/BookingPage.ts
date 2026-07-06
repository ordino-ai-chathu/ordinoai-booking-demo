// AUTO-GENERATED — edit this file directly; use ordino_generate_code create/register_page for structural changes
import { BasePage } from './BasePage';
import { expect } from '@playwright/test';


export class BookingPage extends BasePage {
  readonly path = '/reservation/1';

  // ── Locators ──────────────────────────────────────────────────────────
  // locator-helper: role_name
  private reserveNowButton = this.page.getByRole('button', { name: 'Reserve Now', exact: true });
  // locator-helper: role_name
  private firstnameInput = this.page.getByRole('textbox', { name: 'Firstname', exact: true });
  // locator-helper: role_name
  private lastnameInput = this.page.getByRole('textbox', { name: 'Lastname', exact: true });
  // locator-helper: role_name
  private emailInput = this.page.getByRole('textbox', { name: 'Email', exact: true });
  // locator-helper: role_name
  private phoneInput = this.page.getByRole('textbox', { name: 'Phone', exact: true });
  // locator-helper: role_name
  private returnHomeLink = this.page.getByRole('link', { name: 'Return home', exact: true });

  // ── Steps ──────────────────────────────────────────────────────────────
  /**
   * Re-navigates to the current room's reservation page with a future
   * 1-night stay computed at run time. The on-page calendar does not update
   * the selected range once check-in/check-out arrive via URL query params
   * (confirmed live: clicking day cells has no visible effect), so dates are
   * changed by re-navigating rather than clicking the calendar.
   * @returns this for chaining
   */
  async step_selectFutureStayDates(): Promise<this> {
    const iso = (daysFromNow: number) => {
      const d = new Date();
      d.setDate(d.getDate() + daysFromNow);
      return d.toISOString().slice(0, 10);
    };
    const offsetDays = 60 + Math.floor(Math.random() * 300);
    const checkin = iso(offsetDays);
    const checkout = iso(offsetDays + 1);
    const roomPath = new URL(this.page.url()).pathname;
    await this.page.goto(`${roomPath}?checkin=${checkin}&checkout=${checkout}`);
    await this.waitForPageLoad();
    return this;
  }

  /**
   * Opens the guest details form via Reserve Now.
   * @returns this for chaining
   */
  async step_openBookingForm(): Promise<this> {
    await this.reserveNowButton.click();
    return this;
  }

  /**
   * Fills in the guest's first name, last name, email and phone.
   * @param firstName - First Name (string)
   * @param lastName - Last Name (string)
   * @param email - Email (string)
   * @param phone - Phone (string)
   * @returns this for chaining
   */
  async step_fillGuestDetails(firstName: string, lastName: string, email: string, phone: string): Promise<this> {
    await this.firstnameInput.fill(firstName);
    await this.lastnameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    return this;
  }

  /**
   * Submits the booking form.
   * @returns this for chaining
   */
  async step_submitBooking(): Promise<this> {
    await this.reserveNowButton.click();
    return this;
  }

  // ── Verifies ───────────────────────────────────────────────────────────
  /**
   * Verifies the booking confirmation view is shown.
   * @returns this for chaining
   */
  async verify_confirmationVisible(): Promise<this> {
    await expect(this.returnHomeLink).toBeVisible();
    return this;
  }
}
