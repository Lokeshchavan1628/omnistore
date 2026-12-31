import EditorialMedia from "./EditorialMedia.jsx";

const DISPLAY_ORDER = ["Fashion", "Electronics", "Accessories", "Lifestyle"];

function CategoryShowcase({ categories }) {
  return (
    <section className="showcase" aria-labelledby="showcase-heading">
      <div className="showcase__intro">
        <p className="eyebrow">Explore Our World</p>
        <h2 id="showcase-heading" className="section-title">
          Collections, Curated
        </h2>
        <p className="showcase__text">
          Four edits, chosen for the way you work, dress and live.
        </p>
      </div>

      {DISPLAY_ORDER.map((name, index) => {
        const category = categories.find((item) => item.name === name);

        if (!category) {
          return null;
        }

        const slug = name.toLowerCase();

        return (
          <a
            key={name}
            className={`showcase__tile showcase__tile--${slug}`}
            href={`#product-${category.product.id}`}
          >
            <EditorialMedia
              className="showcase__media"
              campaign={`/images/category-${slug}.webp`}
              products={[category.product]}
            />
            <span className="showcase__caption">
              <span className="showcase__number">
                Collection 0{index + 1}
              </span>
              <span className="showcase__name">{name}</span>
              <span className="showcase__explore">
                Explore <span aria-hidden="true">&rarr;</span>
              </span>
            </span>
          </a>
        );
      })}
    </section>
  );
}

export default CategoryShowcase;
