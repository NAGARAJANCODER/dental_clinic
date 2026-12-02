/** Transparent PNG cut-out, served as WebP where supported with the PNG as fallback. */
export default function Cutout({ name, alt, className = '', imgClassName = '', loading = 'lazy', ...rest }) {
  return (
    <picture className={className} {...rest}>
      <source srcSet={`/cutouts/${name}.webp`} type="image/webp" />
      <img src={`/cutouts/${name}.png`} alt={alt} loading={loading} decoding="async" className={imgClassName} draggable="false" />
    </picture>
  )
}
