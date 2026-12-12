import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "../../widgets/Header/Header.jsx";
import { CompactStaySearch } from "../../widgets/CompactStaySearch/CompactStaySearch.jsx";
import { HotelFilters } from "../../widgets/HotelFilters/HotelFilters.jsx";
import { Subscribe } from "../../widgets/Subscribe/Subscribe.jsx";
import { Footer } from "../../widgets/Footer/Footer.jsx";
import { HotelList } from "../../widgets/HotelList/HotelList.jsx";
import { getHotels } from "../../shared/api/hotels.js";
import { useFetchData } from "../../shared/hooks/useFetchData.js";
import styles from "./HotelPage.module.scss";

const DEFAULT_FILTERS = {
  price: null, // максимальна ціна або null (без фільтра)
  rating: 0, // 0 = без фільтра, 3 = "3+"
  amenities: [], // назви зручностей з бази
};

export const HotelPage = () => {
  const [params] = useSearchParams();
  const destination = params.get("destination") ?? "";

  const { data: hotels, loading, error } = useFetchData(getHotels);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // змінює одне поле фільтра: updateFilter("rating", 3)
  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div>
      <section>
        <Header hasShadow={true} />
        <CompactStaySearch />
        <main className={styles.main}>
          <HotelFilters
            hotels={hotels}
            filters={filters}
            onChange={updateFilter}
          />
          <div className={styles.main_block}>
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <HotelList
                hotels={hotels}
                filters={filters}
                destination={destination}
              />
            )}
          </div>
        </main>
        <Subscribe />
        <Footer />
      </section>
    </div>
  );
};
