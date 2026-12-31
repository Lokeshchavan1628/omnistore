import EditorialMedia from "./EditorialMedia.jsx";

function FeaturedProduct({ product }) {
  const formattedPrice = product.price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <section className="spotlight" aria-labelledby="spotlight-heading">
      <EditorialMedia
        className="spotlight__media"
        campaign="/images/spotlight-campaign.webp"
        products={[product]}
      />

      <div className="spotlight__content">
        <p className="eyebrow eyebrow--light">The Spotlight</p>
        <h2 id="spotlight-heading" className="spotlight__title">
          Chanel Coco Noir
        </h2>
        <p className="spotlight__text">
          A timeless expression of elegance, now in our curated collection.
        </p>
        <p className="spotlight__price">{formattedPrice}</p>
        <a className="button" href={`#product-${product.id}`}>
          Explore Product
        </a>
      </div>
    </section>
  );
}

export default FeaturedProduct;
