import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginPage } from "./pages/login";
import { RegisterPage } from "../src/pages/Register";
import { Header } from "./components/Layout/Header";
import { Footer } from "./components/Layout/Footer";
import Home from "./pages/Home/Home";

import ClinicsList from "./pages/Clinics/ClinicsList";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/clinics"
          element={
            <>
              <Header />
              <ClinicsList />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
