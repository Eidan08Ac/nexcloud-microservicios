import { useState } from "react";

export default function LoginForm({ onEmailLogin, onGoogleLogin, isSubmitting }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onEmailLogin({ email: email.trim(), password });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-3">
        <div className="mb-3 text-start">
          <label className="form-label text-light">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
            placeholder="usuario@ejemplo.com"
          />
        </div>
        <div className="mb-4 text-start">
          <label className="form-label text-light">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isSubmitting}
            placeholder="••••••••"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? "Accediendo..." : "Ingresar con correo"}
        </button>
      </form>

      <div className="text-center my-3 text-muted">o bien</div>

      <button
        type="button"
        className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"
        onClick={onGoogleLogin}
        disabled={isSubmitting}
      >
        <span>Continuar con Google</span>
      </button>
    </div>
  );
}
