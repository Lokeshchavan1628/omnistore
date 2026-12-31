function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__content">
        <p className="hero__eyebrow">Shop across four categories</p>
        <h1 id="hero-heading" className="hero__title">
          Discover Your <span className="hero__highlight">Next Favorite</span>
        </h1>
        <p className="hero__description">
          Electronics, fashion, accessories and lifestyle picks, all in one
          marketplace.
        </p>
        <a className="hero__cta" href="#products">
          Explore Products <span aria-hidden="true">&darr;</span>
        </a>
      </div>

      <svg
        className="hero__art"
        viewBox="0 0 320 240"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="170" cy="120" r="110" fill="#ffffff" opacity="0.1" />
        <circle cx="170" cy="120" r="78" fill="#ffffff" opacity="0.1" />

        {/* Shopping bag */}
        <path
          d="M132 92V74a34 34 0 0 1 68 0v18"
          fill="none"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M108 86h116l10 126H98Z" fill="#fbbf24" />
        <path
          d="M145 126q21 28 42 0"
          fill="none"
          stroke="#172554"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Gift box */}
        <rect x="40" y="154" width="72" height="58" rx="6" fill="#ffffff" />
        <rect x="34" y="140" width="84" height="20" rx="5" fill="#c7d2fe" />
        <path d="M70 140h12v72H70Z" fill="#6366f1" />
        <path
          d="M76 139c-30-4-24-32 0 0 24-32 30-4 0 0Z"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Price tag */}
        <g transform="rotate(20 260 86)">
          <path d="M238 70l22-24 22 24v52h-44Z" fill="#ffffff" />
          <circle cx="260" cy="70" r="6" fill="#1d4ed8" />
          <path
            d="M248 90h24M248 104h16"
            stroke="#6366f1"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Sparkles */}
        <path d="M70 46l6 18 18 6-18 6-6 18-6-18-18-6 18-6Z" fill="#fbbf24" />
        <path d="M276 170l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="#ffffff" />
      </svg>
    </section>
  );
}

export default Hero;