import { AuthProvider } from "@/context/AuthContext.tsx";
import { LayoutProvider } from "@/context/LayoutContext.tsx";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import DevMode from "./context/DevModeContext.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FluentProvider theme={webLightTheme}>
      <DevMode>
        <BrowserRouter>
          <LayoutProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </LayoutProvider>
        </BrowserRouter>
      </DevMode>
    </FluentProvider>
  </StrictMode>
);
