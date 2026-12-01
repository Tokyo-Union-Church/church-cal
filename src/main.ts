import { mountCalendar } from "./calendar";
import markup from "./markup.html?raw";
import "fullcalendar/skeleton.css";
import "fullcalendar/themes/classic/theme.css";
import "fullcalendar/themes/classic/palette.css";
import "./styles.css";

const root = document.getElementById("calendar-app");
if (!root) throw new Error("Missing calendar app");
root.innerHTML = markup;
mountCalendar(root);
