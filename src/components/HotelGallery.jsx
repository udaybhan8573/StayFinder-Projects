import { useState } from "react";
import HotelImage from "./HotelImage";

export default function HotelGallery({ hotel }) {
  const gallery = hotel.galleryImages?.length
    ? hotel.galleryImages
    : [hotel.mainImage];
  const [selected, setSelected] = useState(0);
  const current = gallery[selected] || hotel.mainImage;
  return (
    <section
      className="hotel-detail-gallery"
      aria-label={`${hotel.name} photo gallery`}
    >
      <div className="hotel-gallery-main">
        <HotelImage
          key={current}
          src={current}
          alt={`${hotel.name} view ${selected + 1}`}
        />
        <span className="hotel-gallery-count">
          {selected + 1} / {gallery.length}
        </span>
      </div>
      <div className="hotel-gallery-thumbnails">
        {gallery
          .map((src, index) => ({ src, index }))
          .filter((item) => item.index !== selected)
          .slice(0, 4)
          .map(({ src, index }) => (
            <button
              key={`${src}-${index}`}
              onClick={() => setSelected(index)}
              className="hotel-gallery-thumb"
              aria-label={`Show hotel photo ${index + 1}`}
              aria-pressed={false}
            >
              <HotelImage
                src={src}
                alt={`${hotel.name} thumbnail ${index + 1}`}
              />
            </button>
          ))}
      </div>
    </section>
  );
}
