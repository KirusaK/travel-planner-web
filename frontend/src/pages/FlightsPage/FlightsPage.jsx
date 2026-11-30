import { useState } from "react";
import { Header } from "../../widgets/Header/Header";
import { CompactBookingForm } from "../../widgets/CompactBookingForm/CompactBookingForm";
import { FlightFilters } from "../../widgets/FlightFilters/FlightFilters";
import { FlightList } from "../../widgets/FlightList/FlightList.jsx";
import { Subscribe } from "../../widgets/Subscribe/Subscribe";
import { Footer } from "../../widgets/Footer/Footer";
import styles from "./FlightsPage.module.scss";
import { getFlights } from "../../shared/api/flights.js"; // ЗМІНА
import { useFetchData } from "../../shared/hooks/useFetchData.js"; // ЗМІНА
import { getFilterBounds } from "../../shared/lib/flightFilters.js"; // ЗМІНА

export const FlightsPage = () => {
  // ЗМІНА: рейси тягнемо тут, а не у FlightList
  const { data: flights, loading, error } = useFetchData(getFlights);
  // ЗМІНА: авіакомпанії з бази
  const bounds = getFilterBounds(flights);

  const [filters, setFilters] = useState({
    price: null,
    departureTime: null,
    rating: 0,
    airlines: [],
    trips: [],
  });

  return (
    <div>
      <div>
        <Header hasShadow={true} />
        <CompactBookingForm />
        <main className={styles.main}>
          {/* ЗМІНА: додав bounds */}
          <FlightFilters
            filters={filters}
            onChange={setFilters}
            bounds={bounds}
          />
          <div>
            {/* ЗМІНА: передаємо flights, loading, error */}
            <FlightList
              flights={flights}
              loading={loading}
              error={error}
              filters={filters}
            />
          </div>
        </main>
        <Subscribe />
        <Footer />
      </div>
    </div>
  );
};
