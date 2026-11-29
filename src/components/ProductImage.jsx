import { useState } from "react";

// Shows a text fallback if the image is missing or fails to load
function ProductImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className="text-sm text-neutral-500">Image unavailable</span>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default ProductImage;