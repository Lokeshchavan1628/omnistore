import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import CategoryShowcase from "./components/CategoryShowcase.jsx";
import FeaturedProduct from "./components/FeaturedProduct.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import products from "./data/products.js";
import "./App.css";

const CATEGORY_NAMES = ["Electronics", "Fashion", "Accessories", "Lifestyle"];

// Each category links to its first product in products.js
const categories = CATEGORY_NAMES.map((name) => ({
  name,
  product: products.find((product) => product.category === name),
})).filter((category) => category.product);

const VALUES = [
  {
    label: "Thoughtfully Curated",
    path: "M12 3l2.6 5.8 6.4.7-4.8 4.3 1.3 6.2-5.5-3.2L6.5 20l1.3-6.2L3 9.5l6.4-.7Z",
  },
  { label: "Timeless Design", path: "M6 4h12l3 5-9 11L3 9Zm-3 5h18M9 9l3 11 3-11" },
  { label: "Modern Living", path: "M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6" },
];

function App() {
  const spotlight = products.find((product) => product.id === 9);

  return (
    <div className="app" id="top">
      <p className="announcement">A curated collection of modern essentials.</p>

      <Header cartCount={0} categories={categories} />

      <main>
        <Hero products={products} />

        <ul className="values" aria-label="What we value">
          {VALUES.map((value) => (
            <li key={value.label} className="values__item">
              <svg
                className="values__icon"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <path d={value.path} />
              </svg>
              <span>{value.label}</span>
            </li>
          ))}
        </ul>

        <CategoryShowcase categories={categories} />

        {spotlight && <FeaturedProduct product={spotlight} />}

        <section
          id="products"
          className="collection"
          aria-labelledby="collection-heading"
        >
          <div className="collection__header">
            <div>
              <p className="eyebrow">The Complete Edit</p>
              <h2 id="collection-heading" className="section-title">
                Discover Your Essentials
              </h2>
            </div>
            <p className="collection__count">
              {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>

          <ProductGrid products={products} />
        </section>

        <section className="philosophy" aria-labelledby="philosophy-heading">
          <p className="eyebrow">The OmniStore Philosophy</p>
          <h2 id="philosophy-heading" className="philosophy__statement">
            <span>&ldquo;Good design is not a luxury.</span>
            <span>It is a way of living.&rdquo;</span>
          </h2>
          <p className="philosophy__text">
            We bring together useful, well-made essentials that feel at home in
            everyday life.
          </p>
        </section>
      </main>

      <Footer categories={categories} />
    </div>
  );
}

export default App;
