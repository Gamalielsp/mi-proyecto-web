import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios'; // <-- Usamos axios estándar en lugar del SDK obsoleto
import { appParams } from '@/lib/app-params';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Simulamos un usuario local por defecto para saltarnos el bloqueo
  const [user, setUser] = useState({ id: 'local-123', name: 'Usuario Local', role: 'admin' });
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Siempre logueado localmente
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(true);
  const [appPublicSettings, setAppPublicSettings] = useState({ id: 'local', public_settings: {} });

  useEffect(() => {
    checkAppState();
  }, []);

  const checkAppState = async () => {
    // Código simplificado que no depende de los servidores externos de Base44
    setIsLoadingPublicSettings(true);
    setAuthError(null);
    try {
      // Si en el futuro montas tu backend, aquí harías un axios.get('http://localhost:8000/api/settings')
      setIsLoadingPublicSettings(false);
      setIsLoadingAuth(false);
      setAuthChecked(true);
    } catch (error) {
      console.error('Error simulando el estado:', error);
      setIsLoadingPublicSettings(false);
      setIsLoadingAuth(false);
    }
  };

  const checkUserAuth = async () => {
    setIsLoadingAuth(true);
    // Simulación exitosa automática
    setIsAuthenticated(true);
    setIsLoadingAuth(false);
    setAuthChecked(true);
  };

  const logout = (shouldRedirect = true) => {
    // Limpieza local en lugar de llamar al SDK externo
    setUser(null);
    setIsAuthenticated(false);
    console.log('Sesión local cerrada.');
  };

  const navigateToLogin = () => {
    console.log('Redirección simulada a inicio de sesión local.');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      authChecked,
      logout,
      navigateToLogin,
      checkUserAuth,
      checkAppState
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};