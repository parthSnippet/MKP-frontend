import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAuth } from '../../../hooks/useAuth';
import LoadingSpinner from '../Common/LoadingSpinner';
import Toast from '../Common/Toast';

const AdminLayout = () => {
  console.log('🏢 AdminLayout component mounted!');
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { admin, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  console.log('🔐 AdminLayout - Auth state:', { admin: !!admin, isLoading, pathname: location.pathname });

  useEffect(() => {
    
    if (!isLoading && !admin) {
      navigate('/admin/login', { replace: true });
    }
  }, [admin, isLoading, navigate]);

  useEffect(() => {
    // Apply dark mode
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    
    setSidebarOpen(false);
  }, [location.pathname]);

  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  
  if (!admin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        darkMode={darkMode}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Top Navbar */}
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)}
          darkMode={darkMode}
          onDarkModeToggle={() => setDarkMode(!darkMode)}
          admin={admin}
        />
        
        {/* Page Content */}
        <main className="flex-1 p-3 lg:p-4 overflow-auto">
          <div className="max-w-full">
            <Outlet />
          </div>
        </main>
      </div>
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Toast Notifications */}
      <Toast />
    </div>
  );
};

export default AdminLayout;