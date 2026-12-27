import React from "react";
import { createRoot } from "react-dom/client";
import App from "./views/App";
import installMockApi from "./demo/mockApi";

// With no backend configured, run on sample data
if (!import.meta.env.REACT_APP_STOCKPILE_API_URL) {
  installMockApi();
}

createRoot(document.getElementById("root")).render(<App />);
