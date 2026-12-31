import Header from "./components/Header.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import products from "./data/products.js";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header cartCount={0} />

      <main className="app__main">
        <section className="app__intro" aria-labelledby="intro-heading">
          <h1 id="intro-heading" className="app__intro-title">
            Discover Your Next Favorite
          </h1>
          <p className="app__intro-description">
            Browse electronics, fashion, accessories and lifestyle products in
            one marketplace.
          </p>
        </section>

        <section className="app__products" aria-labelledby="products-heading">
          <div className="app__products-header">
            <h2 id="products-heading" className="app__products-title">
              Explore Products
            </h2>
            <p className="app__products-count">
              {products.length} {products.length === 1 ? "product" : "products"}{" "}
              available
            </p>
          </div>

          <ProductGrid products={products} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;