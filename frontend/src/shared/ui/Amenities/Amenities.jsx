import { useState } from "react";
import sprite from "../../../shared/assets/icons/symbol-defs.svg";
import styles from "./Amenities.module.scss";

const VISIBLE_COUNT = 4;

export const Amenities = ({ hotels = [], value = [], onChange = () => {} }) => {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);

  // унікальні назви зручностей з усіх готелів
  const names = [
    ...new Set(hotels.flatMap((hotel) => hotel.amenities ?? [])),
  ].sort();

  const shown = expanded ? names : names.slice(0, VISIBLE_COUNT);
  const hiddenCount = names.length - VISIBLE_COUNT;

  const toggle = (name) =>
    onChange(
      value.includes(name) ? value.filter((v) => v !== name) : [...value, name],
    );

  return (
    <div>
      <section className={styles.amenities}>
        <div className={styles.amenities_header}>
          <h3 className={styles.amenities_header__title}>Amenities</h3>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className={styles.amenities_header__btn}
          >
            <svg
              width={24}
              height={24}
              className={styles.amenities_header__icon}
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
          <>
            <div className={styles.amenities_info}>
              {shown.map((name) => (
                <label key={name} className={styles.amenities_info__label}>
                  <div className={styles.amenities_info__block}>
                    <input
                      type="checkbox"
                      className={styles.amenities_info__input}
                      checked={value.includes(name)}
                      onChange={() => toggle(name)}
                    />
                    <span className={styles.amenities_info__span}>{name}</span>
                  </div>
                </label>
              ))}
            </div>

            {hiddenCount > 0 && (
              <button
                type="button"
                className={styles.amenities_btn}
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? "Show less" : `+${hiddenCount} more`}
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
};
