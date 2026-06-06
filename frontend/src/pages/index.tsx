import React, { useState } from 'react';
import Head from 'next/head';
import { useTenant } from '../hooks/useTenant';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

export default function Dashboard() {
  const { tenant, config } = useTenant();
  const { user } = useAuth();
  const vocab = config?.vocabulary;
  const modules = config?.modules;

  const [simulatedActions, setSimulatedActions] = useState<string[]>([]);

  const handleActionClick = (actionName: string) => {
    const time = new Date().toLocaleTimeString();
    setSimulatedActions(prev => [`[${time}] Sucesso: ${actionName}`, ...prev.slice(0, 4)]);
  };

  // Mocked dynamic statistics based on active vocabulary
  const stats = [
    {
      title: `${vocab?.workforce || 'Profissionais'} Ativos`,
      value: '12',
      change: '+2 esta semana',
      icon: '👥',
      bgGradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%)',
    },
    {
      title: `${vocab?.orderPlural || 'Agendamentos'} Pendentes`,
      value: '24',
      change: '6 concluídos hoje',
      icon: '📅',
      bgGradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%)',
    },
    {
      title: `Tipos de ${vocab?.service || 'Serviços'}`,
      value: '8',
      change: '2 customizados',
      icon: '⚡',
      bgGradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%)',
    },
    {
      title: `${vocab?.location || 'Locais'} Atendidos`,
      value: '142',
      change: '12 novos este mês',
      icon: '📍',
      bgGradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(109, 40, 217, 0.1) 100%)',
    },
  ];

  return (
    <>
      <Head>
        <title>{config?.name || 'SaaS Portal'} - Dashboard Operacional</title>
        <meta name="description" content="Dashboard multi-tenant single codebase" />
      </Head>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* Welcome Section */}
        <div style={{
          padding: '24px',
          borderRadius: 'var(--border-radius)',
          background: 'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(248,250,252,0.6) 100%)',
          border: '1px solid var(--gray-200)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--gray-900)' }}>
                Olá, {user?.name || 'Administrador'} 👋
              </h2>
              {user?.role === 'owner' && (
                <span style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  color: '#10b981',
                  padding: '3px 8px',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  Proprietária 👑
                </span>
              )}
            </div>
            <p style={{ color: 'var(--gray-600)', marginTop: '8px', fontSize: '14px' }}>
              Bem-vindo ao painel corporativo do <strong>{config?.name}</strong>. Todos os dados operacionais abaixo pertencem a <strong>{tenant?.name}</strong>.
            </p>
          </div>
          <div>
            <Button variant="primary" onClick={() => handleActionClick(`Exportar dados do ${tenant?.name}`)}>
              Exportar Relatório
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px'
        }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{
              background: '#ffffff',
              padding: '24px',
              borderRadius: 'var(--border-radius)',
              border: '1px solid var(--gray-200)',
              boxShadow: 'var(--shadow-sm)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '140px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-500)' }}>{stat.title}</span>
                <span style={{ fontSize: '24px' }}>{stat.icon}</span>
              </div>
              <div style={{ marginTop: '16px' }}>
                <span style={{ fontSize: '32px', fontWeight: 700, color: 'var(--gray-900)' }}>{stat.value}</span>
                <div style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, marginTop: '4px' }}>
                  {stat.change}
                </div>
              </div>
              {/* Corner branding line */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '4px',
                backgroundColor: 'var(--primary-color)',
                opacity: 0.8
              }} />
            </div>
          ))}
        </div>

        {/* Dynamic Vocabulary and Actions Demonstration */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '24px'
        }}>
          {/* Operations Panel */}
          <div style={{
            background: '#ffffff',
            padding: '28px',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--gray-200)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '6px' }}>
              Painel de Operações Rápidas
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--gray-500)', marginBottom: '20px' }}>
              Todas as ações e termos abaixo alteram de acordo com o segmento carregado no tenant.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
              <Button variant="outline" onClick={() => handleActionClick(`Criar Novo(a) ${vocab?.order || 'Ordem'}`)}>
                ➕ Novo(a) {vocab?.order || 'Ordem'}
              </Button>
              <Button variant="outline" onClick={() => handleActionClick(`Vincular ${vocab?.workforce || 'Operador'} ao ${vocab?.location || 'Local'}`)}>
                🔗 Alocar {vocab?.workforce || 'Colaborador'}
              </Button>
              <Button variant="outline" onClick={() => handleActionClick(`Configurar tipo de ${vocab?.service || 'Serviço'}`)}>
                ⚙️ Ajustar {vocab?.service || 'Serviço'}
              </Button>
            </div>

            {/* Audit Logs */}
            <div style={{
              background: 'var(--gray-50)',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid var(--gray-200)',
              minHeight: '130px'
            }}>
              <h4 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-500)', textTransform: 'uppercase', marginBottom: '8px' }}>
                Histórico de Ações Executadas (Simulação)
              </h4>
              {simulatedActions.length === 0 ? (
                <div style={{ fontSize: '13px', color: 'var(--gray-400)', fontStyle: 'italic', marginTop: '12px' }}>
                  Nenhuma ação executada ainda. Clique nos botões acima para testar.
                </div>
              ) : (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {simulatedActions.map((log, index) => (
                    <li key={index} style={{ fontSize: '13px', color: 'var(--gray-700)', fontFamily: 'monospace' }}>
                      {log}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Module Feature Flags Panel */}
          <div style={{
            background: '#ffffff',
            padding: '28px',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--gray-200)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--gray-900)', marginBottom: '6px' }}>
              Módulos Ativos
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--gray-500)', marginBottom: '20px' }}>
              Quais recursos estão liberados para o plano deste tenant.
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {modules && Object.entries(modules).map(([modName, isEnabled]) => (
                <li key={modName} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: isEnabled ? 'rgba(16, 185, 129, 0.06)' : 'rgba(239, 68, 68, 0.03)',
                  border: isEnabled ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(239, 68, 68, 0.1)',
                  borderRadius: '6px',
                  fontSize: '13px'
                }}>
                  <span style={{ fontWeight: 600, color: 'var(--gray-800)', textTransform: 'capitalize' }}>
                    {modName.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '12px',
                    backgroundColor: isEnabled ? '#10b981' : '#ef4444',
                    color: '#ffffff',
                    textTransform: 'uppercase'
                  }}>
                    {isEnabled ? 'Ativo' : 'Bloqueado'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
