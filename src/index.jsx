import React from "react";
import { createRoot } from "react-dom/client";
import App from "./views/App";
import installMockApi from "./demo/mockApi";
import LIVE_DATA_URL from "./utils/liveDataUrl";

// With no live address set, run on mock data
if (!LIVE_DATA_URL) {
  installMockApi();
}

createRoot(document.getElementById("root")).render(<App />);
