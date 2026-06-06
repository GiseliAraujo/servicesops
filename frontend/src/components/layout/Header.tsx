import React from 'react';
import { useTenant } from '../../hooks/useTenant';
import { useAuth } from '../../context/AuthContext';

export const Header: React.FC = () => {
  const { tenant, config } = useTenant();
  const { user, logout } = useAuth();

  const handleBrandChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextSegment = e.target.value;
    if (nextSegment) {
      window.location.search = `?segment=${nextSegment}`;
    }
  };

  return (
    <header style={{
      height: 'var(--header-height)',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid var(--gray-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Brand Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          backgroundColor: 'var(--primary-color)',
          color: '#ffffff',
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '18px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {tenant?.segment ? tenant.segment.substring(0, 2).toUpperCase() : 'CO'}
        </div>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)' }}>
            {tenant?.name || 'SaaS Platform'}
          </h1>
          <p style={{ fontSize: '11px', color: 'var(--gray-500)', marginTop: '2px' }}>
            {config?.tagline || 'Single Codebase Multi-Brand Demo'}
          </p>
        </div>
      </div>

      {/* Right Side Tools & Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Switcher ONLY visible for preview / local testing */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          backgroundColor: 'var(--gray-100)',
          borderRadius: '8px',
          border: '1px solid var(--gray-200)'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--gray-600)' }}>
            Demonstração:
          </span>
          <select 
            value={tenant?.segment || 'cleanops'} 
            onChange={handleBrandChange}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--primary-color)',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="cleanops">CleanOps (Limpeza)</option>
            <option value="tecnikops">TecnikOps (Manutenção)</option>
            <option value="kitops">KitOps (Produção/Kits)</option>
            <option value="medocup">MedOcup (Medicina)</option>
          </select>
        </div>

        {/* User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--gray-900)' }}>
                {user?.name || 'Administrador'}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                {user?.role === 'owner' ? 'Proprietária 👑' : `Plano ${tenant?.plan.toUpperCase() || 'BUSINESS'}`}
              </div>
            </div>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-color)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
              boxShadow: 'var(--shadow-sm)',
              border: '2px solid #ffffff'
            }}>
              {user ? user.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() : 'AD'}
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '8px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.05)';
            }}
          >
            🚪 Sair
          </button>
        </div>
      </div>
    </header>
  );
};
export default Header;
