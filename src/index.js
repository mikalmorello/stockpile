import React from "react";
import { render } from "react-dom";
import App from "./views/App";
import installMockApi from "./demo/mockApi";

// With no backend configured, run on sample data
if (!process.env.REACT_APP_STOCKPILE_API_URL) {
  installMockApi();
}

const rootElement = document.getElementById("root");

render(<App />, rootElement);
