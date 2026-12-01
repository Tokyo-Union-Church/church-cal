import { mountCalendar } from "./calendar";
import markup from "./markup.html?raw";
import skeleton from "fullcalendar/skeleton.css?inline";
import theme from "fullcalendar/themes/classic/theme.css?inline";
import palette from "fullcalendar/themes/classic/palette.css?inline";
import styles from "./styles.css?inline";

// Shadow DOM isolates the host theme and allows multiple independent calendars.
const css = [skeleton, theme, palette, styles].join("\n")
  .replace(/:root\b/g, ":host")
  .replace(/(-?\d*\.?\d+)rem\b/g, (_, n: string) => `${Number(n) * 16}px`);

class ChurchCalendar extends HTMLElement {
  private destroyCalendar?: () => void;
  connectedCallback(): void {
    if (this.destroyCalendar) return;
    const root = this.shadowRoot ?? this.attachShadow({mode: "open"});
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
    if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", "Church calendar");
    // The host page already has a main landmark.
    const embeddedMarkup = markup.replace("<main ", "<div ").replace("</main>", "</div>");
    root.innerHTML = `<style>:host { display: block; font-size: 16px; } ${css}</style>${embeddedMarkup}`;
    try {
      this.destroyCalendar = mountCalendar(root, {apiKey: this.getAttribute("api-key") ?? "", calendars: this.getAttribute("calendars")});
      this.dispatchEvent(new CustomEvent("church-calendar-ready", {bubbles: true}));
    } catch (error) {
      root.replaceChildren();
      this.dispatchEvent(new CustomEvent("church-calendar-error", {bubbles: true, detail: error}));
    }
  }
  disconnectedCallback(): void {
    this.destroyCalendar?.();
    this.destroyCalendar = undefined;
  }
}
if (!customElements.get("church-calendar")) customElements.define("church-calendar", ChurchCalendar);
