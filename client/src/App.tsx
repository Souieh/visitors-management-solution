import { lazy, Suspense } from "react";
import { useAxiosWithAuth } from "./lib/axios";
import LoadingPage from "./pages/loading";

const AppRouter = lazy(() => import("./AppRouter"));

function App() {
  useAxiosWithAuth();
  return (
    <Suspense fallback={<LoadingPage />}>
      <AppRouter />
    </Suspense>
  );
}

export default App;
