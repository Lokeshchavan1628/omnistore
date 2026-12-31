function Header({ cartCount = 0, categories = [] }) {
  return (
    <header className="header">
      <div className="header__top">
        <a className="header__brand" href="#top">
          <span className="header__title">OmniStore</span>
          <span className="header__subtitle">The Signature Edit</span>
        </a>

        <div
          className="header__cart"
          role="img"
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M5 8h14l1 13H4Z" />
            <path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4" />
          </svg>
          <span className="header__cart-count">{cartCount}</span>
        </div>
      </div>

      <nav className="header__nav" aria-label="Categories">
        <ul className="header__menu">
          {categories.map(({ name, product }) => (
            <li key={name}>
              <a className="header__link" href={`#product-${product.id}`}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
