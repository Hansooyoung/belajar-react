import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Test from "./HelloWorld";

createRoot(document.getElementById("app")).render(
    <StrictMode>
        <Test />
    </StrictMode>
) 