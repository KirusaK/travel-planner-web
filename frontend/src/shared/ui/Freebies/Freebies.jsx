import { useState } from "react";
import sprite from "../../../shared/assets/icons/symbol-defs.svg";
import styles from "./Freebies.module.scss";

// label: що бачить користувач, value: назва зручності в базі
const FREEBIES = [
  { id: "freebreakfast", label: "Free Breakfast", value: "Breakfast included" },
  { id: "freeparking", label: "Free parking", value: "Free parking" },
  { id: "freeinternet", label: "Free Internet", value: "Free Wi-Fi" },
  {
    id: "freeairportshuttle",
    label: "Free airport shuttle",
    value: "Airport shuttle",
  },
];

export const Freebies = ({ value = [], onChange = () => {} }) => {
  const [open, setOpen] = useState(true);

  const toggle = (name) =>
    onChange(
      value.includes(name) ? value.filter((v) => v !== name) : [...value, name],
    );

  return (
    <div>
      <section className={styles.freebies}>
        <div className={styles.freebies_header}>
          <h3 className={styles.freebies_header__title}>Freebies</h3>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className={styles.freebies_header__btn}
          >
            <svg
              width={24}
              height={24}
              className={styles.freebies_header__icon}
              style={{
                transform: open ? "none" : "rotate(180deg)",
                transition: "transform 0.2s",
              }}
            >
              <use href={sprite + "#icon-chevron_down"} />
            </svg>
          </button>
        </div>

        {open && (
          <div className={styles.freebies_info}>
            {FREEBIES.map((item) => (
              <label key={item.id} className={styles.freebies_info__label}>
                <div className={styles.freebies_info__block}>
                  <input
                    type="checkbox"
                    id={item.id}
                    className={styles.freebies_info__input}
                    checked={value.includes(item.value)}
                    onChange={() => toggle(item.value)}
                  />
                  <span className={styles.freebies_info__span}>
                    {item.label}
                  </span>
                </div>
              </label>
            ))}
          </div>
        )}

        <hr className={styles.freebies_hr} />
      </section>
    </div>
  );
};
