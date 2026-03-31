export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Pablo Esteban Maldonado Garate · ULPIK</p>
        <a href="#inicio" className="footer-top">
          Volver arriba
        </a>
      </div>
    </footer>
  );
}
