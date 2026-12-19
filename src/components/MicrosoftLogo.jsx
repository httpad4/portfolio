/**
 * Four-pane Microsoft mark. Inherits currentColor in dark mode exactly like
 * the previous monochrome icon; light mode restores the four brand colors via
 * the `.ms-square--*` classes in index.css.
 */
export default function MicrosoftLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="ms-square ms-square--red" x="2" y="2" width="9" height="9" />
      <rect className="ms-square ms-square--green" x="13" y="2" width="9" height="9" />
      <rect className="ms-square ms-square--blue" x="2" y="13" width="9" height="9" />
      <rect className="ms-square ms-square--yellow" x="13" y="13" width="9" height="9" />
    </svg>
  );
}
