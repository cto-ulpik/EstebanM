import { useState } from "react";

const LINKEDIN =
  "https://www.linkedin.com/in/esteban-maldonado-87212b240/";
const BOSS_BITES = "https://bossbitesec.com";
const IMG_HERO = "/img/1U4A7610.jpg";
const IMG_BENTO = "/img/1U4A7612.jpg";

export default function PageBody() {
  const [bentoSrc, setBentoSrc] = useState(IMG_BENTO);

  return (
    <main id="contenido">
      <section className="hero" id="inicio">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">CEO y Director de Educación · ULPIK</p>
            <h1 className="hero-title">
              Pablo Esteban
              <br />
              <span className="hero-title-accent">Maldonado Garate</span>
            </h1>
            <p className="hero-lead">
              Legaltech, propiedad intelectual y educación empresarial — con
              ejecución digital, enfoque ágil y acompañamiento a emprendedores y
              empresas en crecimiento en Ecuador.
            </p>
            <p className="hero-meta">
              <span className="meta-dot">Cuenca, Ecuador</span>
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn btn-secondary"
                href={BOSS_BITES}
                target="_blank"
                rel="noopener noreferrer"
              >
                Boss Bites
              </a>
              <a className="btn btn-ghost" href="#conectar">
                Agendar conversación
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-frame">
              <img
                className="hero-photo"
                src={IMG_HERO}
                alt="Pablo Esteban Maldonado Garate"
                width={640}
                height={800}
                loading="eager"
                decoding="async"
              />
              <div className="hero-badge glass">
                <span className="hero-badge-label">ULPIK</span>
                <span className="hero-badge-text">
                  Marcas · Educación · Estrategia
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-label="Enlaces destacados">
        <div className="container">
          <ul className="link-hub">
            <li>
              <a
                className="link-hub-card"
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="link-hub-icon" aria-hidden="true">
                  in
                </span>
                <span className="link-hub-body">
                  <span className="link-hub-title">LinkedIn</span>
                  <span className="link-hub-desc">
                    Conecta y revisa trayectoria
                  </span>
                </span>
                <span className="link-hub-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
            <li>
              <a
                className="link-hub-card"
                href={BOSS_BITES}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="link-hub-icon" aria-hidden="true">
                  BB
                </span>
                <span className="link-hub-body">
                  <span className="link-hub-title">Boss Bites</span>
                  <span className="link-hub-desc">
                    Recomendaciones gastronómicas y experiencias
                  </span>
                </span>
                <span className="link-hub-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
            <li>
              <a className="link-hub-card" href="#rol">
                <span className="link-hub-icon" aria-hidden="true">
                  U
                </span>
                <span className="link-hub-body">
                  <span className="link-hub-title">ULPIK</span>
                  <span className="link-hub-desc">
                    Qué hace como CEO y educación
                  </span>
                </span>
                <span className="link-hub-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="rol">
        <div className="container split">
          <div className="split-sticky">
            <h2 className="section-title">Qué hace en ULPIK</h2>
            <p className="section-kicker">
              CEO y Director de Educación en una legaltech especializada en
              registro y protección de marcas en Ecuador.
            </p>
          </div>
          <div className="split-body prose">
            <p>
              Lidera la estrategia general, integrando propiedad intelectual,
              educación empresarial y desarrollo de negocio, con foco en
              ejecución digital, metodologías ágiles y resultados para
              emprendedores y empresas en crecimiento.
            </p>
            <blockquote className="pullquote">
              «La marca y la educación van juntas: decisiones más conscientes
              sostienen negocios más sólidos.»
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section section-surface" id="especializacion">
        <div className="container">
          <h2 className="section-title">Especialización</h2>
          <p className="section-intro">
            Pilares con los que construye oferta, equipos y narrativa de valor.
          </p>
          <ul className="tag-cloud">
            {[
              "Propiedad intelectual",
              "Estrategia de negocios",
              "Ventas consultivas",
              "Educación empresarial",
              "Liderazgo y equipos",
              "Marca y posicionamiento",
            ].map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="experiencia">
        <div className="container bento">
          <div className="bento-main">
            <h2 className="section-title">Experiencia</h2>
            <p className="prose">
              Más de cuatro años en ULPIK liderando áreas clave — Propiedad
              Intelectual, Societario y Educación — y posteriormente el rol de
              CEO. Ha trabajado con emprendedores y empresas en registro,
              protección y estrategia de marca, y en el diseño de programas
              formativos para decisiones empresariales más conscientes y
              sostenibles.
            </p>
          </div>
          <aside className="bento-aside glass-card">
            <img
              className="bento-photo"
              src={bentoSrc}
              alt=""
              width={480}
              height={600}
              loading="lazy"
              decoding="async"
              onError={() => {
                if (bentoSrc !== IMG_HERO) setBentoSrc(IMG_HERO);
              }}
            />
            <p className="bento-caption">
              Educación y PI como palanca de crecimiento para equipos y marcas.
            </p>
          </aside>
        </div>
      </section>

      <section className="section section-surface" id="formacion">
        <div className="container">
          <h2 className="section-title">Formación y reconocimientos</h2>
          <ul className="cred-list">
            <li>
              <span className="cred-year">2025</span>
              <span className="cred-text">Abogado — Universidad del Azuay</span>
            </li>
            <li>
              <span className="cred-year">PI</span>
              <span className="cred-text">
                Participación en congresos internacionales de Propiedad
                Intelectual (ASIPI)
              </span>
            </li>
            <li>
              <span className="cred-year">UDA</span>
              <span className="cred-text">Editor adjunto, UDA Law Review</span>
            </li>
            <li>
              <span className="cred-year">2023</span>
              <span className="cred-text">
                Nominado al Premio Carlos Tossi Sirén (Cámara de Comercio)
              </span>
            </li>
            <li>
              <span className="cred-year">UDA</span>
              <span className="cred-text">Miembro del club de arbitraje</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="logros">
        <div className="container">
          <h2 className="section-title">Logros e impacto</h2>
          <p className="section-intro">
            Resultados medibles y proyectos que escalan alcance y confianza.
          </p>
          <div className="stats-row">
            <div className="stat glass-card">
              <span className="stat-value">250+</span>
              <span className="stat-label">Marcas acompañadas en Ecuador</span>
            </div>
            <div className="stat glass-card">
              <span className="stat-value">70k+</span>
              <span className="stat-label">
                Seguidores Boss Bites (primer año)
              </span>
            </div>
            <div className="stat glass-card">
              <span className="stat-value">1M+</span>
              <span className="stat-label">
                Visualizaciones Boss Bites (año 1)
              </span>
            </div>
            <div className="stat glass-card">
              <span className="stat-value">400+</span>
              <span className="stat-label">
                Asistentes a evento de emprendimiento
              </span>
            </div>
          </div>
          <ul className="impact-list">
            <li>Lanzamiento del curso más exitoso en la historia de ULPIK.</li>
            <li>
              Mes de mayor facturación histórica en el departamento de
              Propiedad Intelectual.
            </li>
            <li>
              Taller basado en DISC para roles, organización y desempeño en
              equipos.
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-surface" id="proyectos">
        <div className="container">
          <h2 className="section-title">Proyectos de impacto</h2>
          <article className="project-card glass-card">
            <div className="project-body">
              <h3 className="project-title">Boss Bites</h3>
              <p className="prose">
                Desarrollo y posicionamiento de una comunidad y plataforma web
                de recomendaciones gastronómicas y experiencias: categorías,
                calificaciones, ubicación y video-reviews — con foco en
                autenticidad y criterio editorial.
              </p>
              <a
                className="btn btn-primary btn-inline"
                href={BOSS_BITES}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitar Boss Bites
              </a>
            </div>
          </article>
          <p className="section-footnote prose">
            Intereses actuales: liderazgo organizacional, comunicación, IA
            aplicada a negocios y educación empresarial.
          </p>
        </div>
      </section>

      <section className="section cta-band" id="conectar">
        <div className="container cta-inner glass-card">
          <div>
            <h2 className="cta-title">Trabajemos juntos</h2>
            <p className="prose cta-copy">
              Marcas, educación empresarial o alianzas estratégicas: el siguiente
              paso es una conversación clara.
            </p>
          </div>
          <div className="cta-actions">
            <a
              className="btn btn-primary"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir en LinkedIn
            </a>
            <a className="btn btn-secondary" href="mailto:contacto@ulpik.com">
              contacto@ulpik.com
            </a>
          </div>
        </div>
      </section>

      <section className="section section-keywords" aria-label="Palabras clave">
        <div className="container">
          <p className="keywords">
            CEO · propiedad intelectual · registro de marcas · educación
            empresarial · liderazgo · emprendimiento · estrategia de negocios ·
            ventas consultivas · marca personal · IA aplicada a negocios
          </p>
        </div>
      </section>
    </main>
  );
}
