import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import MatchListPage from './pages/MatchListPage';
import MyPage from './pages/MyPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      {/* Admin Routes - No AppLayout */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Main App Routes - With AppLayout */}
      <Route path="/*" element={
        <AppLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/matches" element={<MatchListPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="*" element={<MatchListPage />} />
          </Routes>
        </AppLayout>
      } />
    </Routes>
  </BrowserRouter>
);

export default App;
