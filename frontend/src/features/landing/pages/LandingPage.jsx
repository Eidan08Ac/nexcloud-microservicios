import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../auth/hooks/useAuth.jsx";
import { submitContact } from "../../contact/services/contactService.js";
import { listServices, getMetrics } from "../../catalog/services/catalogService.js";
import "../../../styles/nexcloud.css";

// 3 Servicios Base FIJOS en el diseño (Inmutables, siempre presentes con sus imágenes)
export const FIXED_SERVICES = [
  {
    id: "fixed-cloud",
    tag: "Infraestructura",
    title: "Cloud Computing",
    description: "Servidores virtuales, Kubernetes administrado y redes privadas con escalado automático.",
    img: "/img/card_cloud.jpg"
  },
  {
    id: "fixed-sec",
    tag: "Seguridad",
    title: "Ciberseguridad",
    description: "Firewall adaptativo, detección de intrusos, cifrado de extremo a extremo y auditorías.",
    img: "/img/card_security.jpg"
  },
  {
    id: "fixed-data",
    tag: "Analítica",
    title: "Data Analytics",
    description: "Dashboards en tiempo real, pipelines de datos y modelos de machine learning.",
    img: "/img/card_analytics.jpg"
  }
];

export default function LandingPage() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  // Conceptos dinámicos adicionales registrados desde el Admin (MongoDB)
  const [dynamicServices, setDynamicServices] = useState([]);

  const [metrics, setMetrics] = useState({
    countries: 120,
    clients: 50000,
    sla: 99,
    incidents: 500
  });

  // Contact Form state
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cargar conceptos adicionales registrados en MongoDB
    listServices()
      .then((data) => {
        if (Array.isArray(data)) {
          const concepts = data.filter(
            (s) => !FIXED_SERVICES.some((f) => f.title.toLowerCase() === s.title?.toLowerCase())
          );
          setDynamicServices(concepts);
        }
      })
      .catch(() => console.log("Usando servicios base fijos"));

    getMetrics()
      .then((data) => { if (data && data.clients) setMetrics(data); })
      .catch(() => console.log("Usando métricas precargadas"));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setIsSubmitting(true);
    try {
      await submitContact(form);
      setFormSuccess(true);
      setForm({ name: "", email: "", service: "", message: "" });
      setTimeout(() => setFormSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setFormError("No se pudo conectar con el microservicio de contactos. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Los 3 servicios base fijos SIEMPRE están presentes, y los conceptos de MongoDB se suman después
  const allServices = [...FIXED_SERVICES, ...dynamicServices];

  return (
    <div style={{ background: "var(--clr-bg)", minHeight: "100vh" }}>
      {/* NAVBAR */}
      <header className={`navbar-nex ${scrolled ? "scrolled" : ""}`}>
        <a href="#inicio" className="navbar-nex__brand">
          Nex<span>Cloud</span>
        </a>

        <button
          className={`navbar-nex__toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={`navbar-nex__menu ${menuOpen ? "open" : ""}`}>
          <a href="#inicio" className="navbar-nex__link" onClick={() => setMenuOpen(false)}>Inicio</a>
          <a href="#servicios" className="navbar-nex__link" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#stats" className="navbar-nex__link" onClick={() => setMenuOpen(false)}>Estadísticas</a>
          <a href="#contacto" className="navbar-nex__link" onClick={() => setMenuOpen(false)}>Contacto</a>
          {user ? (
            <>
              <Link to="/dashboard" className="btn-nex btn-nex--primary" style={{ padding: ".4rem 1rem", fontSize: ".85rem" }}>
                Panel Admin
              </Link>
              <button
                onClick={logout}
                className="btn-nex btn-nex--ghost"
                style={{ padding: ".4rem .8rem", fontSize: ".85rem" }}
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-nex btn-nex--ghost" style={{ padding: ".4rem 1rem", fontSize: ".85rem" }}>
              Iniciar Sesión
            </Link>
          )}
        </nav>
      </header>

      {/* SECCIÓN 1: HERO */}
      <section className="hero-nex" id="inicio">
        <div className="hero-nex__overlay"></div>
        <div className="hero-nex__content">
          <p className="hero__eyebrow">Cloud Computing &amp; Infraestructura</p>
          <h1 className="hero-nex__title">
            Tu infraestructura,<br />
            <span className="gradient-text">sin límites</span>
          </h1>
          <p className="hero-nex__subtitle">
            Potencia tu empresa con soluciones cloud escalables, seguras y de alto rendimiento diseñadas para el futuro digital.
          </p>
          <div className="hero-nex__actions">
            <a href="#servicios" className="btn-nex btn-nex--primary">Explorar servicios</a>
            <a href="#contacto" className="btn-nex btn-nex--ghost">Contáctanos</a>
          </div>
        </div>
        <div className="hero-nex__badge hero-nex__badge--uptime">
          <span className="badge__icon">✅</span>
          <div><strong>99.99%</strong><small>Uptime garantizado</small></div>
        </div>
        <div className="hero-nex__badge hero-nex__badge--users">
          <span className="badge__icon">👥</span>
          <div><strong>+50 k</strong><small>Usuarios activos</small></div>
        </div>
      </section>

      {/* SECCIÓN 2: SERVICIOS */}
      <section className="services-nex" id="servicios">
        <div className="section-header">
          <p className="section-eyebrow">Lo que ofrecemos</p>
          <h2>Nuestros Servicios</h2>
          <p className="section-desc">
            Desde almacenamiento en la nube hasta análisis de datos avanzado, cubrimos todas las capas de tu infraestructura digital.
          </p>
        </div>
        <div className="services-nex__grid">
          {allServices.map((s, idx) => (
            <article className={`card-nex ${!s.img ? "card-nex--concept" : ""}`} key={s._id || s.id || idx}>
              {s.img ? (
                <div className="card-nex__img-wrap">
                  <img src={s.img} alt={s.title} loading="lazy" />
                </div>
              ) : (
                <div className="card-nex__concept-badge">
                  <span className="concept-icon">💡</span>
                  <span className="concept-pill">Concepto Cloud</span>
                </div>
              )}
              <div className="card-nex__body">
                <span className="card-nex__tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <a href="#contacto" className="card-nex__link">Saber más &rarr;</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECCIÓN 3: ESTADÍSTICAS + FAQ */}
      <section className="stats-nex" id="stats">
        <div className="section-header">
          <p className="section-eyebrow">Por qué elegirnos</p>
          <h2>Números que hablan</h2>
        </div>
        <div className="stats-nex__grid">
          <div className="stat-card-nex">
            <span className="stat-card-nex__icon">🌐</span>
            <p className="stat-card-nex__number">{metrics.countries}</p>
            <p className="stat-card-nex__label">Países con presencia</p>
          </div>
          <div className="stat-card-nex">
            <span className="stat-card-nex__icon">☁️</span>
            <p className="stat-card-nex__number">{metrics.clients.toLocaleString()}</p>
            <p className="stat-card-nex__label">Clientes activos</p>
          </div>
          <div className="stat-card-nex">
            <span className="stat-card-nex__icon">⚡</span>
            <p className="stat-card-nex__number">{metrics.sla}</p>
            <span className="stat-card-nex__unit">%</span>
            <p className="stat-card-nex__label">Disponibilidad SLA</p>
          </div>
          <div className="stat-card-nex">
            <span className="stat-card-nex__icon">🛡️</span>
            <p className="stat-card-nex__number">{metrics.incidents}</p>
            <p className="stat-card-nex__label">Incidentes resueltos / mes</p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="faq-nex">
          <h3 className="faq-nex__title">Preguntas frecuentes</h3>
          {[
            {
              q: "¿Cuánto tiempo toma migrar a la nube?",
              a: "Dependiendo del tamaño de la infraestructura, una migración típica toma entre 2 y 8 semanas. Nuestro equipo te acompaña en cada etapa sin interrumpir tus operaciones."
            },
            {
              q: "¿Qué certificaciones de seguridad tienen?",
              a: "Contamos con certificaciones ISO 27001, SOC 2 Type II y cumplimiento con GDPR. Realizamos auditorías de seguridad trimestrales con firmas independientes."
            },
            {
              q: "¿Ofrecen soporte 24/7?",
              a: "Sí. Nuestro equipo de soporte está disponible las 24 horas del día, los 7 días de la semana, con tiempos de respuesta garantizados de menos de 15 minutos para incidentes críticos."
            }
          ].map((item, idx) => (
            <div className="faq-nex__item" key={idx}>
              <button
                className={`faq-nex__question ${faqOpen === idx ? "active" : ""}`}
                onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
              >
                {item.q}
                <span className="faq-nex__chevron">▾</span>
              </button>
              {faqOpen === idx && (
                <div className="faq-nex__answer">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN 4: CONTACTO */}
      <section className="contact-nex" id="contacto">
        <div className="contact-nex__inner">
          <div className="contact-nex__info">
            <p className="section-eyebrow">¿Listo para comenzar?</p>
            <h2>Hablemos de tu proyecto</h2>
            <p>Cuéntanos tu desafío y te daremos una propuesta personalizada sin costo ni compromiso.</p>
            <ul className="contact-nex__details">
              <li>📧 <a href="mailto:hola@nexcloud.io">hola@nexcloud.io</a></li>
              <li>📞 <a href="tel:+525500000000">+52 55 0000 0000</a></li>
              <li>🌍 Ciudad de México, MX</li>
            </ul>
          </div>

          <form className="contact-nex__form" onSubmit={handleContactSubmit}>
            <div className="form-group-nex">
              <label htmlFor="name">Nombre completo</label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Juan Pérez"
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group-nex">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="juan@empresa.com"
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group-nex">
              <label htmlFor="service">Servicio de interés</label>
              <select
                id="service"
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                disabled={isSubmitting}
              >
                <option value="" disabled>Selecciona una opción</option>
                <option value="cloud">Cloud Computing</option>
                <option value="security">Ciberseguridad</option>
                <option value="analytics">Data Analytics</option>
                <option value="other">Otro</option>
              </select>
            </div>
            <div className="form-group-nex">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                rows="4"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntanos sobre tu proyecto..."
                disabled={isSubmitting}
              ></textarea>
            </div>
            <button type="submit" className="btn-nex btn-nex--primary btn-nex--full" disabled={isSubmitting}>
              {isSubmitting ? "Enviando al microservicio..." : "Enviar mensaje"}
            </button>
            {formSuccess && (
              <p className="form-success-nex">
                🎉 ¡Mensaje guardado en MongoDB con éxito! Nos pondremos en contacto pronto.
              </p>
            )}
            {formError && (
              <p className="form-error-nex">{formError}</p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-nex">
        <p>&copy; 2026 NexCloud &middot; Todos los derechos reservados.</p>
        <p className="footer-nex__sub">Arquitectura de Microservicios &middot; Cloud Computing &amp; Infraestructura</p>
      </footer>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button
          className="back-to-top-nex"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
        >
          ▲
        </button>
      )}
    </div>
  );
}
