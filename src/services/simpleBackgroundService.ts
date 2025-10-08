import { AppState, AppStateStatus } from 'react-native';

// Interface para o estado da tarefa
interface BackgroundTaskState {
  isRunning: boolean;
  lastExecution: Date | null;
  executionCount: number;
  appState: AppStateStatus;
  intervalId: NodeJS.Timeout | null;
}

// Estado global da tarefa
let taskState: BackgroundTaskState = {
  isRunning: false,
  lastExecution: null,
  executionCount: 0,
  appState: 'active',
  intervalId: null
};

// Função que será executada periodicamente
const executeBackgroundWork = async (): Promise<void> => {
  try {
    
    console.log('🔄 Executando tarefa em background...');
    
    // Atualizar estado
    taskState.lastExecution = new Date();
    taskState.executionCount++;
    
    // Simular alguma tarefa útil (ex: sincronização de dados, notificações, etc.)
    await performBackgroundWork();
    
    console.log(`✅ Tarefa executada com sucesso. Execução #${taskState.executionCount}`);
  } catch (error) {
    console.error('❌ Erro na tarefa de background:', error);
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

export class SimpleBackgroundService {
  private static isInitialized = false;

  // Inicializar o serviço de background
  static async initialize(): Promise<void> {
    if (this.isInitialized) {
      console.log('⚠️ SimpleBackgroundService já foi inicializado');
      return;
    }

    try {
      // Configurar listener para mudanças de estado do app
      this.setupAppStateListener();

      // Iniciar a tarefa periódica
      this.startPeriodicTask();

      this.isInitialized = true;
      taskState.isRunning = true;
      
      console.log('✅ SimpleBackgroundService inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar SimpleBackgroundService:', error);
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
        // A tarefa continua rodando mesmo em background
      } else if (previousAppState === 'background' && nextAppState === 'active') {
        console.log('📱 App voltou para primeiro plano - tarefas de background continuam');
      } else if (nextAppState === 'inactive') {
        console.log('📱 App ficou inativo - tarefas de background continuam');
      }
    });
  }

  // Iniciar tarefa periódica
  private static startPeriodicTask(): void {
    if (taskState.intervalId) {
      clearInterval(taskState.intervalId);
    }

    // Executar a cada 15 segundos
    taskState.intervalId = setInterval(() => {
      executeBackgroundWork();
    }, 15000);

    // Executar imediatamente uma vez
    executeBackgroundWork();
  }

  // Parar o serviço de background
  static async stop(): Promise<void> {
    try {
      if (taskState.intervalId) {
        clearInterval(taskState.intervalId);
        taskState.intervalId = null;
      }
      taskState.isRunning = false;
      console.log('🛑 SimpleBackgroundService parado');
    } catch (error) {
      console.error('❌ Erro ao parar SimpleBackgroundService:', error);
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
    await executeBackgroundWork();
  }

  // Reiniciar a tarefa
  static restart(): void {
    if (taskState.isRunning) {
      this.startPeriodicTask();
      console.log('🔄 SimpleBackgroundService reiniciado');
    }
  }
}
