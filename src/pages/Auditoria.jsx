import React from 'react';
import { mockAuditLog } from '../data/mockData';
import { ShieldCheck, LogIn, Edit, Trash2, Download, AlertTriangle, Eye } from 'lucide-react';

const ACTION_CONFIG = {
  LOGIN: { icon: LogIn, bg: '#dcfce7', color: '#16a34a' },
  CREATE: { icon: Edit, bg: '#dbeafe', color: '#2563eb' },
  UPDATE: { icon: Edit, bg: '#fff7ed', color: '#ea580c' },
  READ: { icon: Eye, bg: '#f3f4f6', color: '#6b7280' },
  DELETE: { icon: Trash2, bg: '#fee2e2', color: '#dc2626' },
  EXPORT: { icon: Download, bg: '#ede9fe', color: '#7c3aed' },
};

const RESULT_BADGE = {
  'Exitoso': { bg: '#dcfce7', color: '#166534' },
  'Fallido': { bg: '#fee2e2', color: '#991b1b' },
};

export default function Auditoria() {
  return (
    <div className="p-6 space-y-6 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bitácora de Auditoría</h1>
          <p className="text-sm text-gray-500 mt-1">Registro de accesos y operaciones del sistema — Solo lectura</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-200 bg-amber-50">
          <ShieldCheck size={16} style={{ color: '#ca8a04' }} />
          <span className="text-xs font-semibold text-amber-700">Modo Supervisión</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Accesos Exitosos', val: 5, color: '#166534', bg: '#dcfce7' },
          { label: 'Accesos Fallidos', val: 1, color: '#991b1b', bg: '#fee2e2' },
          { label: 'Modificaciones', val: 4, color: '#1e40af', bg: '#dbeafe' },
          { label: 'Exportaciones', val: 1, color: '#6d28d9', bg: '#ede9fe' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-800">Registro de Eventos</h2>
          <span className="text-xs text-gray-400">{mockAuditLog.length} entradas</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Fecha / Hora', 'Usuario', 'IP', 'Acción', 'Módulo', 'Resultado'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockAuditLog.map(log => {
                const conf = ACTION_CONFIG[log.accion] || ACTION_CONFIG.READ;
                const Icon = conf.icon;
                const resBadge = RESULT_BADGE[log.resultado] || RESULT_BADGE['Exitoso'];
                return (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs text-gray-600">{log.fecha}</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-gray-800 max-w-[150px] truncate">
                      {log.usuario}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs text-gray-500">{log.ip}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: conf.bg }}>
                          <Icon size={12} style={{ color: conf.color }} />
                        </div>
                        <span className="text-xs font-bold" style={{ color: conf.color }}>{log.accion}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-600">{log.modulo}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{ backgroundColor: resBadge.bg, color: resBadge.color }}>
                        {log.resultado}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-400">
            Datos auditables bajo normativa MAAGTIC-SI y Ley Federal de Transparencia. Retención: 5 años.
          </p>
        </div>
      </div>
    </div>
  );
}
