import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AdminLayout from './Layout/AdminLayout';
import Dashboard from './Dashboard/Dashboard';
import LeadsList from './Leads/LeadsList';
import LeadDetail from './Leads/LeadDetail';
import ContactsList from './Contacts/ContactsList';
import ContactDetail from './Contacts/ContactDetail';
import Analytics from './Analytics/Analytics';

import ErrorBoundary from '../ErrorBoundary';

const ProtectedRoute = ({ children }) => {
  const { admin, isLoading } = useAuth();
  
  console.log('🔒 ProtectedRoute - Auth state:', { admin: !!admin, isLoading });
  
  if (isLoading) {
    console.log('⏳ ProtectedRoute - Still loading...');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!admin) {
    console.log('ProtectedRoute - No admin found, redirecting to login');
    return <Navigate to="/admin/login" replace />;
  }
  
  console.log('ProtectedRoute - Admin authenticated, rendering children');
  return children;
};

const AdminApp = () => {
  return (
    <ErrorBoundary>
      <Routes>
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leads" element={<LeadsList />} />
          <Route path="leads/:id" element={<LeadDetail />} />
          <Route path="contacts" element={<ContactsList />} />
          <Route path="contacts/:id" element={<ContactDetail />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
};

export default AdminApp;