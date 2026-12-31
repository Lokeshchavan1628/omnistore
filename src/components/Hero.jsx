import EditorialMedia from "./EditorialMedia.jsx";

function Hero({ products = [] }) {
  // 6 = Prada handbag, 9 = Chanel Coco Noir
  const heroProducts = products.filter((product) => [6, 9].includes(product.id));

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__content">
        <p className="eyebrow eyebrow--light hero__label">
          The Signature Edit &mdash; 01
        </p>
        <h1 id="hero-heading" className="hero__title">
          <span className="hero__line">Everyday Essentials.</span>
          <em className="hero__line hero__line--gold">Extraordinary Style.</em>
        </h1>
        <p className="hero__text">
          A curated perspective on technology, fashion and modern living.
        </p>
        <a className="button hero__button" href="#products">
          Discover the Collection
        </a>
      </div>

      <EditorialMedia
        className="hero__media"
        campaign="/images/hero-campaign.webp"
        products={heroProducts}
      />
    </section>
  );
}

export default Hero;
