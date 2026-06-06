import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

export default function OwnerPanel() {
  const { user, logout } = useAuth();
  const [tenants, setTenants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [segment, setSegment] = useState('cleanops');
  
  useEffect(() => {
    fetchTenants();
  }, []);

  const fetchTenants = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/tenants');
      const data = await res.json();
      setTenants(data);
    } catch (err) {
      console.error('Failed to fetch tenants', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:4000/api/tenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          domain,
          segment,
          schemaName: `tenant_${domain.replace(/[^a-z0-9]/gi, '_').toLowerCase()}`
        })
      });
      fetchTenants();
      setName('');
      setDomain('');
      setSegment('cleanops');
    } catch (err) {
      console.error('Failed to create tenant', err);
    }
  };

  const handleAccessTenant = (tenantSegment: string) => {
    document.cookie = `tenant-segment-override=${tenantSegment}; path=/; max-age=3600`;
    window.location.href = `/?segment=${tenantSegment}`;
  };

  if (user?.role !== 'owner') {
    return <div>Acesso restrito.</div>;
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <Head>
        <title>Painel do Proprietário - SaaS</title>
      </Head>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold' }}>Painel do Proprietário</h1>
        <Button onClick={logout} variant="outline">Sair da Conta</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
        {/* Form to create tenant */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '20px', fontWeight: 600 }}>Cadastrar Empresa</h2>
          <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px' }}>Nome da Empresa</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px' }}>Domínio de Acesso</label>
              <input value={domain} onChange={(e) => setDomain(e.target.value)} required placeholder="ex: empresa.com.br" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px' }}>Segmento (Sistema)</label>
              <select value={segment} onChange={(e) => setSegment(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }}>
                <option value="cleanops">CleanOps (Limpeza)</option>
                <option value="tecnikops">TecnikOps (Manutenção)</option>
                <option value="kitops">KitOps (Indústria)</option>
                <option value="medocup">MedOcup (Medicina)</option>
              </select>
            </div>
            <Button type="submit" variant="primary" style={{ marginTop: '10px' }}>Criar Empresa</Button>
          </form>
        </div>

        {/* List of tenants */}
        <div>
          <h2 style={{ fontSize: '20px', marginBottom: '20px', fontWeight: 600 }}>Empresas Registradas</h2>
          {loading ? <p>Carregando...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tenants.map((t, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 600 }}>{t.name}</h3>
                    <p style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Domínio: {t.domain} • Segmento: {t.segment}</p>
                  </div>
                  <Button onClick={() => handleAccessTenant(t.segment)} variant="outline">Acessar Sistema</Button>
                </div>
              ))}
              {tenants.length === 0 && <p style={{ color: '#64748b' }}>Nenhuma empresa registrada.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
