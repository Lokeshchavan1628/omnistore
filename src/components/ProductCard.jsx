const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#F5F1E8" />
    <text x="200" y="200" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#78716C">
      Image unavailable
    </text>
  </svg>
`)}`;

function handleImageError(event) {
  const image = event.currentTarget;

  // Apply the fallback only once to avoid an error loop
  if (image.dataset.fallback) {
    return;
  }

  image.dataset.fallback = "true";
  image.src = FALLBACK_IMAGE;
}

function ProductCard({ product }) {
  const { id, title, category, price, image } = product;

  const formattedPrice = price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <article id={`product-${id}`} className="product-card">
      <div className="product-card__media">
        <img
          key={image}
          className="product-card__image"
          src={image}
          alt={title}
          loading="lazy"
          onError={handleImageError}
        />
      </div>

      <div className="product-card__content">
        <p className="product-card__category">{category}</p>
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__price">{formattedPrice}</p>
      </div>
    </article>
  );
}

export default ProductCard;
