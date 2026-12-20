import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency";

const AMENITY_OPTIONS = [
  "Pool",
  "Free Wi-Fi",
  "Breakfast",
  "Spa",
  "Fitness center",
  "Restaurant",
  "Sea view",
  "Mountain view",
  "Beach access",
  "Parking",
  "Garden",
  "Pet friendly",
  "Rooftop terrace",
  "Concierge",
];

export default function HotelFilters({
  filters,
  onChange,
  onClear,
  resultCount,
}) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  const toggleAmenity = (value) => {
    const selected = filters.amenities.includes(value);
    set(
      "amenities",
      selected
        ? filters.amenities.filter((item) => item !== value)
        : [...filters.amenities, value],
    );
  };
  return (
    <section className="hotel-filter-panel">
      <div className="hotel-filter-head">
        <span>
          <SlidersHorizontal size={16} /> Refine your stay
        </span>
        <button onClick={onClear}>
          <RotateCcw size={13} /> Clear filters
        </button>
      </div>
      <div className="hotel-filter-controls">
        <label>
          Minimum price <strong>{formatCurrency(filters.minPrice)}</strong>
          <input
            type="range"
            min="800"
            max="30000"
            step="200"
            value={filters.minPrice}
            onChange={(event) => set("minPrice", Number(event.target.value))}
          />
        </label>
        <label>
          Maximum price <strong>{formatCurrency(filters.maxPrice)}</strong>
          <input
            type="range"
            min="800"
            max="30000"
            step="200"
            value={filters.maxPrice}
            onChange={(event) => set("maxPrice", Number(event.target.value))}
          />
        </label>
        <label>
          Minimum rating
          <select
            value={filters.minRating}
            onChange={(event) => set("minRating", Number(event.target.value))}
          >
            <option value="0">Any rating</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
            <option value="4.8">4.8+</option>
          </select>
        </label>
        <label>
          Sort by
          <select
            value={filters.sort}
            onChange={(event) => set("sort", event.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Lowest price</option>
            <option value="price-desc">Highest price</option>
            <option value="rating-desc">Highest rating</option>
          </select>
        </label>
      </div>
      <div className="amenity-filter">
        <span>Amenities</span>
        <div>
          {AMENITY_OPTIONS.map((value) => (
            <button
              key={value}
              className={
                filters.amenities.includes(value)
                  ? "amenity-chip selected"
                  : "amenity-chip"
              }
              onClick={() => toggleAmenity(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <p className="filter-result-count">
        {resultCount} {resultCount === 1 ? "hotel" : "hotels"} found
      </p>
    </section>
  );
}
