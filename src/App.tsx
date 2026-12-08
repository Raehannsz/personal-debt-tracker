import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { supabaseConfigured } from './lib/supabase';
import { useThemeEffect } from './hooks/useTheme';

// Dashboard = halaman pertama, jadi tetap dimuat langsung di bundle awal.
import { Dashboard } from './pages/Dashboard';

// Halaman lain dimuat saat dibutuhkan (code splitting).
const Debts = lazy(() => import('./pages/Debts').then((m) => ({ default: m.Debts })));
const DebtDetail = lazy(() =>
  import('./pages/DebtDetail').then((m) => ({ default: m.DebtDetail }))
);
const Persons = lazy(() => import('./pages/Persons').then((m) => ({ default: m.Persons })));
const PersonDetail = lazy(() =>
  import('./pages/PersonDetail').then((m) => ({ default: m.PersonDetail }))
);
const Network = lazy(() => import('./pages/Network').then((m) => ({ default: m.Network })));
const Settings = lazy(() => import('./pages/Settings').then((m) => ({ default: m.Settings })));

// Suspense per-route supaya layout (navbar/sidebar) tetap tampil saat halaman dimuat.
function page(element: ReactNode) {
  return <Suspense fallback={<div className="p-4 sm:p-6" />}>{element}</Suspense>;
}

function SupabaseSetupNotice() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-sm text-center space-y-3">
        <div className="text-3xl">⚙️</div>
        <h1 className="font-semibold text-slate-800">Config Supabase belum diisi</h1>
        <p className="text-sm text-slate-500">
          Buat file <code className="bg-slate-100 px-1.5 py-0.5 rounded">.env</code> (salin dari{' '}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">.env.example</code>) lalu isi dengan config
          Supabase kamu. Lihat README bagian "Setup Supabase" untuk langkah lengkapnya.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  useThemeEffect();
  if (!supabaseConfigured) {
    return <SupabaseSetupNotice />;
  }

  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/hutang" element={page(<Debts />)} />
          <Route path="/hutang/:id" element={page(<DebtDetail />)} />
          <Route path="/orang" element={page(<Persons />)} />
          <Route path="/orang/:id" element={page(<PersonDetail />)} />
          <Route path="/jaringan" element={page(<Network />)} />
          <Route path="/settings" element={page(<Settings />)} />
        </Route>
      </Routes>
    </HashRouter>
  );
}