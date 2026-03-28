import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// ... rest of imports
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ISO9000 from './pages/ISO9000';      
import CE from './pages/CE';
import DocsDB from './pages/DocsDB';
import PendingApprovals from './pages/PendingApprovals';
import DocumentDetail from './pages/DocumentDetail';
import SearchResults from './pages/SearchResults';
import ProtectedRoute from './components/Layout/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/iso9000"
              element={<ProtectedRoute><ISO9000 /></ProtectedRoute>}
            />
            <Route
              path="/ce"
              element={<ProtectedRoute><CE /></ProtectedRoute>}
            />
            <Route
              path="/docsdb"
              element={<ProtectedRoute><DocsDB /></ProtectedRoute>}
            />
            <Route
              path="/pending"
              element={<ProtectedRoute><PendingApprovals /></ProtectedRoute>}
            />
            <Route
              path="/document/:id"
              element={<ProtectedRoute><DocumentDetail /></ProtectedRoute>}
            />
            <Route
              path="/search"
              element={<ProtectedRoute><SearchResults /></ProtectedRoute>}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;