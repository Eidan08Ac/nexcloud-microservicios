import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";
import LoginForm from "../components/LoginForm.jsx";

export default function LoginPage() {
  const { user, loading, loginWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (loading) {
    return <div className="text-center p-5 text-light">Verificando sesión...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleEmailLogin = async ({ email, password }) => {
    setErrorMessage("");
    setIsSubmitting(true);
    try {
      await loginWithEmail(email, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setErrorMessage("Error al iniciar sesión. Verifica tus credenciales.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage("");
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setErrorMessage("No fue posible autenticar con Google.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--clr-bg, #06090f)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem"
      }}
    >
      <div
        className="card p-4 shadow-lg text-center"
        style={{
          maxWidth: "420px",
          width: "100%",
          background: "var(--clr-surface, #0d1117)",
          borderColor: "rgba(255,255,255,0.1)"
        }}
      >
        <h2 className="text-light mb-1">Nex<span>Cloud</span></h2>
        <p className="text-muted mb-4">Acceso de Administrador / Colaborador</p>

        {errorMessage && (
          <div className="alert alert-danger py-2">{errorMessage}</div>
        )}

        <LoginForm
          onEmailLogin={handleEmailLogin}
          onGoogleLogin={handleGoogleLogin}
          isSubmitting={isSubmitting}
        />

        <div className="mt-4">
          <Link to="/" className="text-decoration-none text-muted small">
            &larr; Volver al sitio principal
          </Link>
        </div>
      </div>
    </div>
  );
}
