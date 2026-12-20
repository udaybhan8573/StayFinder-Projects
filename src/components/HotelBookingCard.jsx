import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { calculateStay, saveDemoBooking } from "../services/bookings";
import { formatCurrency } from "../utils/formatCurrency";

const today = () => new Date().toISOString().slice(0, 10);

export default function HotelBookingCard({ hotel, user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    rooms: "1",
  });
  const [error, setError] = useState("");
  const estimate = useMemo(() => {
    if (!form.checkIn || !form.checkOut) return { nights: 0, total: 0 };
    try {
      return calculateStay({
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        pricePerNight: hotel.pricePerNight,
        rooms: form.rooms,
      });
    } catch {
      return { nights: 0, total: 0 };
    }
  }, [form.checkIn, form.checkOut, form.rooms, hotel.pricePerNight]);
  const { nights, total } = estimate;
  const update = (event) => {
    setError("");
    setForm({ ...form, [event.target.name]: event.target.value });
  };
  const reserve = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    if (nights < 1) {
      setError("Choose a check-out date after check-in.");
      return;
    }
    if (Number(form.rooms) > hotel.availableRooms) {
      setError("There are not enough rooms available for this stay.");
      return;
    }
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          authMessage: "Log in or create an account to reserve this stay.",
        },
      });
      return;
    }
    const booking = {
      bookingId: `SF-${Date.now().toString().slice(-7)}`,
      hotelId: hotel.id,
      hotel: {
        id: hotel.id,
        name: hotel.name,
        location: hotel.location,
        image: hotel.mainImage,
        price: hotel.pricePerNight,
        rating: hotel.rating,
        type: hotel.roomType,
      },
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      nights,
      guests: Number(form.guests),
      rooms: Number(form.rooms),
      subtotal: total,
      serviceFee: 0,
      total,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };
    try {
      saveDemoBooking(booking);
      navigate("/bookings", {
        state: {
          bookingConfirmed: true,
          hotelName: hotel.name,
          bookingId: booking.bookingId,
        },
      });
    } catch {
      setError(
        "Your browser could not save this demo booking. Check local storage settings and try again.",
      );
    }
  };
  return (
    <aside className="hotel-reservation-card">
      <div className="reservation-price">
        <strong>{formatCurrency(hotel.pricePerNight)}</strong>
        <span> / night</span>
      </div>
      <p className="reservation-availability">
        {hotel.availableRooms} rooms currently available
      </p>
      <form onSubmit={reserve}>
        <div className="reservation-dates">
          <label>
            <CalendarDays size={15} />
            Check-in
            <input
              name="checkIn"
              type="date"
              min={today()}
              value={form.checkIn}
              onChange={update}
              required
            />
          </label>
          <label>
            <CalendarDays size={15} />
            Check-out
            <input
              name="checkOut"
              type="date"
              min={form.checkIn || today()}
              value={form.checkOut}
              onChange={update}
              required
            />
          </label>
        </div>
        <div className="reservation-counts">
          <label>
            <span>
              <Users size={15} /> Guests
            </span>
            <select name="guests" value={form.guests} onChange={update}>
              {Array.from({ length: 8 }, (_, index) => index + 1).map(
                (count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ),
              )}
            </select>
          </label>
          <label>
            <span>Rooms</span>
            <select name="rooms" value={form.rooms} onChange={update}>
              {Array.from(
                { length: Math.min(hotel.availableRooms, 8) },
                (_, index) => index + 1,
              ).map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "room" : "rooms"}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="reservation-total">
          <span>
            {nights > 0
              ? `${formatCurrency(hotel.pricePerNight)} Ã— ${nights} ${nights === 1 ? "night" : "nights"} Ã— ${form.rooms} ${Number(form.rooms) === 1 ? "room" : "rooms"}`
              : "Total estimate"}
          </span>
          <strong>{nights > 0 ? formatCurrency(total) : "Choose dates"}</strong>
        </div>
        {error && (
          <p className="reservation-error" role="alert">
            {error}
          </p>
        )}
        <button className="primary-button reserve-button" type="submit">
          Reserve Now <ArrowRight size={16} />
        </button>
        <small className="reservation-note">
          Demo reservation only Â· No payment is taken
        </small>
      </form>
    </aside>
  );
}
