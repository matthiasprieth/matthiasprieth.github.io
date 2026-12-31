export function Footer() {
  // Evaluated at build time (static export) – no server or client JS needed.
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p className="site-footer__note">Made with curiosity.</p>
      <p className="site-footer__year">© {year}</p>
    </footer>
  );
}
