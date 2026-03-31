import Header from "./components/Header.jsx";
import PageBody from "./components/PageBody.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <PageBody />
      <Footer />
    </>
  );
}
