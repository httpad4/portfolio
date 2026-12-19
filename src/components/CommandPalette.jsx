import { useEffect, useMemo, useRef, useState } from "react";
import { COMMANDS, PALETTE_SHORTCUT } from "../data/commands";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * CommandPalette — Ctrl/Cmd+K quick-search launcher for sections and links.
 *
 * Accessibility choices:
 * - `role="dialog"` + `aria-modal="true"` and a visible focusable input.
 * - Focus moves into the input on open, Tab is trapped inside, Escape closes,
 *   and focus returns to whatever opened the palette.
 * - The background is `aria-hidden` + `inert` while the palette is open.
 * - Input uses combobox/listbox semantics with `aria-activedescendant`, so
 *   arrow keys and Enter work without moving focus out of the text field.
 */
export default function CommandPalette({ open, setOpen }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState("");

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);
  const skipRestoreRef = useRef(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter((command) =>
      [command.label, command.hint, ...(command.keywords ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  // Guard the highlight when a shorter query produces fewer results.
  const selectedIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  // Global shortcut works from anywhere; Escape works while open.
  useEffect(() => {
    const onKeyDown = (event) => {
      const isK = event.key?.toLowerCase() === "k";
      if ((event.ctrlKey || event.metaKey) && !event.altKey && isK) {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  // Enter / leave the dialog: manage focus, background, and reset the query.
  useEffect(() => {
    if (!open) return;

    openerRef.current = document.activeElement;

    const app = document.querySelector(".app");
    const previousOverflow = document.body.style.overflow;
    app?.setAttribute("aria-hidden", "true");
    app?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    return () => {
      app?.removeAttribute("aria-hidden");
      app?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;

      // Section jumps focus their heading instead; every other close returns
      // focus to the control that opened the palette.
      const opener = openerRef.current;
      if (!skipRestoreRef.current && typeof opener?.focus === "function") {
        opener.focus();
      }
      skipRestoreRef.current = false;
    };
  }, [open]);

  // Keep Tab inside the dialog. (Native inert handles this in browsers that
  // support it; this covers older engines and keyboard-only test runs.)
  useEffect(() => {
    if (!open) return;

    const trapTab = (event) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll(
          'input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      ];
      if (focusable.length < 2) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapTab);
    return () => document.removeEventListener("keydown", trapTab);
  }, [open]);

  const runCommand = async (command) => {
    if (!command) return;

    if (command.action === "scroll") {
      const target = document.querySelector(command.target);
      skipRestoreRef.current = true;
      setOpen(false);
      // Wait for the close cleanup to remove `inert` before focusing.
      setTimeout(() => {
        if (!target?.isConnected) return;
        target.scrollIntoView?.({
          behavior: reducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        const heading = target.querySelector("h2");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }, 0);
      return;
    }

    if (command.action === "copy") {
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(command.value);
        setFeedback(`Copied ${command.value}`);
      } catch {
        setFeedback("Copy failed — use the address shown in Contact.");
      }
      return;
    }

    if (command.action === "clear") {
      setQuery("");
      setActiveIndex(0);
      setFeedback("");
      inputRef.current?.focus();
      return;
    }

    setFeedback(command.output);
  };

  const onInputKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length ? (index + 1) % results.length : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(results[selectedIndex]);
    }
  };

  if (!open) return null;

  const activeId = results[selectedIndex]
    ? `palette-option-${results[selectedIndex].id}`
    : undefined;

  return (
    <div
      className="palette-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
        aria-describedby="palette-help"
        ref={dialogRef}
      >
        <h2 id="palette-title" className="sr-only">
          Command palette
        </h2>
        <p id="palette-help" className="sr-only">
          Type a command or section name. Use Up and Down arrows to choose a
          result, Enter to run it, and Escape to close.
        </p>

        <div className="palette-head">
          <input
            ref={inputRef}
            className="palette-input"
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search sections and links…"
            aria-label="Search sections and links"
            autoComplete="off"
            spellCheck="false"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-describedby="palette-help"
          />
          <button
            type="button"
            className="palette-close"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
          >
            esc
          </button>
        </div>

        <p className="palette-shortcut">
          {PALETTE_SHORTCUT} to toggle · ↑↓ select · enter run
        </p>

        {results.length > 0 ? (
          <ul
            id="palette-results"
            className="palette-results"
            role="listbox"
            aria-label="Commands"
          >
            {results.map((command, index) => (
              <li
                key={command.id}
                id={`palette-option-${command.id}`}
                className={`palette-option${index === selectedIndex ? " active" : ""}`}
                role="option"
                aria-selected={index === selectedIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => runCommand(command)}
              >
                <span className="palette-option-label">{command.label}</span>
                <span className="palette-option-hint">{command.hint}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p id="palette-results" className="palette-empty">
            no matching commands
          </p>
        )}

        <div className="palette-feedback" role="status" aria-live="polite">
          {feedback ? (
            feedback
          ) : (
            <span className="palette-feedback-placeholder">
              Type to filter sections and links
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
