import { useEffect, useRef, useState } from "react";
import { HotelCard } from "../HotelCard/HotelCard.jsx";
import sprite from "../../shared/assets/icons/symbol-defs.svg";
import styles from "./HotelList.module.scss";
import {
  applyFilters,
  atLeast,
  atMost,
  hasAll,
} from "../../shared/lib/filterRules.js";

const SORT_OPTIONS = [
  { id: "priceAsc", label: "Price: low to high" },
  { id: "priceDesc", label: "Price: high to low" },
];

const hotelRules = {
  price: atMost((hotel) => hotel.pricePerNight),
  rating: atLeast((hotel) => hotel.rating ?? 0),
  amenities: hasAll((hotel) => hotel.amenities),
};

// sortBy = null означає порядок як прийшов з бази (Recommended)
const sortHotels = (hotels, sortBy) => {
  const sortedHotels = [...hotels];
  if (sortBy === "priceAsc") {
    return sortedHotels.sort(
      (hotelA, hotelB) => hotelA.pricePerNight - hotelB.pricePerNight,
    );
  }
  if (sortBy === "priceDesc") {
    return sortedHotels.sort(
      (hotelA, hotelB) => hotelB.pricePerNight - hotelA.pricePerNight,
    );
  }
  return sortedHotels;
};

export const HotelList = ({ hotels = [], filters = {}, destination = "" }) => {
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

  // пошук по назві, адресі й опису, без урахування регістру
  const searchQuery = destination.trim().toLowerCase();

  const foundHotels = searchQuery
    ? hotels.filter((hotel) =>
        [hotel.name, hotel.address, hotel.description]
          .join(" ")
          .toLowerCase()
          .includes(searchQuery),
      )
    : hotels;

  // спочатку пошук, потім фільтри, потім сортування
  const filteredHotels = applyFilters(foundHotels, filters, hotelRules);
  const visibleHotels = sortHotels(filteredHotels, sortBy);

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
          <strong>Showing {visibleHotels.length} of</strong>{" "}
          <span>{hotels.length} places</span>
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

      <section className={styles.hotelCard_container}>
        {visibleHotels.map((hotel) => (
          <HotelCard key={hotel.id} item={hotel} />
        ))}
      </section>
    </div>
  );
};
