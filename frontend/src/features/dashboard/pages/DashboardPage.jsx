import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../auth/hooks/useAuth.jsx";
import { listContacts } from "../../contact/services/contactService.js";
import { listServices, createService, deleteService } from "../../catalog/services/catalogService.js";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  // Microservicio Contactos
  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [errorContacts, setErrorContacts] = useState("");

  // Microservicio Catálogo / Servicios (Conceptos dinámicos en MongoDB)
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [errorServices, setErrorServices] = useState("");

  // Formulario nuevo servicio (Concepto sin imagen)
  const [formService, setFormService] = useState({ title: "", tag: "", description: "" });
  const [submittingService, setSubmittingService] = useState(false);
  const [serviceSuccess, setServiceSuccess] = useState("");
  const [serviceFormError, setServiceFormError] = useState("");

  const loadContacts = () => {
    setLoadingContacts(true);
    setErrorContacts("");
    listContacts()
      .then((data) => setContacts(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setErrorContacts("No se pudieron cargar los contactos del microservicio.");
      })
      .finally(() => setLoadingContacts(false));
  };

  const loadServices = () => {
    setLoadingServices(true);
    setErrorServices("");
    listServices()
      .then((data) => setServices(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setErrorServices("No se pudieron cargar los conceptos de MongoDB.");
      })
      .finally(() => setLoadingServices(false));
  };

  useEffect(() => {
    loadContacts();
    loadServices();
  }, []);

  const handleCreateService = async (e) => {
    e.preventDefault();
    setServiceFormError("");
    setServiceSuccess("");
    setSubmittingService(true);
    try {
      const created = await createService({
        title: formService.title,
        tag: formService.tag,
        description: formService.description,
        img: "" // Sin imagen: se muestra como concepto en la página principal
      });
      setServices((prev) => [created, ...prev]);
      setFormService({ title: "", tag: "", description: "" });
      setServiceSuccess("¡Concepto registrado en MongoDB Atlas con éxito!");
      setTimeout(() => setServiceSuccess(""), 4000);
    } catch (err) {
      console.error(err);
      setServiceFormError(err.response?.data?.error || "Error al registrar el concepto en MongoDB");
    } finally {
      setSubmittingService(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!serviceId) return;
    if (!window.confirm("¿Deseas eliminar este concepto de MongoDB?")) return;
    try {
      await deleteService(serviceId);
      setServices((prev) => prev.filter((s) => (s._id || s.id) !== serviceId));
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Error al eliminar";
      alert(`No se pudo eliminar el concepto de MongoDB (${msg}). Si el microservicio catálogo estaba en ejecución, recuerda reiniciarlo para que active la ruta DELETE.`);
    }
  };

  return (
    <div style={{ background: "var(--clr-bg, #06090f)", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Top Header */}
      <nav className="navbar navbar-dark bg-dark px-4 border-bottom border-secondary">
        <span className="navbar-brand mb-0 h1">NexCloud · Panel de Microservicios</span>
        <div className="d-flex align-items-center gap-3">
          <span className="text-muted small">Conectado como: <strong>{user?.email}</strong></span>
          <Link to="/" className="btn btn-sm btn-outline-info">Ver Sitio Web</Link>
          <button onClick={logout} className="btn btn-sm btn-outline-danger">Cerrar Sesión</button>
        </div>
      </nav>

      <div className="container py-5">
        {/* Métricas Generales */}
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Mensajes Recibidos</h6>
              <h2 className="text-primary mb-0">{contacts.length}</h2>
              <small className="text-muted">Microservicio Contactos (Puerto 8081)</small>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Conceptos en MongoDB</h6>
              <h2 className="text-success mb-0">{services.length}</h2>
              <small className="text-muted">Microservicio Catálogo (Puerto 8082)</small>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Servicios Fijos de Diseño</h6>
              <h4 className="text-info mb-0">3 Fijos con Imágenes</h4>
              <small className="text-muted">Cloud, Ciberseguridad y Data Analytics</small>
            </div>
          </div>
        </div>

        {/* ─── SECCIÓN 1: MICROSERVICIO CATÁLOGO (CONCEPTOS DINÁMICOS) ─── */}
        <div className="card bg-dark text-light border-secondary mb-5">
          <div className="card-header border-secondary d-flex justify-content-between align-items-center">
            <h5 className="mb-0">📦 Microservicio Catálogo: Conceptos Cloud Dinámicos (MongoDB)</h5>
            <button className="btn btn-sm btn-outline-light" onClick={loadServices}>
              Refrescar
            </button>
          </div>
          <div className="card-body">
            <div className="alert alert-info py-2 small mb-3">
              🔒 <strong>Nota:</strong> Los 3 servicios principales (<em>Cloud Computing</em>, <em>Ciberseguridad</em> y <em>Data Analytics</em> con sus imágenes) están fijos e inmutables en la página web. Aquí puedes registrar o eliminar conceptos adicionales que se guardan en la colección <code>services</code> de MongoDB.
            </div>

            {/* Formulario para agregar concepto sin imagen */}
            <div className="bg-black bg-opacity-25 border border-secondary rounded p-3 mb-4">
              <h6 className="text-info mb-3">➕ Registrar Nuevo Concepto en MongoDB (Sin Imagen)</h6>
              {serviceSuccess && <div className="alert alert-success py-2">{serviceSuccess}</div>}
              {serviceFormError && <div className="alert alert-danger py-2">{serviceFormError}</div>}
              <form onSubmit={handleCreateService}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small text-muted">Título del Concepto</label>
                    <input
                      type="text"
                      className="form-control form-control-sm bg-dark text-light border-secondary"
                      placeholder="Ej: Arquitectura Serverless"
                      required
                      value={formService.title}
                      onChange={(e) => setFormService({ ...formService, title: e.target.value })}
                      disabled={submittingService}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small text-muted">Categoría / Tag</label>
                    <input
                      type="text"
                      className="form-control form-control-sm bg-dark text-light border-secondary"
                      placeholder="Ej: Cloud, DevOps, IA"
                      required
                      value={formService.tag}
                      onChange={(e) => setFormService({ ...formService, tag: e.target.value })}
                      disabled={submittingService}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-muted">Descripción</label>
                    <textarea
                      className="form-control form-control-sm bg-dark text-light border-secondary"
                      rows="2"
                      placeholder="Breve descripción del concepto o solución cloud..."
                      required
                      value={formService.description}
                      onChange={(e) => setFormService({ ...formService, description: e.target.value })}
                      disabled={submittingService}
                    ></textarea>
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-sm btn-primary mt-3"
                  disabled={submittingService}
                >
                  {submittingService ? "Guardando en MongoDB..." : "Guardar Concepto en MongoDB"}
                </button>
              </form>
            </div>

            {/* Lista actual de conceptos en MongoDB */}
            <h6 className="text-muted small text-uppercase mb-2">Conceptos registrados en MongoDB (Colección: services)</h6>
            {errorServices && <div className="alert alert-warning">{errorServices}</div>}
            {loadingServices ? (
              <div className="text-center p-3 text-muted">Cargando conceptos desde MongoDB...</div>
            ) : services.length === 0 ? (
              <div className="text-center p-3 text-muted">No hay conceptos adicionales registrados en MongoDB aún.</div>
            ) : (
              <div className="table-responsive">
                <table className="table table-dark table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Tipo</th>
                      <th>Tag</th>
                      <th>Título</th>
                      <th>Descripción</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((s) => (
                      <tr key={s._id || s.id}>
                        <td>
                          <span className="badge bg-info text-dark">💡 Concepto</span>
                        </td>
                        <td><span className="badge bg-primary">{s.tag}</span></td>
                        <td><strong>{s.title}</strong></td>
                        <td className="small text-muted" style={{ maxWidth: "320px" }}>{s.description}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-danger py-0 px-2"
                            onClick={() => handleDeleteService(s._id || s.id)}
                            title="Eliminar de MongoDB"
                          >
                            ✕ Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* ─── SECCIÓN 2: MICROSERVICIO CONTACTOS (LEADS) ─── */}
        <div className="card bg-dark text-light border-secondary">
          <div className="card-header border-secondary d-flex justify-content-between align-items-center">
            <h5 className="mb-0">✉️ Microservicio Contactos: Bandeja de Contactos (Leads)</h5>
            <button className="btn btn-sm btn-outline-light" onClick={loadContacts}>
              Refrescar Mensajes
            </button>
          </div>
          <div className="card-body p-0">
            {errorContacts && <div className="alert alert-warning m-3">{errorContacts}</div>}
            {loadingContacts ? (
              <div className="text-center p-4">Cargando registros desde MongoDB...</div>
            ) : contacts.length === 0 ? (
              <div className="text-center p-4 text-muted">
                No hay contactos registrados aún. Envía uno desde el formulario de la landing page.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-dark table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Servicio</th>
                      <th>Mensaje</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((c) => (
                      <tr key={c._id || c.id}>
                        <td className="small text-muted">{new Date(c.createdAt || Date.now()).toLocaleDateString()}</td>
                        <td>{c.name}</td>
                        <td><a href={`mailto:${c.email}`} className="text-info">{c.email}</a></td>
                        <td><span className="badge bg-primary">{c.service}</span></td>
                        <td>{c.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
