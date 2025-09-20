import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeContext";
import { KorzinaProvider, Korzina } from "./components/Korzina";
import Menu from "./components/Menu";
import GlobalStyles from "./components/GlobalStyles";
import { Products} from "./components/Products";
import { LoginTab } from "./components/LoginTab";
import { AuthProvider } from "./components/AuthContext";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <KorzinaProvider>
          <BrowserRouter>
            <GlobalStyles>
              <Menu />
              <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/korzina" element={<Korzina />} />
                <Route path="/login" element={<LoginTab />} />
              </Routes>
            </GlobalStyles>
          </BrowserRouter>
        </KorzinaProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}