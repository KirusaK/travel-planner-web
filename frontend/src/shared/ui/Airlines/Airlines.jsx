import { useState } from "react";
import sprite from "../../../shared/assets/icons/symbol-defs.svg";
import styles from "./Airlines.module.scss";

// ЗМІНА: видалив const AIRLINES_LIST = [...]

// ЗМІНА: options за замовчуванням порожній
export const Airlines = ({ options = [], value, onChange }) => {
  const [inner, setInner] = useState(value ?? []);
  const [open, setOpen] = useState(true);
  const current = value ?? inner;

  const toggle = (name) => {
    const newSelection = current.includes(name)
      ? current.filter((item) => item !== name)
      : [...current, name];
    setInner(newSelection);
    onChange?.(newSelection);
  };

  return (
    <div>
      <section className={styles.Airlines}>
        <div className={styles.Airlines_block}>
          <h3 className={styles.Airlines_title}>Airlines</h3>
          <button
            type="button"
            onClick={() => setOpen((open) => !open)}
            className={styles.Airlines_group_button}
          >
            <svg
              width="24"
              height="24"
              style={{
                transform: open ? "none" : "rotate(180deg)",
                transition: "transform 0.2s",
              }}
              className={styles.Airlines_icon}
            >
              <use href={sprite + "#icon-chevron_down"} />
            </svg>
          </button>
        </div>

        {open && (
          <div className={styles.Airlines_buttons}>
            {options.map((name) => (
              <label key={name} className={styles.Airlines_label}>
                <div className={styles.Airlines_checkbox_block}>
                  <input
                    type="checkbox"
                    checked={current.includes(name)}
                    onChange={() => toggle(name)}
                    className={styles.Airlines_checkbox}
                  />
                  <span className={styles.Airlines_span}>{name}</span>
                </div>
              </label>
            ))}
          </div>
        )}

        <hr className={styles.Airlines_hr} />
      </section>
    </div>
  );
};
