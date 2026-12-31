function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <p className="footer__title">OmniStore</p>
          <p className="footer__description">
            A modern marketplace for electronics, fashion, accessories and
            lifestyle products.
          </p>
        </div>

        <p className="footer__copyright">
          &copy; {currentYear} OmniStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;