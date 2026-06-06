import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'manager' | 'worker';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if session exists in localStorage
    const savedUser = localStorage.getItem('saas_user_session');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('saas_user_session');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setError(null);
    // Simulate API delay for premium feel
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Specifically authenticate owner requested credentials
    if (email.toLowerCase() === 'giselialmeidadearaujo@gmail.com' && password === '170107') {
      const loggedUser: User = {
        name: 'Giselia Almeida de Araujo',
        email: 'giselialmeidadearaujo@gmail.com',
        role: 'owner',
      };
      setUser(loggedUser);
      localStorage.setItem('saas_user_session', JSON.stringify(loggedUser));
      return true;
    }

    // Default admin fallback for other tests if necessary
    if (email.toLowerCase() === 'admin@platform.com' && password === 'admin123') {
      const loggedUser: User = {
        name: 'Administrador Demo',
        email: 'admin@platform.com',
        role: 'admin',
      };
      setUser(loggedUser);
      localStorage.setItem('saas_user_session', JSON.stringify(loggedUser));
      return true;
    }

    setError('Credenciais inválidas. Verifique seu e-mail e senha.');
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('saas_user_session');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
