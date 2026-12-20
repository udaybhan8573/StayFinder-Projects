import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import HotelCard from "../components/HotelCard";
import HotelFilters from "../components/HotelFilters";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";
import hotels from "../data/hotels";
import { filterAndSortHotels } from "../services/hotelFilters";

const initialFilters = {
  minPrice: 800,
  maxPrice: 30000,
  minRating: 0,
  amenities: [],
  sort: "recommended",
};

export default function ExploreHotels({
  hotelList = hotels,
  loading = false,
  error = "",
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [filters, setFilters] = useState(initialFilters);
  const filteredHotels = useMemo(
    () => filterAndSortHotels(hotelList, query, filters),
    [hotelList, query, filters],
  );
  const search = (value) => setSearchParams(value ? { q: value } : {});
  const clear = () => {
    setFilters(initialFilters);
    setSearchParams({});
  };
  return (
    <main className="page-main explore-hotels-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">A PLACE FOR EVERY PACE</span>
          <h1>Explore hotels.</h1>
          <p>Handpicked places to make wherever you go feel like yours.</p>
        </div>
        <div className="result-badge">
          <span>{filteredHotels.length.toString().padStart(2, "0")}</span> stays
          to explore
        </div>
      </div>
      <SearchBar key={query} compact initialQuery={query} onSearch={search} />
      <HotelFilters
        filters={filters}
        onChange={setFilters}
        onClear={clear}
        resultCount={filteredHotels.length}
      />
      {loading && <Loading label="Loading your stays" />}
      {error && (
        <p className="api-error">
          Community details are temporarily unavailable. Hotel listings remain
          available.
        </p>
      )}
      {!loading && filteredHotels.length > 0 && (
        <div className="hotel-grid explore-grid realistic-hotel-grid">
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
      {!loading && filteredHotels.length === 0 && (
        <div className="empty-state no-hotels-state">
          <div className="no-hotels-icon">
            <Search />
          </div>
          <h3>No Hotels Found</h3>
          <p>
            We couldnâ€™t find a stay matching those details. Try another city
            or clear some filters.
          </p>
          <button className="outline-link" onClick={clear}>
            Clear Filters <ArrowRight size={15} />
          </button>
          <p className="browse-all">
            <Link to="/explore">Browse all destinations</Link>
          </p>
        </div>
      )}
    </main>
  );
}
