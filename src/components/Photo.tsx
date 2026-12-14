import { photo } from "@/lib/asset";

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  pos?: string;
  priority?: boolean;
};

/** Фото в двух размерах (720 / 1600 px). Ширина и высота из метаданных — без скачков вёрстки. */
export function Photo({ name, alt, sizes = "(max-width: 768px) 100vw, 50vw", className = "", pos, priority }: Props) {
  const p = photo(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.l}
      srcSet={`${p.s} 720w, ${p.l} 1600w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}
