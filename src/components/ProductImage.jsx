export default function ProductImage({ src, alt, ...props }) {
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = '/product-placeholder.svg'
      }}
    />
  )
}
