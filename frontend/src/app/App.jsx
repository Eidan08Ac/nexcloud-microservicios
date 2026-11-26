import { AuthProvider } from "../features/auth/hooks/useAuth.js";
import AppRouter from "./AppRouter.jsx";

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
