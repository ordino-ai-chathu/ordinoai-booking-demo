// AUTO-GENERATED — edit this file directly; use ordino_generate_code create/register_page for structural changes
import { BasePage } from './BasePage';


export class RoomsPage extends BasePage {
  readonly path = '/';

  // ── Locators ──────────────────────────────────────────────────────────
  // locator-helper: nth (low confidence — the same "Rooms" link appears in
  // both the header nav and the footer; both point to the same #rooms
  // anchor so index 1 (header, first in DOM order) is functionally correct
  // either way)
  private roomsNavLink = this.page.locator('(//a[normalize-space(text())="Rooms"])[1]');
  // locator-helper: nth (low confidence — the 3 room cards render identical
  // "Book now" links with no distinguishing attribute; index 3 is the
  // rightmost card, confirmed as the Suite room)
  private bookSuiteRoomLink = this.page.locator('(//a[normalize-space(text())="Book now"])[3]');

  // ── Steps ──────────────────────────────────────────────────────────────
  /**
   * Navigates to the home page and waits for it to load.
   * @returns this for chaining
   */
  async step_navigate(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitForPageLoad();
    return this;
  }

  /**
   * Clicks "Rooms" in the nav to jump to the rooms section.
   * @returns this for chaining
   */
  async step_openRoomsSection(): Promise<this> {
    await this.roomsNavLink.click();
    return this;
  }

  /**
   * Opens the Suite room's reservation page from the rooms section.
   * @returns this for chaining
   */
  async step_bookSuiteRoom(): Promise<this> {
    await this.bookSuiteRoomLink.click();
    return this;
  }

  /**
   * Opens the Single room's reservation page for a 1-night stay on a future
   * date, computed at run time so it never collides with a date already
   * booked by an earlier run (the app has no cleanup API).
   * @returns this for chaining
   */
  async step_bookSingleRoom(): Promise<this> {
    const iso = (daysFromNow: number) => {
      const d = new Date();
      d.setDate(d.getDate() + daysFromNow);
      return d.toISOString().slice(0, 10);
    };
    const offsetDays = 60 + Math.floor(Math.random() * 300);
    const checkin = iso(offsetDays);
    const checkout = iso(offsetDays + 1);
    await this.page.goto(`/reservation/1?checkin=${checkin}&checkout=${checkout}`);
    await this.waitForPageLoad();
    return this;
  }

  // ── Verifies ───────────────────────────────────────────────────────────

}
