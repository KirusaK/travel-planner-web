import { FilterPrice } from "../../shared/ui/FilterPrice/FilterPrice.jsx";
import { Rating } from "../../shared/ui/Rating/Rating.jsx";
import { Freebies } from "../../shared/ui/Freebies/Freebies.jsx";
import { Amenities } from "../../shared/ui/Amenities/Amenities.jsx";
import { getRange } from "../../shared/lib/filterRules.js";
import styles from "./HotelFilters.module.scss";

export const HotelFilters = ({ hotels = [], filters, onChange }) => {
  const { min, max } = getRange(hotels, (hotel) => hotel.pricePerNight);
  const hasHotels = hotels.length > 0;

  return (
    <div>
      <section className={styles.HotelFilters}>
        <FilterPrice
          min={hasHotels ? Math.floor(min) : 50}
          max={hasHotels ? Math.ceil(max) : 1200}
          value={filters.price}
          onChange={(value) => onChange("price", value)}
        />
        <Rating
          value={filters.rating}
          onChange={(value) => onChange("rating", value)}
        />
        <Freebies
          value={filters.amenities}
          onChange={(value) => onChange("amenities", value)}
        />
        <Amenities
          hotels={hotels}
          value={filters.amenities}
          onChange={(value) => onChange("amenities", value)}
        />
      </section>
    </div>
  );
};
