function Header({ cartCount = 0 }) {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <svg
            className="header__logo"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span className="header__title">OmniStore</span>
        </div>

        <div className="header__actions">
          <div
            className="header__cart"
            role="img"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <svg
              className="header__cart-icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4h11.7L22 7H6" />
            </svg>
            <span className="header__cart-count">{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;