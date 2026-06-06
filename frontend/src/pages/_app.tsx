import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { TenantProvider } from "../context/TenantProvider";
import { AuthProvider, useAuth } from "../context/AuthContext";
import RoleBasedLayout from "../components/layout/RoleBasedLayout";
import Login from "../components/auth/Login";

function AppContent({ Component, pageProps }: { Component: any; pageProps: any }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'sans-serif',
        background: '#090d16',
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
        <div>Autenticando sessão...</div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <RoleBasedLayout>
      <Component {...pageProps} />
    </RoleBasedLayout>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <TenantProvider>
      <AuthProvider>
        <AppContent Component={Component} pageProps={pageProps} />
      </AuthProvider>
    </TenantProvider>
  );
}

