import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface RoleBasedLayoutProps {
  children: React.ReactNode;
}

export const RoleBasedLayout: React.FC<RoleBasedLayoutProps> = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--background-color)' }}>
      {/* Sidebar (Fixed width) */}
      <Sidebar />

      {/* Main Layout Area */}
      <div style={{
        marginLeft: 'var(--sidebar-width)',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: 'calc(100% - var(--sidebar-width))'
      }}>
        {/* Header */}
        <Header />

        {/* Dynamic Page Content */}
        <main style={{
          padding: '32px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }} className="fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};
export default RoleBasedLayout;
