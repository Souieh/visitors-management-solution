import AppRouter from "./AppRouter";
import { useAxiosWithAuth } from "./lib/axios";

function App() {
  useAxiosWithAuth();
  return <AppRouter />;
}

export default App;
