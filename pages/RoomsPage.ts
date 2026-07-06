// AUTO-GENERATED — edit this file directly; use ordino_generate_code create/register_page for structural changes
import { BasePage } from './BasePage';


export class RoomsPage extends BasePage {
  readonly path = '/';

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
