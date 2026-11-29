/** One real Flexlore screenshot at phone size (public/v2: 390 and 780 px wide, AVIF and WebP), filling its parent.
 *  `pos` crops a part of the screen when the parent is shorter than the screen (e.g. "50% 0%" keeps the top). */
export function Shot({ name, alt = "", eager = false, className = "", pos }: { name: string; alt?: string; eager?: boolean; className?: string; pos?: string }) {
  return (
    <picture className={`absolute inset-0 ${className}`}>
      <source type="image/avif" srcSet={`/v2/${name}-390.avif 390w, /v2/${name}-780.avif 780w`} sizes="(min-width:1024px) 340px, 70vw" />
      <img src={`/v2/${name}-390.webp`} srcSet={`/v2/${name}-390.webp 390w, /v2/${name}-780.webp 780w`} sizes="(min-width:1024px) 340px, 70vw"
        alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" style={pos ? { objectPosition: pos } : undefined} />
    </picture>);
}
