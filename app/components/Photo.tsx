type P = { name: string; alt: string; sizes: string; className?: string; eager?: boolean; w?: number; h?: number };
/** Responsive still. Next's optimiser is off, so the two pre-built widths are offered through srcset. */
export default function Photo({ name, alt, sizes, className, eager, w = 1440, h = 960 }: P) {
  return <img className={className} src={`/img/${name}-1440.webp`} srcSet={`/img/${name}-720.webp 720w, /img/${name}-1440.webp 1440w`} sizes={sizes} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />;
}
