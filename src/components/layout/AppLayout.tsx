import React from 'react';
import Header from './Header';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import SignUpModal from '../auth/SignUpModal';
import MatchModal from '../match/MatchModal';
import CreateMatchModal from '../match/CreateMatchModal';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <LeftSidebar />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </main>
        <RightSidebar />
      </div>
      
      {/* Global Modals */}
      <SignUpModal />
      <MatchModal />
      <CreateMatchModal />
    </div>
  );
};

export default AppLayout;
