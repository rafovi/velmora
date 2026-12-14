"use client";

import { useState } from "react";
import { photo } from "@/lib/asset";

/** Фото, которое проявляется только после загрузки (и если оно уже было в кэше). */
export function FadeImg({ name, alt, pos, sizes, className }: { name: string; alt: string; pos?: string; sizes: string; className?: string }) {
  const p = photo(name);
  const [ok, setOk] = useState(false);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={(el) => {
        if (el?.complete && el.naturalWidth && !ok) setOk(true);
      }}
      src={p.l}
      srcSet={`${p.s} 720w, ${p.l} 1600w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setOk(true)}
      className={[className, ok ? "is-loaded" : ""].filter(Boolean).join(" ") || undefined}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}

