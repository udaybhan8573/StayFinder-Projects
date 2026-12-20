import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";
import hotels from "../data/hotels";

export default function Home({ hotelList = hotels, reviews = [] }) {
  const navigate = useNavigate();
  return (
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-copy">
          <div className="hero-kicker">
            <span /> A better way to get away
          </div>
          <h1>
            Find Your
            <br />
            <em>Perfect Stay.</em>
          </h1>
          <p>
            Discover amazing hotels and stays
            <br />
            around the world.
          </p>
          <div className="hero-note">
            <span className="note-stars">â˜…â˜…â˜…â˜…â˜…</span>
            <span>
              Loved by travelers
              <br />
              <b>4.9 average rating</b>
            </span>
          </div>
        </div>
        <div className="hero-caption">
          <span>01 / 04</span>
          <i /> Somewhere worth slowing down for
        </div>
      </section>
      <div className="search-overlap">
        <SearchBar
          onSearch={(value) => {
            navigate(
              `/explore${value ? `?q=${encodeURIComponent(value)}` : ""}`,
            );
          }}
        />
      </div>
      <section className="content-section featured">
        <div className="section-title">
          <div>
            <span className="eyebrow">A LITTLE INSPIRATION</span>
            <h2>Popular destinations</h2>
          </div>
          <Link to="/explore" className="text-link">
            Explore all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="destination-tiles home-destinations">
          <Link to="/explore?q=Italy" className="destination-tile">
            <img
              src="https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=85"
              alt="Venice, Italy"
            />
            <span>
              Venice, Italy <small>Canal-side dreaming</small>
            </span>
          </Link>
          <Link to="/explore?q=Mexico" className="destination-tile">
            <img
              src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85"
              alt="Tropical beach in Mexico"
            />
            <span>
              Tulum, Mexico <small>Come for the sunshine</small>
            </span>
          </Link>
          <Link to="/explore?q=Japan" className="destination-tile">
            <img
              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85"
              alt="Kyoto, Japan"
            />
            <span>
              Kyoto, Japan <small>Find your quiet moment</small>
            </span>
          </Link>
        </div>
      </section>
      <section className="content-section">
        <div className="section-title">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured hotels</h2>
          </div>
          <Link to="/explore" className="text-link">
            See all stays <ArrowRight size={16} />
          </Link>
        </div>
        <div className="hotel-grid realistic-hotel-grid">
          {hotelList.slice(0, 4).map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>
      <section className="why-section">
        <div className="why-intro">
          <span className="eyebrow">THE STAYFINDER DIFFERENCE</span>
          <h2>
            Travel well.
            <br />
            Feel at home.
          </h2>
          <p>
            The right place can make a trip. We make finding it feel just as
            good.
          </p>
        </div>
        <div className="why-item">
          <span>01</span>
          <h3>Stays with character</h3>
          <p>
            Thoughtful places chosen for their warmth, personality, and sense of
            place.
          </p>
        </div>
        <div className="why-item">
          <span>02</span>
          <h3>Easy from the start</h3>
          <p>
            Simple search and helpful details make planning feel refreshingly
            clear.
          </p>
        </div>
        <div className="why-item">
          <span>03</span>
          <h3>Made for your kind of trip</h3>
          <p>
            From a weekend reset to a faraway adventure, find a stay that fits.
          </p>
        </div>
      </section>
      {reviews.length > 0 && (
        <section className="api-review-list">
          <h2>Notes from our community</h2>
          {reviews.slice(0, 3).map((item, index) => (
            <article key={item.id}>
              <span className="review-stars">â˜…â˜…â˜…â˜…â˜…</span>
              <p>{item.body}</p>
              <small>
                {item.author?.firstName || "StayFinder traveler"}{" "}
                {item.author?.lastName || ""} Â· Traveler review {index + 1}
              </small>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
