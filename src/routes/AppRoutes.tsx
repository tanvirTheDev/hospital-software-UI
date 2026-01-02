import { MainLayout } from '@/components/layout/MainLayout';
import HospitalWorkListPage from '@/pages/HospitalWorkList';
import LoginPage from '@/pages/Login';
import PatientRegistrationPage from '@/pages/PatientRegistration';
import ReportDispatchedPage from '@/pages/ReportDispatched';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/hospital-worklist" replace />} />
          {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
          <Route path="/patient-registration" element={<PatientRegistrationPage />} />
          <Route path="/hospital-worklist" element={<HospitalWorkListPage />} />
          <Route path="/report-dispatched" element={<ReportDispatchedPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
