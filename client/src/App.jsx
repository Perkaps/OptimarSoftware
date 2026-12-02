import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import { DataProvider } from './context/DataContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Inicio from './pages/Inicio.jsx';
import Almacen from './pages/Almacen.jsx';
import Entregas from './pages/Entregas.jsx';
import Alertas from './pages/Alertas.jsx';

export default function App() {
  const { user } = useAuth();
  if (!user) return <Login />;
  return (
    <DataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/almacen" element={<Almacen />} />
          <Route path="/entregas" element={<Entregas />} />
          <Route path="/alertas" element={<Alertas />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </DataProvider>
  );
}
