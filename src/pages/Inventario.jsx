import React, { useState } from 'react';
import { mockAssets } from '../data/mockData';
import { useApp } from '../context/AppContext';
import {
  Search, Filter, QrCode, Eye, Edit, Download, Plus, ChevronLeft, ChevronRight
} from 'lucide-react';

const STATUS_BADGE = {
  'Activo': 'badge-activo',
  'En Reparación': 'badge-reparacion',
  'Baja': 'badge-baja',
};

const TIPO_BADGE = {
  'Capitalizable': { bg: '#dbeafe', color: '#1e40af' },
  'No Capitalizable': { bg: '#f3e8ff', color: '#6b21a8' },
};

export default function Inventario() {
  const { openFicha, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('Capitalizable');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [filterUbicacion, setFilterUbicacion] = useState('Todas');
  const [page, setPage] = useState(1);
  const PER_PAGE = 5;

  const filtered = mockAssets.filter(a => {
    const matchTab = a.tipo === activeTab;
    const matchSearch = search === '' || [a.numSerie, a.equipo, a.resguardo, a.ubicacion]
      .some(f => f.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === 'Todos' || a.estatus === filterStatus;
    const matchUbicacion = filterUbicacion === 'Todas' || a.ubicacion === filterUbicacion;
    return matchTab && matchSearch && matchStatus && matchUbicacion;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const ubicaciones = [...new Set(mockAssets.map(a => a.ubicacion))];

  return (
    <div className="p-6 space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventario de Bienes</h1>
          <p className="text-sm text-gray-500 mt-1">Padrón de activos institucionales — Delegación Jalisco</p>
        </div>
        <button
          onClick={() => showToast('Función de alta de activo disponible en versión completa.', 'info')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #006341, #004d32)' }}>
          <Plus size={16} />
          Nuevo Activo
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
        {['Capitalizable', 'No Capitalizable'].map(tab => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setPage(1); }}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab === 'Capitalizable' ? 'Bienes Capitalizables (IMSS)' : 'Bienes No Capitalizables (Ajenos)'}
            <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full"
              style={{ backgroundColor: activeTab === tab ? '#dcfce7' : '#e5e7eb', color: activeTab === tab ? '#006341' : '#6b7280' }}>
              {mockAssets.filter(a => a.tipo === tab).length}
            </span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por serie, equipo, resguardo..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
            >
              {['Todos', 'Activo', 'En Reparación', 'Baja'].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={filterUbicacion}
              onChange={e => { setFilterUbicacion(e.target.value); setPage(1); }}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
            >
              <option value="Todas">Todas las Ubicaciones</option>
              {ubicaciones.map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
        </div>
        {filtered.length > 0 && (
          <p className="text-xs text-gray-400 mt-2">Mostrando {Math.min(filtered.length, PER_PAGE)} de {filtered.length} registros</p>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">QR</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">No. Serie</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Equipo</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Ubicación</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Resguardo</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Estatus</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
                    No se encontraron activos con los filtros aplicados.
                  </td>
                </tr>
              ) : paginated.map(asset => (
                <tr key={asset.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-green-50 transition-colors">
                      <QrCode size={16} className="text-gray-500 group-hover:text-green-600" />
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-xs text-gray-700 bg-gray-100 px-2 py-1 rounded">{asset.numSerie}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{asset.equipo}</p>
                      <p className="text-xs text-gray-400">{asset.id}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-600 max-w-[160px] truncate">{asset.ubicacion}</td>
                  <td className="px-5 py-3.5 text-xs text-gray-600 max-w-[140px] truncate">{asset.resguardo}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_BADGE[asset.estatus]}`}>
                      {asset.estatus}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => openFicha(asset)}
                        title="Ver Ficha Técnica"
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => showToast('Edición de activo disponible en versión completa.', 'info')}
                        title="Editar"
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => showToast(`Código QR generado para ${asset.numSerie}`, 'success')}
                        title="Generar QR"
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                      >
                        <QrCode size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">
              Página {page} de {totalPages}
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${
                    page === i + 1
                      ? 'text-white'
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                  style={page === i + 1 ? { backgroundColor: '#006341' } : {}}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
