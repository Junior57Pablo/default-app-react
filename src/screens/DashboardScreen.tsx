import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/Button';
import { SimpleBackgroundService } from '../services/simpleBackgroundService';

export const DashboardScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const [backgroundTaskState, setBackgroundTaskState] = useState(SimpleBackgroundService.getTaskState());
  const [refreshing, setRefreshing] = useState(false);

  // Atualizar estado da tarefa de background periodicamente
  useEffect(() => {
    const interval = setInterval(() => {
      setBackgroundTaskState(SimpleBackgroundService.getTaskState());
    }, 1000); // Atualizar a cada segundo

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const handleFeaturePress = (feature: string) => {
    Alert.alert(
      'Funcionalidade',
      `Você clicou em: ${feature}`,
      [{ text: 'OK' }]
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setBackgroundTaskState(SimpleBackgroundService.getTaskState());
    setRefreshing(false);
  };

  const handleExecuteTaskManually = async () => {
    try {
      await SimpleBackgroundService.executeTaskManually();
      Alert.alert('Sucesso', 'Tarefa executada manualmente!');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao executar tarefa manualmente');
    }
  };

  const handleToggleBackgroundTask = async () => {
    try {
      if (backgroundTaskState.isRunning) {
        await SimpleBackgroundService.stop();
        Alert.alert('Sucesso', 'Tarefa de background parada');
      } else {
        await SimpleBackgroundService.initialize();
        Alert.alert('Sucesso', 'Tarefa de background iniciada');
      }
      setBackgroundTaskState(SimpleBackgroundService.getTaskState());
    } catch (error) {
      Alert.alert('Erro', 'Falha ao controlar tarefa de background');
    }
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Olá, {user?.name}!</Text>
        <Text style={styles.emailText}>{user?.email}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Funcionalidades</Text>
        
        <View style={styles.featuresGrid}>
          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => handleFeaturePress('Perfil')}
          >
            <Text style={styles.featureIcon}>👤</Text>
            <Text style={styles.featureTitle}>Perfil</Text>
            <Text style={styles.featureDescription}>Visualizar e editar perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => handleFeaturePress('Configurações')}
          >
            <Text style={styles.featureIcon}>⚙️</Text>
            <Text style={styles.featureTitle}>Configurações</Text>
            <Text style={styles.featureDescription}>Ajustar preferências</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => handleFeaturePress('Relatórios')}
          >
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureTitle}>Relatórios</Text>
            <Text style={styles.featureDescription}>Ver estatísticas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => handleFeaturePress('Suporte')}
          >
            <Text style={styles.featureIcon}>💬</Text>
            <Text style={styles.featureTitle}>Suporte</Text>
            <Text style={styles.featureDescription}>Obter ajuda</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Monitoramento de Background Task */}
        <View style={styles.backgroundTaskSection}>
          <Text style={styles.sectionTitle}>🔄 Background Task</Text>
          
          <View style={styles.backgroundTaskCard}>
            <View style={styles.backgroundTaskStatus}>
              <Text style={styles.backgroundTaskLabel}>Status:</Text>
              <View style={[
                styles.statusIndicator, 
                { backgroundColor: backgroundTaskState.isRunning ? '#4CAF50' : '#F44336' }
              ]}>
                <Text style={styles.statusText}>
                  {backgroundTaskState.isRunning ? 'Ativo' : 'Inativo'}
                </Text>
              </View>
            </View>

            <View style={styles.backgroundTaskInfo}>
              <Text style={styles.backgroundTaskInfoText}>
                📱 Estado do App: {backgroundTaskState.appState}
              </Text>
              <Text style={styles.backgroundTaskInfoText}>
                🔢 Execuções: {backgroundTaskState.executionCount}
              </Text>
              <Text style={styles.backgroundTaskInfoText}>
                ⏰ Última execução: {
                  backgroundTaskState.lastExecution 
                    ? backgroundTaskState.lastExecution.toLocaleTimeString()
                    : 'Nunca'
                }
              </Text>
            </View>

            <View style={styles.backgroundTaskActions}>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  { backgroundColor: backgroundTaskState.isRunning ? '#F44336' : '#4CAF50' }
                ]}
                onPress={handleToggleBackgroundTask}
              >
                <Text style={styles.actionButtonText}>
                  {backgroundTaskState.isRunning ? 'Parar' : 'Iniciar'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: '#2196F3' }]}
                onPress={handleExecuteTaskManually}
              >
                <Text style={styles.actionButtonText}>Executar Agora</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userInfoTitle}>Informações da Conta</Text>
          <View style={styles.userInfoRow}>
            <Text style={styles.userInfoLabel}>ID:</Text>
            <Text style={styles.userInfoValue}>{user?.id}</Text>
          </View>
          <View style={styles.userInfoRow}>
            <Text style={styles.userInfoLabel}>Nome:</Text>
            <Text style={styles.userInfoValue}>{user?.name}</Text>
          </View>
          <View style={styles.userInfoRow}>
            <Text style={styles.userInfoLabel}>Email:</Text>
            <Text style={styles.userInfoValue}>{user?.email}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Sair da Conta"
          onPress={handleLogout}
          variant="secondary"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  emailText: {
    fontSize: 16,
    color: '#e6f3ff',
  },
  content: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  userInfo: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  userInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  userInfoLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  userInfoValue: {
    fontSize: 14,
    color: '#333',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  // Estilos para Background Task
  backgroundTaskSection: {
    marginBottom: 24,
  },
  backgroundTaskCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  backgroundTaskStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backgroundTaskLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  backgroundTaskInfo: {
    marginBottom: 16,
  },
  backgroundTaskInfoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  backgroundTaskActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

