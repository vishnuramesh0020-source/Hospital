import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorBoundary from './components/common/ErrorBoundary';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import AppRoutes from './routes/AppRoutes';
import FirstTimePatientModal from './components/common/FirstTimePatientModal';
const MainLayout = ({ children }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />
        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden relative bg-logo-watermark">
          {children}
        </main>
      </div>
      <FirstTimePatientModal />
    </div>
  );
};
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} />
        <AppRoutes MainLayout={MainLayout} />
      </Router>
    </ErrorBoundary>
  );
}
export default App;