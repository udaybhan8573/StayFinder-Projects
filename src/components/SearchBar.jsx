import { useState } from "react";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";

export default function SearchBar({
  compact = false,
  initialQuery = "",
  onSearch,
}) {
  const [place, setPlace] = useState(initialQuery);
  const [guests, setGuests] = useState("2 guests");
  return (
    <form
      className={`search-bar ${compact ? "search-compact" : ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch?.(place.trim());
      }}
    >
      <label className="search-field destination-field">
        <MapPin size={18} />
        <span>
          <small>Destination</small>
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder="City, country, or hotel"
            aria-label="Search city, country, or hotel name"
          />
        </span>
      </label>
      <label className="search-field">
        <CalendarDays size={18} />
        <span>
          <small>Check in</small>
          <input aria-label="Check in" type="date" />
        </span>
      </label>
      <label className="search-field">
        <CalendarDays size={18} />
        <span>
          <small>Check out</small>
          <input aria-label="Check out" type="date" />
        </span>
      </label>
      <label className="search-field guest-field">
        <Users size={18} />
        <span>
          <small>Guests</small>
          <select
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
          >
            {["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"].map(
              (value) => (
                <option key={value}>{value}</option>
              ),
            )}
          </select>
        </span>
      </label>
      <button className="search-button" type="submit">
        <Search size={18} />
        <span>Search hotels</span>
      </button>
    </form>
  );
}
