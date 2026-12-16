import { useEffect } from "react";

import AppRoutes from "./routes";
import { useAuthStore } from "./features/auth/authStore";

function App() {
  const checkAuth = useAuthStore(
    (state) => state.checkAuth,
  );

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <AppRoutes />;
}

export default App;