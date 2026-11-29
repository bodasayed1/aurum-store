import { useState } from "react";

const MAX_RETRIES = 3;

function ProductImage({ src, alt, className = "" }) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className="text-sm text-neutral-500">Image unavailable</span>;
  }

  const handleError = () => {
    if (attempt >= MAX_RETRIES) {
      setFailed(true);
      return;
    }
    // Wait a second, then try loading the image again
    setTimeout(() => setAttempt((current) => current + 1), 1000);
  };

  // The ?retry value forces the browser to ask again
  const finalSrc = attempt ? `${src}?retry=${attempt}` : src;

  return (
    <img
      src={finalSrc}
      alt={alt}
      loading="lazy"
      onError={handleError}
      className={className}
    />
  );
}

export default ProductImage;