import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  MapPin,
  Menu,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import hotels from "./data/hotels";
import { fetchDemoCommunity } from "./services/api";
import StayFinderHome from "./pages/Home";
import ExploreHotels from "./pages/ExploreHotels";
import HotelGallery from "./components/HotelGallery";
import HotelAmenities from "./components/HotelAmenities";
import HotelBookingCard from "./components/HotelBookingCard";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import { ForgotPasswordPage, LoginPage, SignupPage } from "./pages/AuthPages";
import { formatCurrency } from "./utils/formatCurrency";
import {
  logoutDemoUser,
  readCurrentDemoUser,
  saveCurrentDemoUser,
} from "./services/auth";
import { readDemoBookings, saveDemoBooking } from "./services/bookings";

const photo = (id, w = 900) =>
  id?.startsWith("http")
    ? id
    : "https://images.unsplash.com/" +
      id +
      "?auto=format&fit=crop&w=" +
      w +
      "&q=85";
function Header({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => {
    onLogout();
    setOpen(false);
    navigate("/");
  };
  return (
    <header className="header">
      <div className="nav-wrap">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <MapPin size={18} fill="currentColor" />
          </span>
          stayfinder<span className="brand-dot">.</span>
        </Link>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          {user && <NavLink to="/bookings">My Bookings</NavLink>}
          {user && <NavLink to="/profile">Profile</NavLink>}
          <NavLink to="/about">About</NavLink>
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/profile" className="nav-user">
                <span className="nav-user-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
                <span>{user.name}</span>
              </Link>
              <button className="nav-logout" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link className="nav-login" to="/login">
                Log in
              </Link>
              <Link className="nav-join" to="/register">
                Sign up <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </div>
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function HotelDetail({ hotelList = hotels, user }) {
  const { id } = useParams();
  const h = hotelList.find((item) => item.id === id);
  if (!h)
    return (
      <main className="page-main hotel-not-found">
        <span className="eyebrow">THIS STAY HAS MOVED ON</span>
        <h1>Hotel Not Found</h1>
        <p>
          We couldn�t find that hotel. Explore our stays to find another place
          to land.
        </p>
        <Link to="/explore" className="primary-button">
          Explore hotels <ArrowRight size={16} />
        </Link>
      </main>
    );
  return (
    <main className="page-main detail-main">
      <Link to="/explore" className="back-link">
        ? Back to stays
      </Link>
      <div className="detail-heading">
        <div>
          <span className="eyebrow">{h.roomType.toUpperCase()}</span>
          <h1>{h.name}</h1>
          <p>
            <MapPin size={15} /> {h.city}, {h.country}{" "}
            <span className="inline-rating">
              <Star size={14} fill="currentColor" /> {h.rating} �{" "}
              {h.totalReviews.toLocaleString()} reviews
            </span>
          </p>
        </div>
        <span className="detail-place-type">
          {h.availableRooms} rooms available
        </span>
      </div>
      <HotelGallery key={h.id} hotel={h} />
      <div className="hotel-details-columns">
        <div className="hotel-details-main">
          <section className="detail-content-section">
            <span className="eyebrow">WELCOME TO {h.city.toUpperCase()}</span>
            <h2>Stay somewhere a little special</h2>
            <p className="hotel-description-full">{h.description}</p>
            <div className="hotel-check-times">
              <div>
                <span>CHECK-IN</span>
                <strong>From 3:00 PM</strong>
              </div>
              <div>
                <span>CHECK-OUT</span>
                <strong>Until 11:00 AM</strong>
              </div>
              <div>
                <span>AVAILABILITY</span>
                <strong>{h.availableRooms} rooms remaining</strong>
              </div>
            </div>
          </section>
          <section className="detail-content-section">
            <span className="eyebrow">MAKE YOURSELF AT HOME</span>
            <h2>Rooms for your kind of trip</h2>
            <div className="room-type-card">
              <div className="room-type-icon">
                <Check size={18} />
              </div>
              <div>
                <h3>{h.roomType}</h3>
                <p>
                  Comfortable guest room � private bathroom � climate control
                </p>
                <span>{h.availableRooms} rooms currently available</span>
              </div>
            </div>
          </section>
          <section className="detail-content-section">
            <span className="eyebrow">THOUGHTFUL DETAILS</span>
            <h2>Hotel amenities</h2>
            <HotelAmenities amenities={h.amenities} />
          </section>
        </div>
        <HotelBookingCard hotel={h} user={user} />
      </div>
    </main>
  );
}
function Booking({ hotelList = hotels }) {
  const { id } = useParams();
  const h =
    hotelList.find((x) => x.id === id) ||
    hotels.find((x) => x.id === id) ||
    hotels[0];
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
    rooms: 1,
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const nights =
    form.checkIn && form.checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(`${form.checkOut}T12:00:00`) -
              new Date(`${form.checkIn}T12:00:00`)) /
              86400000,
          ),
        )
      : 0;
  const subtotal = Number(h.price) * nights * Number(form.rooms);
  const serviceFee = nights ? Math.round(subtotal * 0.08) : 0;
  const total = subtotal + serviceFee;
  const today = new Date().toISOString().slice(0, 10);
  if (done)
    return (
      <main className="page-main success-page">
        <div className="success-icon">
          <Check />
        </div>
        <span className="eyebrow">DEMO BOOKING SAVED</span>
        <h1>Your trip is on the list.</h1>
        <p>
          Your reservation at {h.name} has been saved on this device. No payment
          was processed.
        </p>
        <Link to="/bookings" className="primary-button">
          View my bookings <ArrowRight size={16} />
        </Link>
      </main>
    );
  return (
    <main className="page-main booking-page">
      <Link to={`/hotel/${h.id}`} className="back-link">
        ? Back to stay
      </Link>
      <span className="eyebrow">YOUR STAY, YOUR WAY</span>
      <h1>Complete your booking.</h1>
      <div className="booking-layout">
        <form
          className="guest-form"
          onSubmit={(e) => {
            e.preventDefault();
            const booking = {
              bookingId: `SF-${Date.now().toString().slice(-7)}`,
              hotelId: h.id,
              hotel: {
                id: h.id,
                name: h.name,
                location: h.location,
                image: h.image,
                price: h.price,
                rating: h.rating,
                type: h.type,
              },
              name: form.name,
              email: form.email,
              checkIn: form.checkIn,
              checkOut: form.checkOut,
              nights,
              guests: Number(form.guests),
              rooms: Number(form.rooms),
              subtotal,
              serviceFee,
              total,
              status: "Confirmed",
              createdAt: new Date().toISOString(),
            };
            saveDemoBooking(booking);
            setDone(true);
          }}
        >
          <section>
            <h2>Guest details</h2>
            <label>
              Guest name
              <input
                name="name"
                value={form.name}
                onChange={change}
                required
                placeholder="Name on the booking"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={change}
                required
                placeholder="you@example.com"
              />
            </label>
          </section>
          <section>
            <h2>Your dates and guests</h2>
            <div className="form-pair">
              <label>
                Check-in
                <input
                  name="checkIn"
                  type="date"
                  min={today}
                  value={form.checkIn}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Check-out
                <input
                  name="checkOut"
                  type="date"
                  min={form.checkIn || today}
                  value={form.checkOut}
                  onChange={change}
                  required
                />
              </label>
            </div>
            <div className="form-pair">
              <label>
                Number of guests
                <select name="guests" value={form.guests} onChange={change}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Number of rooms
                <select name="rooms" value={form.rooms} onChange={change}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "room" : "rooms"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
          <p className="demo-note">
            <ShieldCheck size={17} /> Frontend demo only. No payment will be
            collected.
          </p>
          <button className="primary-button" type="submit">
            Confirm Booking <ArrowRight size={16} />
          </button>
        </form>
        <aside className="booking-summary">
          <img src={photo(h.image, 500)} alt={h.name} />
          <div className="summary-copy">
            <span>
              {h.type} � {h.location}
            </span>
            <h3>{h.name}</h3>
            <span className="inline-rating">
              <Star size={14} fill="currentColor" /> {h.rating}
            </span>
          </div>
          <div className="booking-price-line">
            <span>Price per night</span>
            <b>{formatCurrency(h.price)}</b>
          </div>
          <div className="cost-line">
            <span>
              {formatCurrency(h.price)} � {nights}{" "}
              {nights === 1 ? "night" : "nights"} � {form.rooms}{" "}
              {Number(form.rooms) === 1 ? "room" : "rooms"}
            </span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {nights > 0 && (
            <div className="cost-line">
              <span>Stay service fee</span>
              <span>{formatCurrency(serviceFee)}</span>
            </div>
          )}
          <div className="cost-total">
            <b>{nights ? "Total estimate" : "Choose dates for total"}</b>
            <b>{nights ? formatCurrency(total) : "�"}</b>
          </div>
        </aside>
      </div>
    </main>
  );
}
function Bookings({ hotelList = hotels }) {
  const location = useLocation();
  const items = readDemoBookings();
  return (
    <main className="page-main">
      <span className="eyebrow">YOUR TRAVEL PLANS</span>
      <h1 className="page-title">My bookings.</h1>
      <p className="page-subtitle">Every good trip starts somewhere.</p>
      {location.state?.bookingConfirmed && (
        <div className="booking-confirmation" role="status">
          <Check size={18} />
          <span>
            <strong>Booking confirmed</strong> for {location.state.hotelName}.
            Reference {location.state.bookingId}.
          </span>
        </div>
      )}
      {items.length ? (
        <div className="booking-list">
          {items.map((b, i) => {
            const h =
              b.hotel ||
              hotelList.find((x) => x.id === (b.hotelId || b.id)) ||
              hotels.find((x) => x.id === (b.hotelId || b.id)) ||
              hotels[0];
            return (
              <article
                className="booking-item booking-item-full"
                key={b.bookingId || i}
              >
                <img src={photo(h.image, 500)} alt={h.name} />
                <div className="booking-item-content">
                  <span className="eyebrow">
                    {b.status || "Confirmed"} � {b.bookingId || b.date}
                  </span>
                  <h3>{h.name}</h3>
                  <p>{h.location}</p>
                  {b.checkIn && (
                    <p className="booking-dates">
                      {b.checkIn} � {b.checkOut} � {b.nights}{" "}
                      {b.nights === 1 ? "night" : "nights"}
                    </p>
                  )}
                  <div className="booking-meta">
                    <span>{b.guests || 2} guests</span>
                    <span>
                      {b.rooms || 1}{" "}
                      {Number(b.rooms || 1) === 1 ? "room" : "rooms"}
                    </span>
                    {b.total != null && (
                      <strong>{formatCurrency(b.total)} total</strong>
                    )}
                  </div>
                  <Link to={`/hotel/${h.id}`} className="text-link">
                    View stay <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bookings-empty">
          <div className="empty-icon">
            <CalendarDays />
          </div>
          <h2>Your next chapter is unwritten.</h2>
          <p>
            Save a spot somewhere wonderful. Your demo bookings will show up
            here.
          </p>
          <Link to="/explore" className="primary-button">
            Explore stays <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </main>
  );
}
function InfoPage({ contact = false }) {
  return (
    <main className="page-main info-page">
      <span className="eyebrow">
        {contact ? "WE’RE HERE TO HELP" : "A LITTLE ABOUT US"}
      </span>
      <h1>
        {contact
          ? "Let’s make your trip easy."
          : "Travel should feel like you."}
      </h1>
      <p className="info-lede">
        {contact
          ? "Questions, ideas, or a little help planning? Send our friendly team a note."
          : "We believe the best stays aren’t just places to sleep. They’re part of the story you bring home."}
      </p>
      {contact ? (
        <div className="contact-grid">
          <div className="contact-detail">
            <span>EMAIL</span>
            <a href="mailto:hello@stayfinder.example">
              hello@stayfinder.example
            </a>
            <p>We usually reply within one business day.</p>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.reset();
              alert("Thanks for reaching out! (Demo message)");
            }}
          >
            <label>
              Your name
              <input required placeholder="Your name" />
            </label>
            <label>
              Email address
              <input required type="email" placeholder="you@example.com" />
            </label>
            <label>
              Your message
              <textarea required rows="4" placeholder="How can we help?" />
            </label>
            <button className="primary-button">
              Send a message <ArrowRight size={16} />
            </button>
          </form>
        </div>
      ) : (
        <div className="about-banner">
          <img src={photo("photo-1470770841072-f978cf4d019e", 1500)} />
          <div>
            <span className="eyebrow">A WORLD OF GOOD PLACES</span>
            <h2>
              Less searching.
              <br />
              More feeling there.
            </h2>
            <p>
              StayFinder brings the world’s most thoughtful stays a little
              closer. We’re here for the hidden courtyard, the perfect morning
              light, and the wonderful people who make a place feel like yours.
            </p>
            <Link to="/explore" className="primary-button">
              Find a place to belong <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <MapPin size={18} fill="currentColor" />
            </span>
            stayfinder<span className="brand-dot">.</span>
          </Link>
          <p>
            Find your kind of stay.
            <br />
            And a little more of yourself.
          </p>
        </div>
        <div className="footer-col">
          <span>EXPLORE</span>
          <Link to="/explore">All stays</Link>
          <Link to="/bookings">My bookings</Link>
        </div>
        <div className="footer-col">
          <span>STAYFINDER</span>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div className="footer-side">
          Your somewhere, anywhere.
          <br />
          <span>Made for the way you want to travel.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 StayFinder. Made for going places.</span>
        <span>Find well. Feel at home.</span>
      </div>
    </footer>
  );
}
function AppLayout() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(() => readCurrentDemoUser());
  useEffect(() => {
    let active = true;
    fetchDemoCommunity()
      .then((data) => {
        if (active) setReviews(data.comments);
      })
      .catch((err) => {
        if (active)
          setError(err.message || "Community data could not be loaded.");
      });
    return () => {
      active = false;
    };
  }, []);
  const login = (user) => {
    saveCurrentDemoUser(user);
    setCurrentUser(user);
  };
  const updateUser = (user) => {
    saveCurrentDemoUser(user);
    setCurrentUser(user);
  };
  const logout = () => {
    logoutDemoUser();
    setCurrentUser(null);
  };
  return (
    <>
      <Header user={currentUser} onLogout={logout} />
      <Routes>
        <Route
          path="/"
          element={<StayFinderHome hotelList={hotels} reviews={reviews} />}
        />
        <Route
          path="/explore"
          element={<ExploreHotels hotelList={hotels} error={error} />}
        />
        <Route
          path="/hotel/:id"
          element={<HotelDetail hotelList={hotels} user={currentUser} />}
        />
        <Route
          path="/booking/:id"
          element={
            <ProtectedRoute user={currentUser}>
              <Booking hotelList={hotels} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute user={currentUser}>
              <Bookings hotelList={hotels} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={currentUser}>
              <Profile
                user={currentUser}
                onUpdate={updateUser}
                onLogout={logout}
              />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage onLogin={login} />} />
        <Route path="/register" element={<SignupPage onLogin={login} />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/about" element={<InfoPage />} />
        <Route path="/contact" element={<InfoPage contact />} />
        <Route
          path="*"
          element={<StayFinderHome hotelList={hotels} reviews={reviews} />}
        />
      </Routes>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
