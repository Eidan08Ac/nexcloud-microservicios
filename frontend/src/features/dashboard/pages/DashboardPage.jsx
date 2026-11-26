import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../auth/hooks/useAuth.js";
import { listContacts } from "../../contact/services/contactService.js";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    listContacts()
      .then((data) => setContacts(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setError("No se pudieron cargar los contactos del microservicio.");
      })
      .finally(() => setLoading(false));
  }, []);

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
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Mensajes Recibidos</h6>
              <h2 className="text-primary mb-0">{contacts.length}</h2>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Microservicio Contactos</h6>
              <h4 className="text-success mb-0">Activo (Puerto 8081)</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-dark text-light border-secondary p-3">
              <h6 className="text-muted text-uppercase small">Base de Datos</h6>
              <h4 className="text-info mb-0">MongoDB Atlas</h4>
            </div>
          </div>
        </div>

        <div className="card bg-dark text-light border-secondary">
          <div className="card-header border-secondary d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Bandeja de Contactos (Leads)</h5>
            <button
              className="btn btn-sm btn-outline-light"
              onClick={() => {
                setLoading(true);
                listContacts().then((d) => setContacts(d)).finally(() => setLoading(false));
              }}
            >
              Refrescar
            </button>
          </div>
          <div className="card-body p-0">
            {error && <div className="alert alert-warning m-3">{error}</div>}
            {loading ? (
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
