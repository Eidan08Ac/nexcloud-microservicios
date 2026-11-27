import { AuthProvider } from "../features/auth/hooks/useAuth.jsx";
import AppRouter from "./AppRouter.jsx";

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
