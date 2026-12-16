import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Identity } from './pages/Identity';
import { Students } from './pages/Students';
import { Assessments } from './pages/Assessments';
import { Objectives } from './pages/Objectives';
import { CoCurricular } from './pages/CoCurricular';
import { Extracurricular } from './pages/Extracurricular';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

export default function App() {
  return (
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
  );
}
