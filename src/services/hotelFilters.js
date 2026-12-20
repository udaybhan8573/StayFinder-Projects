export function filterAndSortHotels(hotels, query, filters) {
  const normalized = query.trim().toLowerCase();
  const results = hotels.filter((hotel) => {
    const matchesPlace =
      `${hotel.name} ${hotel.city} ${hotel.country} ${hotel.location}`
        .toLowerCase()
        .includes(normalized);
    const matchesPrice =
      Number(hotel.pricePerNight) >= filters.minPrice &&
      Number(hotel.pricePerNight) <= filters.maxPrice;
    const matchesRating = Number(hotel.rating) >= filters.minRating;
    const matchesAmenities = filters.amenities.every((item) =>
      hotel.amenities.includes(item),
    );
    return matchesPlace && matchesPrice && matchesRating && matchesAmenities;
  });
  if (filters.sort === "price-asc")
    results.sort((a, b) => a.pricePerNight - b.pricePerNight);
  if (filters.sort === "price-desc")
    results.sort((a, b) => b.pricePerNight - a.pricePerNight);
  if (filters.sort === "rating-desc")
    results.sort((a, b) => b.rating - a.rating);
  return results;
}
