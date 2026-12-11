import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/globals.css";
import App from "@/App.tsx";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import { NovaUIProvider } from "../../../libs/ui/provider.tsx";
import { installExternalLinkHandler } from "../../../libs/ui/open-external.ts";

installExternalLinkHandler();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NovaUIProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </NovaUIProvider>
  </StrictMode>,
);
