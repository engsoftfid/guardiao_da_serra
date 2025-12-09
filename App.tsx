import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { LiveMonitor } from './pages/LiveMonitor';
import { AIAnalyst } from './pages/AIAnalyst';

// Placeholder for Alerts Page (reused concept)
const AlertsPage = () => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center max-w-2xl mx-auto mt-10">
    <h2 className="text-2xl text-white font-bold mb-4">Relatórios de Incidentes</h2>
    <p className="text-slate-400">A lista detalhada de alertas automatizados enviados à gerência aparecerá aqui.</p>
  </div>
);

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="live" element={<LiveMonitor />} />
          <Route path="ai-analyst" element={<AIAnalyst />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;