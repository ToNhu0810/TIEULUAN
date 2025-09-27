import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Layout/Header";
import { Footer } from "./components/Layout/Footer";
import Home from "./pages/Home/Home";

import ClinicsList from "./pages/Clinics/ClinicsList";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clinics" element={<ClinicsList />} />
          <Route path="*" element={<NotFound />} />  
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
