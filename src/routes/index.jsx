import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Loading Component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Lazy load layouts - PATH FIXED: ../components/common/Layout
const Layout = lazy(() => import('../components/common/Layout'));

// ==================== DASHBOARD ====================
// PATH FIXED: ../pages/dashboard/DashboardPage
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));

// ==================== ACADEMIC PAGES ====================
// PATH FIXED: ../pages/academic/TeachersPage
const TeachersPage = lazy(() => import('../pages/academic/TeachersPage'));
const StudentsPage = lazy(() => import('../pages/academic/StudentsPage'));
const ClassesPage = lazy(() => import('../pages/academic/ClassesPage'));
const AttendancePage = lazy(() => import('../pages/academic/AttendancePage'));
const ExamsPage = lazy(() => import('../pages/academic/ExamsPage'));

// ==================== FINANCE PAGES ====================
// PATH FIXED: ../pages/finance/FeesPage
const FeesPage = lazy(() => import('../pages/finance/FeesPage'));
const InvoicesPage = lazy(() => import('../pages/finance/InvoicesPage'));

// ==================== ADMINISTRATION PAGES ====================
// PATH FIXED: ../pages/administration/StaffPage
const StaffPage = lazy(() => import('../pages/administration/StaffPage'));
const DepartmentsPage = lazy(() => import('../pages/administration/DepartmentsPage'));
const SettingsPage = lazy(() => import('../pages/administration/SettingsPage'));

// ==================== PROFILE PAGES ====================
// PATH FIXED: ../pages/profile/ProfilePage
const ProfilePage = lazy(() => import('../pages/profile/ProfilePage'));

// ==================== UTILITY PAGES ====================
// PATH FIXED: ../pages/NotFound
const NotFound = lazy(() => import('../pages/NotFound'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<PageLoader />}>
        <Layout />
      </Suspense>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      
      // Dashboard
      { 
        path: 'dashboard', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <DashboardPage />
          </Suspense>
        ) 
      },
      
      // Academic Routes
      { 
        path: 'teachers', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <TeachersPage />
          </Suspense>
        ) 
      },
      { 
        path: 'students', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <StudentsPage />
          </Suspense>
        ) 
      },
      { 
        path: 'classes', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <ClassesPage />
          </Suspense>
        ) 
      },
      { 
        path: 'attendance', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <AttendancePage />
          </Suspense>
        ) 
      },
      { 
        path: 'exams', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <ExamsPage />
          </Suspense>
        ) 
      },
      
      // Finance Routes
      { 
        path: 'fees', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <FeesPage />
          </Suspense>
        ) 
      },
      { 
        path: 'invoices', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <InvoicesPage />
          </Suspense>
        ) 
      },
      
      // Administration Routes
      { 
        path: 'staff', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <StaffPage />
          </Suspense>
        ) 
      },
      { 
        path: 'departments', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <DepartmentsPage />
          </Suspense>
        ) 
      },
      { 
        path: 'settings', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <SettingsPage />
          </Suspense>
        ) 
      },
      
      // Profile Routes
      { 
        path: 'profile', 
        element: (
          <Suspense fallback={<PageLoader />}>
            <ProfilePage />
          </Suspense>
        ) 
      },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<PageLoader />}>
        <NotFound />
      </Suspense>
    ),
  },
]);

export default router;