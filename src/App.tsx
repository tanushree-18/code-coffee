import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { VoiceProvider } from './contexts/VoiceContext';
import { Navigation } from './components/Navigation';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { EmployerRegistration } from './pages/EmployerRegistration';
import { EmployeeRegistration } from './pages/EmployeeRegistration';
import { EmployerDashboard } from './pages/EmployerDashboard';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { JobPostingPortal } from './pages/JobPostingPortal';
import { JobsAvailablePortal } from './pages/JobsAvailablePortal';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <VoiceProvider>
            <div className="min-h-screen bg-gray-50">
              <Navigation />
              <main className="pt-16">
                <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register/employer" element={<EmployerRegistration />} />
                  <Route path="/register/employee" element={<EmployeeRegistration />} />
                  
                  <Route path="/employer" element={
                    <ProtectedRoute role="employer">
                      <EmployerDashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/employee" element={
                    <ProtectedRoute role="employee">
                      <EmployeeDashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/employer/jobs" element={
                    <ProtectedRoute role="employer">
                      <JobPostingPortal />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/employee/jobs" element={
                    <ProtectedRoute role="employee">
                      <JobsAvailablePortal />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
            </div>
          </VoiceProvider>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;