import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { PostHogProvider } from "@posthog/react";

import App from "./App";
import { initClarity } from "./lib/clarity";
import "./index.css";

initClarity();

const posthogOptions = {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
  defaults: "2026-08-30",
  loaded: (ph: { opt_out_capturing: () => void }) => {
    // don't record your own local testing
    if (import.meta.env.DEV) ph.opt_out_capturing();
  },
} as const;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <PostHogProvider
    apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN}
    options={posthogOptions}
  >
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </PostHogProvider>,
);