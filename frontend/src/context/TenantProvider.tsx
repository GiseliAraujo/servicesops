import React, { useState, useEffect } from 'react';
import { TenantContext } from './TenantContext';
import { Tenant, SegmentConfig } from '@services/shared';

interface TenantProviderProps {
  children: React.ReactNode;
}

export const TenantProvider: React.FC<TenantProviderProps> = ({ children }) => {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [config, setConfig] = useState<SegmentConfig | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTenantConfig = async () => {
      try {
        setIsLoading(true);
        // We get the current host (e.g. cleanops.com.br, tenant-abc.tecnikops.com.br, or localhost:3000)
        const currentHost = typeof window !== 'undefined' ? window.location.host : '';

        // Call our internal API endpoint which resolves tenant based on Host
        const response = await fetch(`/api/tenant/config?host=${encodeURIComponent(currentHost)}`);
        
        if (!response.ok) {
          throw new Error(`Failed to load tenant configuration. Status: ${response.status}`);
        }

        const data = await response.json();
        setTenant(data.tenant);
        setConfig(data.config);
      } catch (err: any) {
        console.error('Error fetching tenant config:', err);
        setError(err.message || 'Unknown error occurred while loading tenant context.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTenantConfig();
  }, []);

  // Update CSS Custom Properties when the theme config changes
  useEffect(() => {
    if (config?.theme) {
      const root = document.documentElement;
      const theme = config.theme;
      
      root.style.setProperty('--primary-color', theme.primaryColor);
      root.style.setProperty('--secondary-color', theme.secondaryColor);
      root.style.setProperty('--background-color', theme.backgroundColor);
      root.style.setProperty('--text-color', theme.textColor);
      root.style.setProperty('--sidebar-bg', theme.sidebarBg);
      root.style.setProperty('--sidebar-text', theme.sidebarText);
      root.style.setProperty('--border-radius', theme.borderRadius);
      root.style.setProperty('--font-family', theme.fontFamily);
    }
  }, [config]);

  // Fallback Loading UI
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'sans-serif',
        background: '#0f172a',
        color: '#f8fafc'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid rgba(255,255,255,0.1)',
          borderTop: '4px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '16px'
        }} />
        <div>Carregando tenant...</div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Fallback Error UI
  if (error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'sans-serif',
        background: '#fef2f2',
        color: '#991b1b',
        padding: '24px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>Erro de Configuração</h1>
        <p style={{ maxWidth: '500px', marginBottom: '16px' }}>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          style={{
            padding: '8px 16px',
            background: '#991b1b',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  return (
    <TenantContext.Provider value={{ tenant, config, isLoading, error }}>
      {children}
    </TenantContext.Provider>
  );
};
