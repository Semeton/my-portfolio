"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** A book cover. Shows the title on a plain cover if the picture can't load. */
export default function BookCover({
  src,
  title,
  width,
  height,
}: {
  src: string;
  title: string;
  width: number;
  height: number;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // Catches a picture that failed before React was ready to hear about it.
  useEffect(() => {
    const el = image.current;
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <span
      className="relative block w-full overflow-hidden rounded-[2px] bg-muted shadow-[0_6px_14px_-4px_rgb(0_0_0/0.45)]"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {failed ? (
        <span className="flex h-full items-center justify-center p-3 text-center text-sm font-medium leading-snug">
          {title}
        </span>
      ) : (
        <Image
          ref={image}
          src={src}
          alt={`Cover of ${title}`}
          width={width}
          height={height}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
      {/* The fold beside the spine. */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 via-white/20 to-transparent"
      />
    </span>
  );
}
