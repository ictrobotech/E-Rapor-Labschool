import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';

const Dashboard = lazy(() => import('./pages/Dashboard').then((module) => ({ default: module.Dashboard })));
const Identity = lazy(() => import('./pages/Identity').then((module) => ({ default: module.Identity })));
const Students = lazy(() => import('./pages/Students').then((module) => ({ default: module.Students })));
const Assessments = lazy(() => import('./pages/Assessments').then((module) => ({ default: module.Assessments })));
const Objectives = lazy(() => import('./pages/Objectives').then((module) => ({ default: module.Objectives })));
const CoCurricular = lazy(() => import('./pages/CoCurricular').then((module) => ({ default: module.CoCurricular })));
const Extracurricular = lazy(() => import('./pages/Extracurricular').then((module) => ({ default: module.Extracurricular })));
const Reports = lazy(() => import('./pages/Reports').then((module) => ({ default: module.Reports })));
const Settings = lazy(() => import('./pages/Settings').then((module) => ({ default: module.Settings })));

export default function App() {
  return (
    <Suspense fallback={<div className="page-loader"><span /><strong>Memuat halaman...</strong></div>}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/identitas" element={<Identity />} />
          <Route path="/siswa" element={<Students />} />
          <Route path="/nilai" element={<Assessments />} />
          <Route path="/tujuan-pembelajaran" element={<Objectives />} />
          <Route path="/kokurikuler" element={<CoCurricular />} />
          <Route path="/ekstrakurikuler" element={<Extracurricular />} />
          <Route path="/rapor" element={<Reports />} />
          <Route path="/pengaturan" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
