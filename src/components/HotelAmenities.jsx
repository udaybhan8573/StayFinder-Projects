import {
  Check,
  Coffee,
  Dumbbell,
  ParkingCircle,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  Wind,
  ConciergeBell,
} from "lucide-react";

const featuredAmenities = [
  { name: "Free Wi-Fi", icon: Wifi, find: ["wi-fi", "wifi"] },
  { name: "Swimming Pool", icon: Waves, find: ["pool"] },
  { name: "Restaurant", icon: Utensils, find: ["restaurant", "dining"] },
  { name: "Parking", icon: ParkingCircle, find: ["parking"] },
  {
    name: "Air Conditioning",
    icon: Wind,
    find: ["air conditioning", "climate"],
  },
  { name: "Gym", icon: Dumbbell, find: ["fitness", "gym"] },
  { name: "Room Service", icon: ConciergeBell, find: ["room service"] },
  { name: "Spa", icon: Sparkles, find: ["spa", "sauna"] },
];

export default function HotelAmenities({ amenities = [] }) {
  const provided = amenities.map((item) => item.toLowerCase());
  const available = featuredAmenities.map((item) => ({
    ...item,
    found: provided.some((value) =>
      item.find.some((term) => value.includes(term)),
    ),
  }));
  const extras = amenities.filter(
    (item) =>
      !available.some((feature) =>
        feature.find.some((term) => item.toLowerCase().includes(term)),
      ),
  );
  return (
    <div className="hotel-amenities-list">
      {available.map(({ name, icon: Icon, found }) => (
        <div
          className={
            found ? "hotel-amenity-detail" : "hotel-amenity-detail unavailable"
          }
          key={name}
        >
          <Icon size={18} />
          <span>{name}</span>
          {found && <Check className="amenity-check" size={14} />}
        </div>
      ))}
      {extras.map((item) => (
        <div className="hotel-amenity-detail" key={item}>
          <Coffee size={18} />
          <span>{item}</span>
          <Check className="amenity-check" size={14} />
        </div>
      ))}
    </div>
  );
}
