import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext.tsx";
import { OrderProvider } from "./context/OrderContext.tsx";
import { ProductProvider } from "./context/ProductContext.tsx";
import { UserProvider } from "./context/UserContext.tsx";
import { SettingsProvider } from "./context/SettingsContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <CartProvider>
          <OrderProvider>
            <ProductProvider>
              <UserProvider>
                <AuthProvider>
                  <App />
                </AuthProvider>
              </UserProvider>
            </ProductProvider>
          </OrderProvider>
        </CartProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>,
);
