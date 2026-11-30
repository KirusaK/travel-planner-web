import { useState } from "react"; // ЗМІНА: новий імпорт
import sprite from "../../../shared/assets/icons/symbol-defs.svg";
import styles from "./Trips.module.scss";

const tripsData = [
  { id: "roundtrip", name: "Round Trip" },
  { id: "onway", name: "On Way" },
];

export const Trips = ({ value = [], onChange }) => {
  const [open, setOpen] = useState(true); // ЗМІНА

  const toggle = (id) => {
    const next = value.includes(id)
      ? value.filter((item) => item !== id)
      : [...value, id];
    onChange?.(next);
  };

  return (
    <div>
      <section className={styles.Trips}>
        <div className={styles.Trips_block}>
          <h3 className={styles.Trips_title}>Trips</h3>
          <button
            type="button" // ЗМІНА
            onClick={() => setOpen((o) => !o)} // ЗМІНА
            className={styles.Trips_group_button}
          >
            <svg
              width="24"
              height="24"
              className={styles.Trips_icon}
              style={{
                transform: open ? "none" : "rotate(180deg)", // ЗМІНА
                transition: "transform 0.2s", // ЗМІНА
              }}
            >
              <use href={sprite + "#icon-chevron_down"} />
            </svg>
          </button>
        </div>

        {open && ( // ЗМІНА
          <div className={styles.Trips_buttons}>
            {tripsData.map((item) => (
              <label key={item.id} className={styles.Trips_label}>
                <div className={styles.Trips_checkbox_block}>
                  <input
                    type="checkbox"
                    id={item.id}
                    checked={value.includes(item.id)}
                    onChange={() => toggle(item.id)}
                    className={styles.Trips_checkbox}
                  />
                  <span className={styles.Trips_checkbox_span}>
                    {item.name}
                  </span>
                </div>
              </label>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
