import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import GiftPromo from "./GiftPromo.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GiftPromo />
  </StrictMode>
);
