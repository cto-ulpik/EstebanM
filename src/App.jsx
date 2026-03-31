import { useLayoutEffect } from "react";
import Header from "./components/Header.jsx";
import PageBody from "./components/PageBody.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useLayoutEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }, []);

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
