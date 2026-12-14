import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import AlimentePage from "./pages/AlimentePage.jsx";
import AlimentDetaliuPage from "./pages/AlimentDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import ChopAndCook from "./pages/ChopAndCook.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rute publice */}
        <Route path="/despre" element={<DesprePage />} />
        <Route path="/joc" element={<ChopAndCook />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rute private: doar pentru utilizatori autentificați */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AlimentePage />} />
          <Route path="/alimente/:id" element={<AlimentDetaliuPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}