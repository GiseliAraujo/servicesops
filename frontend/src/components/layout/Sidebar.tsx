import React from 'react';
import { useTenant } from '../../hooks/useTenant';

export const Sidebar: React.FC = () => {
  const { tenant, config } = useTenant();
  const modules = config?.modules;
  const vocab = config?.vocabulary;

  // Define dynamic menu items based on modules config
  const menuItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: '📊', show: true },
    { id: 'crm', label: 'Clientes (CRM)', icon: '👥', show: !!modules?.crm },
    { 
      id: 'calendar', 
      label: vocab?.orderPlural ? `${vocab.orderPlural} (Agenda)` : 'Calendário', 
      icon: '📅', 
      show: !!modules?.calendar 
    },
    { id: 'financial', label: 'Financeiro', icon: '💰', show: !!modules?.financial },
    // Segment Specific Modules
    { id: 'gpsTracking', label: 'Rastrear Equipes (GPS)', icon: '📍', show: !!modules?.gpsTracking },
    { 
      id: 'serviceOrders', 
      label: vocab?.orderPlural || 'Ordens de Serviço', 
      icon: '🔧', 
      show: !!modules?.serviceOrders 
    },
    { id: 'inventoryKits', label: 'Composição de Kits', icon: '📦', show: !!modules?.inventoryKits },
    { id: 'occupationalExams', label: 'Exames & ASO', icon: '🩺', show: !!modules?.occupationalExams },
    { id: 'reports', label: 'Relatórios & Métricas', icon: '📈', show: !!modules?.reports },
  ];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      backgroundColor: 'var(--sidebar-bg)',
      color: 'var(--sidebar-text)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 101,
      boxShadow: 'var(--shadow-lg)',
      transition: 'background-color var(--transition-speed) ease'
    }}>
      {/* Brand Header */}
      <div style={{
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <span style={{
          fontSize: '20px',
          fontWeight: 800,
          letterSpacing: '1px',
          color: '#ffffff'
        }}>
          {config?.name.toUpperCase() || 'SAAS'}
        </span>
        <span style={{
          marginLeft: '6px',
          fontSize: '10px',
          background: 'rgba(255,255,255,0.15)',
          padding: '2px 6px',
          borderRadius: '4px',
          textTransform: 'uppercase',
          fontWeight: 'bold'
        }}>
          v1.0
        </span>
      </div>

      {/* Navigation List */}
      <nav style={{ flex: 1, padding: '24px 12px', overflowY: 'auto' }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.filter(item => item.show).map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`} 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: 'var(--border-radius)',
                  fontSize: '14px',
                  fontWeight: 500,
                  transition: 'all 0.15s ease',
                  backgroundColor: item.id === 'dashboard' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  color: item.id === 'dashboard' ? '#ffffff' : 'var(--sidebar-text)',
                  opacity: item.id === 'dashboard' ? 1 : 0.85
                }}
                onMouseOver={(e) => {
                  if (item.id !== 'dashboard') {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.opacity = '1';
                    e.currentTarget.style.transform = 'translateX(2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (item.id !== 'dashboard') {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.opacity = '0.85';
                    e.currentTarget.style.transform = 'none';
                  }
                }}
              >
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sidebar Footer */}
      <div style={{
        padding: '20px 24px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        fontSize: '12px',
        opacity: 0.7
      }}>
        <div>Segmento: <strong style={{ color: '#fff' }}>{tenant?.segment}</strong></div>
        <div style={{ marginTop: '4px', fontSize: '10px' }}>Powered by Single Codebase</div>
      </div>
    </aside>
  );
};
export default Sidebar;
