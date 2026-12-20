import { useState } from "react";
import {
  BedDouble,
  CarFront,
  Check,
  Coffee,
  Dumbbell,
  Heart,
  MapPin,
  Mountain,
  PawPrint,
  Sparkles,
  Star,
  Trees,
  Utensils,
  Waves,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";
import HotelImage from "./HotelImage";
import { formatCurrency } from "../utils/formatCurrency";

function AmenityIcon({ name }) {
  const value = name.toLowerCase();
  if (value.includes("wifi")) return <Wifi size={13} />;
  if (
    value.includes("pool") ||
    value.includes("beach") ||
    value.includes("sea") ||
    value.includes("ocean")
  )
    return <Waves size={13} />;
  if (value.includes("breakfast") || value.includes("tea"))
    return <Coffee size={13} />;
  if (value.includes("fitness")) return <Dumbbell size={13} />;
  if (
    value.includes("restaurant") ||
    value.includes("bar") ||
    value.includes("room service")
  )
    return <Utensils size={13} />;
  if (value.includes("mountain")) return <Mountain size={13} />;
  if (value.includes("garden") || value.includes("courtyard"))
    return <Trees size={13} />;
  if (value.includes("spa") || value.includes("sauna"))
    return <Sparkles size={13} />;
  if (value.includes("parking")) return <CarFront size={13} />;
  if (value.includes("pet")) return <PawPrint size={13} />;
  if (value.includes("room")) return <BedDouble size={13} />;
  return <Check size={13} />;
}

export default function HotelCard({ hotel }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="hotel-card realistic-hotel-card">
      <div className="hotel-card-visual">
        <Link to={`/hotel/${hotel.id}`} className="card-photo hotel-card-photo">
          <HotelImage
            src={hotel.mainImage}
            alt={`${hotel.name} in ${hotel.city}`}
          />
          <span className="card-tag">{hotel.tag}</span>
        </Link>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={() => setSaved(!saved)}
          aria-label={saved ? "Remove saved hotel" : "Save hotel"}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-info">
        <div className="hotel-card-heading">
          <Link to={`/hotel/${hotel.id}`}>
            <h3>{hotel.name}</h3>
          </Link>
          <span className="card-rating">
            <Star size={14} fill="currentColor" />{" "}
            {Number(hotel.rating).toFixed(1)}
          </span>
        </div>
        <p className="hotel-card-location">
          <MapPin size={14} />
          <span>
            {hotel.city}, {hotel.country}
          </span>
        </p>
        <p className="hotel-card-description">{hotel.description}</p>
        <div className="hotel-card-amenities">
          {hotel.amenities.slice(0, 3).map((item) => (
            <span className="hotel-amenity" key={item}>
              <AmenityIcon name={item} />
              {item}
            </span>
          ))}
        </div>
        <div className="hotel-review-count">
          <span className="review-stars">★★★★★</span>
          <span>{hotel.totalReviews.toLocaleString()} reviews</span>
        </div>
        <div className="hotel-card-bottom">
          <p className="hotel-nightly-price">
            <strong>{formatCurrency(hotel.pricePerNight)}</strong>
            <span> / night</span>
          </p>
          <div className="hotel-card-actions">
            <Link className="hotel-card-details" to={`/hotel/${hotel.id}`}>
              View Details
            </Link>
            <Link className="hotel-card-book" to={`/booking/${hotel.id}`}>
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
