import Image, { type ImageProps } from "next/image";
import photos from "@/lib/photos.json";

const catalog: Record<string, {base:string; widths:number[]; blur:string}> = photos;

// Static export has no image server. Keep each srcset limited to real files.
export default function Photo(props: ImageProps) {
  const { src, alt, sizes, width, height, fill, className, preload, priority, loading, style, ...rest } = props;
  const photo = typeof src === "string" ? catalog[src] : undefined;
  if (!photo) return <Image {...props} alt={alt} />;
  const { base, widths, blur } = photo;
  const eager = preload || priority || loading === "eager";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...rest} alt={alt} width={width} height={height} sizes={sizes}
      className={className} loading={eager ? "eager" : "lazy"}
      fetchPriority={preload || priority ? "high" : "auto"} decoding="async"
      style={{
        ...(fill ? {position:"absolute", inset:0, width:"100%", height:"100%"} : {}),
        background: `center / 100% 100% no-repeat url(${blur})`, ...style
      }}
      srcSet={widths.map(w => `${base}-${w}.webp ${w}w`).join(", ")}
      src={base + "-" + widths[widths.length-1] + ".webp"} />
  );
}
