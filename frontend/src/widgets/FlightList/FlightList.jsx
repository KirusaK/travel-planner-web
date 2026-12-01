import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { FlightCard } from "../FlightCard/FlightCard.jsx";
import sprite from "../../shared/assets/icons/symbol-defs.svg";
import styles from "./FlightList.module.scss";
import { filterFlights } from "../../shared/lib/flightFilters.js";

const SORT_OPTIONS = [
  { id: "priceAsc", label: "Price: low to high" },
  { id: "priceDesc", label: "Price: high to low" },
];

// sortBy = null означає порядок як прийшов з бази (Recommended)
const sortFlights = (flights, sortBy) => {
  const sortedFlights = [...flights];
  if (sortBy === "priceAsc") {
    return sortedFlights.sort(
      (flightA, flightB) => flightA.price - flightB.price,
    );
  }
  if (sortBy === "priceDesc") {
    return sortedFlights.sort(
      (flightA, flightB) => flightB.price - flightA.price,
    );
  }
  return sortedFlights;
};

export const FlightList = ({ flights, loading, error, filters }) => {
  const { from, to, flightClass } = useSelector(
    (state) => state.flight.searchParams,
  );

  // хуки мають стояти ДО if (loading) return
  const [sortBy, setSortBy] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // закривати меню при кліку поза ним
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  let result = flights;

  if (from || to) {
    result = result.filter(
      (ticket) =>
        ticket.from.toLowerCase() === from.toLowerCase() &&
        ticket.to.toLowerCase() === to.toLowerCase() &&
        ticket.flightClass.toLowerCase() === flightClass.toLowerCase(),
    );
  }

  // спочатку фільтри, потім сортування
  const filteredTickets = sortFlights(filterFlights(result, filters), sortBy);

  const currentLabel =
    SORT_OPTIONS.find((option) => option.id === sortBy)?.label ?? "Recommended";

  const toggleMenu = () => setIsMenuOpen((prevIsOpen) => !prevIsOpen);

  const selectSort = (sortId) => {
    setSortBy(sortId);
    setIsMenuOpen(false);
  };

  return (
    <div>
      <div className={styles.sorting_results}>
        <p>
          <strong>Showing {filteredTickets.length} of</strong>{" "}
          <span>{flights.length} places</span>
        </p>

        <div className={styles.sorting_selectWrapper} ref={menuRef}>
          <p onClick={toggleMenu}>
            Sort by <strong>{currentLabel}</strong>
          </p>
          <svg
            width={18}
            height={18}
            onClick={toggleMenu}
            className={`${styles.sorting_icon} ${isMenuOpen ? styles.sorting_icon_open : ""}`}
          >
            <use href={sprite + "#icon-chevron_down"} />
          </svg>

          {isMenuOpen && (
            <ul className={styles.sorting_menu}>
              {SORT_OPTIONS.map((option) => (
                <li
                  key={option.id}
                  onClick={() => selectSort(option.id)}
                  className={`${styles.sorting_option} ${option.id === sortBy ? styles.sorting_option_active : ""}`}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <section className={styles.flightCards_container}>
        {filteredTickets.map((ticket) => (
          <FlightCard key={ticket.id} item={ticket} />
        ))}
      </section>

      <button className={styles.flightCard_last__btn}>Show more results</button>
    </div>
  );
};
