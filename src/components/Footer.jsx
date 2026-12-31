function Footer({ categories = [] }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__title">OmniStore</p>
      <p className="footer__subtitle">The Signature Edit</p>

      <nav aria-label="Footer categories">
        <ul className="footer__menu">
          {categories.map(({ name, product }) => (
            <li key={name}>
              <a className="footer__link" href={`#product-${product.id}`}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <p className="footer__description">
        A curated collection of technology, fashion, accessories and lifestyle
        essentials.
      </p>

      <div className="footer__bottom">
        <p>&copy; {currentYear} OmniStore</p>
        <p>
          An educational project. Prices are sample values and nothing is for
          sale.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
