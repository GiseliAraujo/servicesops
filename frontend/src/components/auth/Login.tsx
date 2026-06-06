import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { segments, SegmentType } from '@services/shared';
import Button from '../common/Button';

export const Login: React.FC = () => {
  const { login, error: authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<SegmentType>('cleanops');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get active segment details for styling the login page
  const activeSegment = segments[selectedSegment];
  const theme = activeSegment.theme;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Temporarily store the chosen segment in cookie/query so the dashboard matches it
      if (typeof window !== 'undefined') {
        document.cookie = `tenant-segment-override=${selectedSegment}; path=/; max-age=3600`;
      }
      
      const success = await login(email, password);
      if (!success) {
        setError('E-mail ou senha incorretos. Tente novamente.');
      } else {
        if (email.toLowerCase() === 'giselialmeidadearaujo@gmail.com') {
          window.location.href = '/owner';
        } else {
          // Redirect or refresh query param
          window.location.search = `?segment=${selectedSegment}`;
        }
      }
    } catch (err) {
      setError('Ocorreu um erro ao tentar realizar o login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#090d16',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Outfit', 'Inter', sans-serif",
      position: 'relative',
      overflow: 'hidden',
      padding: '20px',
    }}>
      {/* Background Animated/Glow Blobs */}
      <div style={{
        position: 'absolute',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.primaryColor}22 0%, rgba(0,0,0,0) 70%)`,
        top: '-10%',
        left: '-10%',
        filter: 'blur(60px)',
        zIndex: 1,
        transition: 'background var(--transition-speed) ease'
      }} />
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.secondaryColor}15 0%, rgba(0,0,0,0) 75%)`,
        bottom: '-15%',
        right: '-10%',
        filter: 'blur(70px)',
        zIndex: 1,
        transition: 'background var(--transition-speed) ease'
      }} />

      {/* Main Glass Container */}
      <div style={{
        width: '100%',
        maxWidth: '460px',
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        zIndex: 10,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
      }}>
        {/* Brand Selector Tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>
            Selecione a Ferramenta / Segmento
          </span>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '4px',
          }}>
            {(['cleanops', 'tecnikops', 'kitops', 'medocup'] as SegmentType[]).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSelectedSegment(seg)}
                style={{
                  padding: '8px 4px',
                  borderRadius: '8px',
                  fontSize: '11px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: selectedSegment === seg ? theme.primaryColor : 'transparent',
                  color: selectedSegment === seg ? '#ffffff' : '#94a3b8',
                }}
              >
                {seg === 'cleanops' && 'Clean'}
                {seg === 'tecnikops' && 'Tecnik'}
                {seg === 'kitops' && 'Kit'}
                {seg === 'medocup' && 'Med'}
              </button>
            ))}
          </div>
        </div>

        {/* Header Description */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 800,
            background: `linear-gradient(135deg, #ffffff 0%, ${theme.secondaryColor} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px'
          }}>
            {activeSegment.name}
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginTop: '6px',
            lineHeight: '1.4'
          }}>
            {activeSegment.tagline}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {error && (
            <div style={{
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              borderRadius: '12px',
              padding: '12px 16px',
              color: '#f87171',
              fontSize: '13px',
              fontWeight: 500,
              lineHeight: '1.4',
              textAlign: 'center',
            }}>
              {error}
            </div>
          )}

          {/* Email Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1' }}>
              E-mail do Proprietário
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@gmail.com"
              required
              disabled={loading}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '14px 16px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.primaryColor;
                e.target.style.boxShadow = `0 0 0 3px ${theme.primaryColor}25`;
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.target.style.boxShadow = 'none';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1' }}>
                Senha de Acesso
              </label>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '14px 16px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.primaryColor;
                e.target.style.boxShadow = `0 0 0 3px ${theme.primaryColor}25`;
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.target.style.boxShadow = 'none';
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
              }}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '12px',
              backgroundColor: theme.primaryColor,
              border: 'none',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14px',
              marginTop: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'all 0.2s ease',
            }}
          >
            {loading ? (
              <>
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid rgba(255,255,255,0.2)',
                  borderTop: '2px solid #ffffff',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
                Autenticando...
              </>
            ) : (
              'Entrar na Plataforma'
            )}
          </Button>
        </form>

        {/* Footer Info */}
        <div style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#64748b',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div>
            Acesso seguro para proprietários
          </div>
          <div style={{ fontSize: '10px', color: '#475569' }}>
            Single Codebase architecture • 2026
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;
