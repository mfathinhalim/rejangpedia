
"use client";

import { useEffect, useState } from "react";

const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">
    <rect width="100%" height="100%" fill="#202124"/>
    <text x="50%" y="50%" text-anchor="middle"
      dominant-baseline="middle"
      fill="#9ca3af" font-size="24"
      font-family="Arial">
      Image unavailable
    </text>
  </svg>
`)}`;

interface FallbackImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function FallbackImage({
  src,
  alt = "Image",
  className = "",
  style,
}: FallbackImageProps) {
  const [imageSrc, setImageSrc] = useState(src || PLACEHOLDER);
  const [failed, setFailed] = useState(false);

  // Reset ketika URL gambar berubah
  useEffect(() => {
    setImageSrc(src || PLACEHOLDER);
    setFailed(false);
  }, [src]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      style={{
        ...style,
        display: failed ? "none" : undefined,
      }}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imageSrc !== PLACEHOLDER) {
          console.warn("Image failed, using fallback:", src);
          setImageSrc(PLACEHOLDER);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
