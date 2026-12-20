import { useState } from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85";

export default function HotelImage({ src, alt, className = "" }) {
  const [image, setImage] = useState(src);
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span className="image-placeholder" aria-hidden="true" />}
      <img
        className={className}
        src={image}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (image !== FALLBACK_IMAGE) {
            setLoaded(false);
            setImage(FALLBACK_IMAGE);
          } else setLoaded(true);
        }}
      />
    </>
  );
}
