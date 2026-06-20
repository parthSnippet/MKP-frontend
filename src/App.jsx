import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from './Components/User/Navbar';
import ScrollToTop from './Components/User/ScrollToTop';
import ErrorBoundary from './Components/ErrorBoundary';
import SimpleWhatsAppButton from './Components/User/SimpleWhatsAppButton';
import { AuthProvider } from './hooks/useAuth';
import AdminLogin from './Components/Admin/Auth/AdminLogin';
import AdminApp from './Components/Admin/AdminApp';

const HeroSection = lazy(() => import('./Components/User/HeroSection'));
const Services = lazy(() => import('./Pages/User/Services'));

const UserLayout = ({ children }) => (
  <div className="min-h-screen bg-[#0a0f1e] overflow-x-hidden">
    <Navbar />
    {children}
    <ScrollToTop />
    <SimpleWhatsAppButton />
  </div>
);

function App() {
  
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#0a0f1e]">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white text-lg">Loading...</p>
              </div>
            </div>
          }>
            <Routes>
              <Route path="/" element={
                <UserLayout>
                  <HeroSection />
                </UserLayout>
              } />
              <Route path="/services" element={
                <UserLayout>
                  <Services />
                </UserLayout>
              } />
              
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/*" element={<AdminApp />} />
            </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
