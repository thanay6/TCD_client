
import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";

import router from "./router";
import useAuthStore from "../features/auth/store/authStore";

function App() {
  const checkAuth = useAuthStore(
    (state) => state.checkAuth
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center"
      }}>
        Loading TCD...
      </div>
    );
  }

  return <RouterProvider router={router} />;
}

export default App;
