import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material";
import theme from "./styles/theme";
import "./styles/index.css";
import App from "./containers/App.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import LoginPage from "./containers/LoginPage";

const container = document.getElementById("root")!;
createRoot(container).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        {/* <App /> */}
        <LoginPage />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
