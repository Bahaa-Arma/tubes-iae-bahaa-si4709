import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import apolloClient from './config/apolloClient';
import { useAuthStore } from './store/authStore';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import WorkoutPage from './pages/workout/WorkoutPage';
import WorkoutDetailPage from './pages/workout/WorkoutDetailPage';
import DietPage from './pages/diet/DietPage';
import DietDetailPage from './pages/diet/DietDetailPage';
import SchedulePage from './pages/schedule/SchedulePage';
import ProgressPage from './pages/progress/ProgressPage';
import SubscriptionPage from './pages/subscription/SubscriptionPage';
import ProfilePage from './pages/ProfilePage';
import Layout from './components/layout/Layout';

function ProtectedRoute({ children }) {
  const { token } = useAuthStore();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardPage />} />
            <Route path="workout" element={<WorkoutPage />} />
            <Route path="workout/:id" element={<WorkoutDetailPage />} />
            <Route path="diet" element={<DietPage />} />
            <Route path="diet/:id" element={<DietDetailPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="subscription" element={<SubscriptionPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </Router>
    </ApolloProvider>
  );
}

export default App;
