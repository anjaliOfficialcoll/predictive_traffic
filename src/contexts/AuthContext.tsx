import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, LoginCredentials, AuthContextType } from '../types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock JWT decode function
const decodeToken = (token: string): User => {
  // In a real app, you'd decode the actual JWT
  const mockUsers = {
    'admin-token': {
      id: 'admin-1',
      email: 'admin@trafficflow.ai',
      name: 'System Administrator',
      role: 'admin' as const,
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    },
    'user-token': {
      id: 'user-1',
      email: 'commuter@example.com',
      name: 'Daily Commuter',
      role: 'user' as const,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  };
  
  return mockUsers[token as keyof typeof mockUsers] || mockUsers['user-token'];
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    token: null
  });

  const checkAuth = () => {
    const token = localStorage.getItem('auth-token');
    if (token) {
      try {
        const user = decodeToken(token);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          token
        });
      } catch (error) {
        localStorage.removeItem('auth-token');
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          token: null
        });
      }
    } else {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        token: null
      });
    }
  };

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    // Mock authentication - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let token: string;
    if (credentials.email === 'admin@trafficflow.ai' && credentials.password === 'admin123') {
      token = 'admin-token';
    } else if (credentials.email === 'user@example.com' && credentials.password === 'user123') {
      token = 'user-token';
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      throw new Error('Invalid credentials');
    }

    const user = decodeToken(token);
    localStorage.setItem('auth-token', token);
    
    setAuthState({
      user,
      isAuthenticated: true,
      isLoading: false,
      token
    });
  };

  const logout = () => {
    localStorage.removeItem('auth-token');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null
    });
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{
      user: authState.user,
      isAuthenticated: authState.isAuthenticated,
      isLoading: authState.isLoading,
      login,
      logout,
      checkAuth
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};