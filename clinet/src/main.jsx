import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store.js";
import { ToastProvider, ToastViewport  } from "./components/ui/use-toast.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <ToastProvider>
        <App />
        <ToastViewport />
      </ToastProvider>
    </Provider>
  </BrowserRouter>
);
