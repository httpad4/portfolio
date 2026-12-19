/**
 * Quick-search commands for the Ctrl/Cmd+K palette.
 *
 * Each entry stores an `action` string; the component in
 * src/components/CommandPalette.jsx decides how to execute it. No functions
 * live in this data file so the whole command list stays inspectable.
 */
import { CONTACT_EMAIL } from "./contact";
import { PROFILE } from "./profile";
import { SECTIONS } from "./sections";

export const PALETTE_SHORTCUT = "⌘K / Ctrl+K";

export const HELP_OUTPUT =
  "Available: intro, help, goto <section> (" +
  SECTIONS.map((section) => section.id).join(", ") +
  "), copy email, clear. ↑↓ select · enter run · esc close.";

const gotoCommands = SECTIONS.map(({ id, label }) => ({
  id: `goto-${id}`,
  label: `goto ${id}`,
  hint: `Jump to ${label}`,
  keywords: ["go", "scroll", "jump", label.toLowerCase()],
  action: "scroll",
  target: `#${id}`,
}));

export const COMMANDS = [
  {
    id: "intro",
    label: "intro",
    hint: "Show who I am",
    keywords: ["about", "identity", "name", "profile"],
    action: "output",
    output: `${PROFILE.fullName} — ${PROFILE.role}`,
  },
  {
    id: "help",
    label: "help",
    hint: "List available commands",
    keywords: ["commands", "list", "usage"],
    action: "output",
    output: HELP_OUTPUT,
  },
  ...gotoCommands,
  {
    id: "copy-email",
    label: "copy email",
    hint: "Copy my email address",
    keywords: ["contact", "mail", "address", CONTACT_EMAIL],
    action: "copy",
    value: CONTACT_EMAIL,
  },
  {
    id: "clear",
    label: "clear",
    hint: "Clear this input",
    keywords: ["reset", "empty"],
    action: "clear",
  },
];
