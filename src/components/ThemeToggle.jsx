import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";

const OPTIONS = [
  { value: "system", label: "System", Icon: FiMonitor },
  { value: "light", label: "Light", Icon: FiSun },
  { value: "dark", label: "Dark", Icon: FiMoon },
];

/**
 * Icon-only segmented theme control. Native buttons + aria-pressed expose the
 * selected state; each icon carries an accessible name and title while the
 * sr-only label keeps the control readable without sighted text.
 * `tabIndex` lets the closed mobile drawer keep its buttons out of the tab
 * order without disabling them individually.
 */
export default function ThemeToggle({ value, onChange, tabIndex }) {
  return (
    <div className="theme-group" role="group" aria-label="Color theme">
      {OPTIONS.map(({ value: optionValue, label, Icon }) => (
        <button
          key={optionValue}
          type="button"
          className={`theme-option${value === optionValue ? " selected" : ""}`}
          aria-label={label}
          aria-pressed={value === optionValue}
          title={`${label} theme`}
          tabIndex={tabIndex}
          onClick={() => onChange(optionValue)}
        >
          <Icon aria-hidden="true" focusable="false" />
          <span className="sr-only">{label}</span>
        </button>
      ))}
    </div>
  );
}
