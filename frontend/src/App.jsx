import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import BoardPage from './pages/BoardPage';
import CreatePage from './pages/CreatePage';
import DetailPage from './pages/DetailPage';
import EditPage from './pages/EditPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import { isMock } from './services/api';

export default function App() {
  return (
    <>
      <Navbar />
      {isMock && <div className="aviso-mock">Modo de prueba: datos simulados sin conexión al backend</div>}
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/anuncios" element={<BoardPage />} />
          <Route path="/anuncios/:id" element={<DetailPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/publicar" element={<CreatePage />} />
            <Route path="/anuncios/:id/editar" element={<EditPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="footer">Clasificados Laguna · Torreón · Gómez Palacio · Lerdo · Matamoros</footer>
    </>
  );
}
