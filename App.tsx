import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SimpleBackgroundService } from './src/services/simpleBackgroundService';

export default function App() {
  useEffect(() => {
    // Inicializar o serviço de background quando o app carregar
    const initializeBackgroundService = async () => {
      try {
        console.log('🚀 Inicializando SimpleBackgroundService...');
        await SimpleBackgroundService.initialize();
      } catch (error) {
        console.error('❌ Erro ao inicializar SimpleBackgroundService:', error);
      }
    };

    initializeBackgroundService();

    // Cleanup quando o componente for desmontado
    return () => {
      console.log('🧹 Limpando SimpleBackgroundService...');
      SimpleBackgroundService.stop();
    };
  }, []);

  return (
    <AuthProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
