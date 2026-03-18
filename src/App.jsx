import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ROLES } from './data/mockData';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Toast from './components/Toast';
import FichaTecnica from './pages/FichaTecnica';
import Dashboard from './pages/Dashboard';
import Inventario from './pages/Inventario';
import Incidencias from './pages/Incidencias';
import Movimientos from './pages/Movimientos';
import EscanerQR from './pages/EscanerQR';
import GestionUsuarios from './pages/GestionUsuarios';
import Auditoria from './pages/Auditoria';
import Configuracion from './pages/Configuracion';

function PageRouter() {
  const { currentPage } = useApp();

  const pages = {
    dashboard: <Dashboard />,
    inventario: <Inventario />,
    incidencias: <Incidencias />,
    movimientos: <Movimientos />,
    escaner: <EscanerQR />,
    usuarios: <GestionUsuarios />,
    auditoria: <Auditoria />,
    configuracion: <Configuracion />,
  };

  return pages[currentPage] || <Dashboard />;
}

function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <PageRouter />
        </main>
      </div>
      {/* Global overlay components */}
      <FichaTecnica />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
