import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { FinanceProvider } from './context/FinanceContext';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Income from './pages/Income';
import Budget from './pages/Budget';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FinanceProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1e1e2e',
                color: '#e2e8f0',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                borderRadius: '10px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#34d399', secondary: '#1e1e2e' } },
              error: { iconTheme: { primary: '#f87171', secondary: '#1e1e2e' } },
            }}
          />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/expenses"
              element={<ProtectedRoute><Expenses /></ProtectedRoute>}
            />
            <Route
              path="/income"
              element={<ProtectedRoute><Income /></ProtectedRoute>}
            />
            <Route
              path="/budget"
              element={<ProtectedRoute><Budget /></ProtectedRoute>}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </FinanceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
