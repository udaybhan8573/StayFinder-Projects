export function calculateStay({ checkIn, checkOut, pricePerNight, rooms = 1 }) {
  const start = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);
  const nights = Math.round((end - start) / 86400000);
  if (!Number.isFinite(nights) || nights < 1)
    throw new Error("Check-out must be after check-in.");
  if (!Number.isInteger(Number(rooms)) || Number(rooms) < 1)
    throw new Error("Choose at least one room.");
  const subtotal = Number(pricePerNight) * nights * Number(rooms);
  return { nights, subtotal, total: subtotal };
}

export function saveDemoBooking(booking, storage = localStorage) {
  const bookings = JSON.parse(storage.getItem("stayfinder-bookings") || "[]");
  storage.setItem(
    "stayfinder-bookings",
    JSON.stringify([booking, ...bookings]),
  );
  return booking;
}

export function readDemoBookings(storage = localStorage) {
  try {
    return JSON.parse(storage.getItem("stayfinder-bookings") || "[]");
  } catch {
    return [];
  }
}
