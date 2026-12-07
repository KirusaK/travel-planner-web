import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFlightSearch } from "../../app/store/reducer/flightSlice.js";
import { TripSelect } from "../BookingForm/ui/TripSelect/TripSelect";
import { PassengerSelect } from "../BookingForm/ui/PassengerSelect/PassengerSelect";
import sprite from "../../shared/assets/icons/symbol-defs.svg";
import styles from "./CompactBookingForm.module.scss";

// Шукає у store слайс з даними пошуку польотів
// (або сам слайс, або його поле "search"), незалежно від назви ключа.
const findSavedSearch = (state) => {
  for (const slice of Object.values(state)) {
    if (!slice || typeof slice !== "object") continue;

    if ("flightClass" in slice || "passenger" in slice) return slice;

    const nested = slice.search;
    if (
      nested &&
      typeof nested === "object" &&
      ("flightClass" in nested || "passenger" in nested)
    ) {
      return nested;
    }
  }
  return null;
};

export const CompactBookingForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Те, що користувач шукав раніше
  const saved = useSelector(findSavedSearch);

  // Локальні стейти, початкові значення беруться зі store
  const [routeInput, setRouteInput] = useState(
    saved?.from || saved?.to ? `${saved.from ?? ""} - ${saved.to ?? ""}` : "",
  ); // Поле From - to
  const [tripType, setTripType] = useState(saved?.trip ?? ""); // Поле Trip
  const [dates, setDates] = useState(saved?.depart ?? ""); // Поле Depart - Return
  const [passengerType, setPassengerType] = useState({
    count: saved?.passenger || 1,
    class: saved?.flightClass || "Economy",
  }); // Поле Passenger - Class

  const handleSubmit = (e) => {
    e.preventDefault();

    const [cityFrom, cityTo] = routeInput.split("-").map((str) => str.trim());

    const searchPayload = {
      from: cityFrom || "",
      to: cityTo || "",
      trip: tripType,
      depart: dates,
      return: "",
      passenger: passengerType.count,
      flightClass: passengerType.class,
    };

    dispatch(setFlightSearch(searchPayload));
    navigate("/FlightsPage");

    console.log("Данные отправлены в store: ", searchPayload);
  };

  return (
    <section className={styles.wrapper}>
      <form className={styles.wrapper_container} onSubmit={handleSubmit}>
        {/* Поле From-To */}
        <div className={styles.wrapper_from}>
          <div className={styles.wrapper_from_input}>
            <label className={styles.wrapper_from_label}>From - To</label>
            <input
              type="text"
              className={styles.wrapper_from_input_field}
              value={routeInput}
              onChange={(e) => setRouteInput(e.target.value)}
            />
            <svg width={24} height={24} className={styles.wrapper_from_icon}>
              <use href={sprite + "#icon-ion_swap-horizontal"}></use>
            </svg>
          </div>
        </div>
        {/* Поле Trip */}
        <TripSelect value={tripType} onChange={setTripType} />
        {/* Поле Depart-Return */}
        <div className={styles.wrapper_depart}>
          <div className={styles.wrapper_depart_input}>
            <label className={styles.wrapper_depart_label}>
              Depart- Return
            </label>
            <input
              type="date"
              className={styles.wrapper_depart_input_field}
              value={dates}
              onChange={(e) => setDates(e.target.value)}
            />
          </div>
        </div>
        {/* Поле Passengers - Class */}
        <PassengerSelect
          value={passengerType}
          onChange={setPassengerType}
          className={styles.wrapper_passengers_compact}
        />

        <button className={styles.wrapper_submit} type="submit">
          <svg width={24} height={24}>
            <use href={sprite + "#icon-Search"}></use>
          </svg>
        </button>
      </form>
    </section>
  );
};
