export function cafePhotoUrl(name) {
  return `/assets/cafe/${name}.webp`;
}

export default function CafePhoto({ name, alt, width, height, sizes, style }) {
  return (
    <img
      src={cafePhotoUrl(name)}
      srcSet={`${cafePhotoUrl(name + "-640")} 640w, ${cafePhotoUrl(name)} ${width}w`}
      sizes={`auto, ${sizes}`}
      width={width}
      height={height}
      alt={alt}
      style={style}
      loading="lazy"
      decoding="async"
    />
  );
}
