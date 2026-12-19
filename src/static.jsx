import { renderToString } from "react-dom/server";
import { ThemeProvider } from "./context/ThemeContext";
import App from "./App";

export const markup = renderToString(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
