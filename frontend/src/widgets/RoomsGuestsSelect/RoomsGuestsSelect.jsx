import { useEffect, useRef, useState } from "react";
import styles from "./RoomsGuestsSelect.module.scss";

const LIMITS = {
  rooms: { min: 1, max: 5 },
  adults: { min: 1, max: 10 },
};

const Counter = ({ label, name, value, onChange }) => {
  const { min, max } = LIMITS[name];

  return (
    <div className={styles.row}>
      <span>{label}</span>
      <div className={styles.counter}>
        <button
          type="button"
          className={styles.counter_btn}
          disabled={value <= min}
          onClick={() => onChange(name, value - 1)}
        >
          −
        </button>
        <span className={styles.counter_value}>{value}</span>
        <button
          type="button"
          className={styles.counter_btn}
          disabled={value >= max}
          onClick={() => onChange(name, value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
};

// value: { rooms, adults }
export const RoomsGuestsSelect = ({
  value,
  onChange,
  className = "",
  renderTrigger,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  // Закриття по кліку поза компонентом і по Esc
  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setIsOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  const handleCount = (name, next) => {
    onChange({ ...value, [name]: next });
  };

  const toggle = () => setIsOpen((prev) => !prev);

  const summary = `${value.rooms} ${value.rooms === 1 ? "room" : "rooms"}, ${
    value.adults
  } ${value.adults === 1 ? "guest" : "guests"}`;

  const triggerProps = {
    role: "button",
    tabIndex: 0,
    "aria-haspopup": "dialog",
    "aria-expanded": isOpen,
    onClick: toggle,
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    },
  };

  return (
    <div className={`${styles.wrapper} ${className}`} ref={rootRef}>
      {renderTrigger ? (
        renderTrigger({ summary, isOpen, triggerProps })
      ) : (
        <button type="button" className={styles.trigger} onClick={toggle}>
          <span className={styles.trigger_label}>Rooms & Guests</span>
          <span className={styles.trigger_value}>{summary}</span>
        </button>
      )}

      {isOpen && (
        <div
          className={styles.popover}
          role="dialog"
          aria-label="Rooms & Guests"
        >
          <Counter
            label="Rooms"
            name="rooms"
            value={value.rooms}
            onChange={handleCount}
          />
          <Counter
            label="Guests"
            name="adults"
            value={value.adults}
            onChange={handleCount}
          />
        </div>
      )}
    </div>
  );
};
