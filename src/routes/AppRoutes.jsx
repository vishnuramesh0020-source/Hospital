import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import SkeletonLoader from '../components/ui/SkeletonLoader';
const LandingPage = lazy(() => import('../pages/public/LandingPage'));
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('../pages/auth/ResetPasswordPage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const PatientsListPage = lazy(() => import('../pages/patients/PatientsListPage'));
const PatientDetailPage = lazy(() => import('../pages/patients/PatientDetailPage'));
const DoctorsListPage = lazy(() => import('../pages/doctors/DoctorsListPage'));
const DoctorDetailPage = lazy(() => import('../pages/doctors/DoctorDetailPage'));
const AppointmentsPage = lazy(() => import('../pages/appointments/AppointmentsPage'));
const MedicalRecordsPage = lazy(() => import('../pages/records/MedicalRecordsPage'));
const PrescriptionsPage = lazy(() => import('../pages/prescriptions/PrescriptionsPage'));
const LabReportsPage = lazy(() => import('../pages/lab/LabReportsPage'));
const PharmacyPage = lazy(() => import('../pages/pharmacy/PharmacyPage'));
const BillingPage = lazy(() => import('../pages/billing/BillingPage'));
const NotificationCenterPage = lazy(() => import('../pages/notifications/NotificationCenterPage'));
const ReportsPage = lazy(() => import('../pages/reports/ReportsPage'));
const ManageRolesPage = lazy(() => import('../pages/admin/ManageRolesPage'));
const HospitalMapPage = lazy(() => import('../pages/map/HospitalMapPage'));
export const AppRoutes = ({ MainLayout }) => {
  return (
    <Suspense fallback={<SkeletonLoader type="table" rows={6} />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute moduleKey="dashboard">
              <MainLayout>
                <DashboardPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients"
          element={
            <ProtectedRoute moduleKey="patients">
              <MainLayout>
                <PatientsListPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/patients/:id"
          element={
            <ProtectedRoute moduleKey="patients">
              <MainLayout>
                <PatientDetailPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctors"
          element={
            <ProtectedRoute moduleKey="doctors">
              <MainLayout>
                <DoctorsListPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctors/:id"
          element={
            <ProtectedRoute moduleKey="doctors">
              <MainLayout>
                <DoctorDetailPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute moduleKey="appointments">
              <MainLayout>
                <AppointmentsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/records"
          element={
            <ProtectedRoute moduleKey="records">
              <MainLayout>
                <MedicalRecordsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/prescriptions"
          element={
            <ProtectedRoute moduleKey="prescriptions">
              <MainLayout>
                <PrescriptionsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-reports"
          element={
            <ProtectedRoute moduleKey="lab_reports">
              <MainLayout>
                <LabReportsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pharmacy"
          element={
            <ProtectedRoute moduleKey="pharmacy">
              <MainLayout>
                <PharmacyPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/billing"
          element={
            <ProtectedRoute moduleKey="billing">
              <MainLayout>
                <BillingPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute moduleKey="notifications">
              <MainLayout>
                <NotificationCenterPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute moduleKey="reports">
              <MainLayout>
                <ReportsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute moduleKey="admin_roles">
              <MainLayout>
                <ManageRolesPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/map"
          element={
            <ProtectedRoute moduleKey="map">
              <MainLayout>
                <HospitalMapPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};
export default AppRoutes;