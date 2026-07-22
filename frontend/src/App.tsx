import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SearchLeads from './pages/SearchLeads';
import History from './pages/History';
import AnalysisView from './pages/AnalysisView';
import OpportunityView from './pages/OpportunityView';
import BlueprintView from './pages/BlueprintView';
import Pricing from './pages/Pricing';
import TrojanDemo from './pages/TrojanDemo';
import ProfilePage from './pages/Profile';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground dark">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/demo/:id" element={<TrojanDemo />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/search-leads" element={<ProtectedRoute><SearchLeads /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
            <Route path="/analysis/:id" element={<ProtectedRoute><AnalysisView /></ProtectedRoute>} />
            <Route path="/opportunity/:id" element={<ProtectedRoute><OpportunityView /></ProtectedRoute>} />
            <Route path="/blueprint/:id" element={<ProtectedRoute><BlueprintView /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
