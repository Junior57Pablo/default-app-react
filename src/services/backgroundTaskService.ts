import * as TaskManager from 'expo-task-manager';
import * as BackgroundFetch from 'expo-background-fetch';
import { AppState, AppStateStatus } from 'react-native';

// Nome da tarefa de background
const BACKGROUND_TASK_NAME = 'background-monitor-task';

// Interface para o estado da tarefa
interface BackgroundTaskState {
  isRunning: boolean;
  lastExecution: Date | null;
  executionCount: number;
  appState: AppStateStatus;
}

// Estado global da tarefa
let taskState: BackgroundTaskState = {
    
  isRunning: false,
  lastExecution: null,
  executionCount: 0,
  appState: 'active'
};

// Função que será executada em background
const backgroundTask = async () => {
  try {
    console.log('🔄 Executando tarefa em background...');
    
    // Atualizar estado
    taskState.lastExecution = new Date();
    taskState.executionCount++;
    
    // Simular alguma tarefa útil (ex: sincronização de dados, notificações, etc.)
    await performBackgroundWork();
    
    console.log(`✅ Tarefa executada com sucesso. Execução #${taskState.executionCount}`);
    
    // Retornar sucesso para o sistema
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('❌ Erro na tarefa de background:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
};

// Função que simula trabalho em background
const performBackgroundWork = async (): Promise<void> => {
  // Simular delay de processamento
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Aqui você pode implementar:
  // - Sincronização de dados
  // - Envio de notificações
  // - Verificação de atualizações
  // - Limpeza de cache
  // - etc.
  
  console.log('📊 Trabalho de background concluído');
};

// Registrar a tarefa
TaskManager.defineTask(BACKGROUND_TASK_NAME, () => backgroundTask());

export class BackgroundTaskService {
  private static isInitialized = false;

  // Inicializar o serviço de background
  static async initialize(): Promise<void> {
    if (this.isInitialized) {
      console.log('⚠️ BackgroundTaskService já foi inicializado');
      return;
    }

    try {
      // Verificar se o background fetch está disponível
      const status = await BackgroundFetch.getStatusAsync();
      
      if (status === BackgroundFetch.BackgroundFetchStatus.Denied) {
        console.warn('⚠️ Background fetch foi negado pelo usuário');
        return;
      }

      if (status === BackgroundFetch.BackgroundFetchStatus.Restricted) {
        console.warn('⚠️ Background fetch está restrito no dispositivo');
        return;
      }

      // Registrar a tarefa de background
      await BackgroundFetch.registerTaskAsync(BACKGROUND_TASK_NAME, {
        minimumInterval: 15000, // 15 segundos (mínimo permitido)
        stopOnTerminate: false, // Continuar mesmo se o app for fechado
        startOnBoot: true, // Iniciar quando o dispositivo ligar
      });

      // Configurar listener para mudanças de estado do app
      this.setupAppStateListener();

      this.isInitialized = true;
      taskState.isRunning = true;
      
      console.log('✅ BackgroundTaskService inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar BackgroundTaskService:', error);
    }
  }

  // Configurar listener para mudanças de estado do app
  private static setupAppStateListener(): void {
    AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      const previousAppState = taskState.appState;
      taskState.appState = nextAppState;

      console.log(`📱 Estado do app mudou: ${previousAppState} → ${nextAppState}`);

      if (previousAppState === 'active' && nextAppState === 'background') {
        console.log('📱 App foi para segundo plano - tarefas de background ativadas');
      } else if (previousAppState === 'background' && nextAppState === 'active') {
        console.log('📱 App voltou para primeiro plano - tarefas de background continuam');
      }
    });
  }

  // Parar o serviço de background
  static async stop(): Promise<void> {
    try {
      await BackgroundFetch.unregisterTaskAsync(BACKGROUND_TASK_NAME);
      taskState.isRunning = false;
      console.log('🛑 BackgroundTaskService parado');
    } catch (error) {
      console.error('❌ Erro ao parar BackgroundTaskService:', error);
    }
  }

  // Obter status da tarefa
  static getTaskState(): BackgroundTaskState {
    return { ...taskState };
  }

  // Verificar se a tarefa está rodando
  static isTaskRunning(): boolean {
    return taskState.isRunning;
  }

  // Executar tarefa manualmente (para teste)
  static async executeTaskManually(): Promise<void> {
    console.log('🔧 Executando tarefa manualmente...');
    await backgroundTask();
  }

  // Verificar se o background fetch está disponível
  static async isBackgroundFetchAvailable(): Promise<boolean> {
    try {
      const status = await BackgroundFetch.getStatusAsync();
      return status === BackgroundFetch.BackgroundFetchStatus.Available;
    } catch (error) {
      console.error('❌ Erro ao verificar disponibilidade do background fetch:', error);
      return false;
    }
  }
}

