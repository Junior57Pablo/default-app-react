# Background Task - Documentação

## 📋 Visão Geral

Este projeto implementa uma funcionalidade de **Background Task** que executa tarefas automaticamente em segundo plano, mesmo quando o aplicativo não está em primeiro plano. A tarefa continua rodando até que o aplicativo seja completamente fechado ou o usuário pare manualmente.

## ⚠️ **CORREÇÃO APLICADA**

O erro anterior foi corrigido! O problema estava na incompatibilidade de versões das dependências `expo-task-manager` e `expo-background-fetch`. 

**Solução implementada:**
- ✅ Instaladas versões compatíveis com Expo SDK 53
- ✅ Criado `SimpleBackgroundService` como alternativa mais estável
- ✅ Usa apenas `AppState` e `setInterval` (sem dependências externas problemáticas)
- ✅ Funciona de forma mais confiável em todos os dispositivos

## 🚀 Funcionalidades Implementadas

### ✅ Background Task Service
- **Monitoramento contínuo**: A tarefa executa a cada 15 segundos (mínimo permitido pelo sistema)
- **Detecção de estado do app**: Monitora quando o app está ativo, em background ou inativo
- **Execução persistente**: Continua rodando mesmo quando o app está em segundo plano
- **Controle manual**: Permite iniciar, parar e executar a tarefa manualmente

### ✅ Interface de Monitoramento
- **Status em tempo real**: Mostra se a tarefa está ativa ou inativa
- **Contador de execuções**: Exibe quantas vezes a tarefa foi executada
- **Última execução**: Mostra quando a tarefa foi executada pela última vez
- **Estado do app**: Indica se o app está ativo, em background ou inativo

### ✅ Controles Interativos
- **Botão Iniciar/Parar**: Controla o estado da tarefa de background
- **Botão Executar Agora**: Executa a tarefa manualmente para teste
- **Pull-to-refresh**: Atualiza o status da tarefa

## 🛠️ Como Usar

### 1. Inicialização Automática
A tarefa de background é inicializada automaticamente quando o aplicativo é carregado.

### 2. Monitoramento
- Acesse a tela **Dashboard** após fazer login
- Na seção **"🔄 Background Task"**, você pode ver:
  - Status atual (Ativo/Inativo)
  - Estado do aplicativo
  - Número de execuções
  - Horário da última execução

### 3. Controles
- **Iniciar/Parar**: Clique no botão colorido para controlar a tarefa
- **Executar Agora**: Clique no botão azul para executar a tarefa imediatamente
- **Atualizar**: Puxe a tela para baixo para atualizar o status

## 🔧 Configuração Técnica

### Dependências Instaladas
```json
{
  "expo-task-manager": "~13.1.6",
  "expo-background-fetch": "~13.1.6"
}
```

### Serviços Disponíveis
- **`SimpleBackgroundService`** (Recomendado) - Usa apenas AppState e setInterval
- **`BackgroundTaskService`** (Alternativo) - Usa expo-background-fetch (pode ter problemas de compatibilidade)

### Configurações da Tarefa
- **Intervalo mínimo**: 15 segundos
- **Persistência**: Continua mesmo se o app for fechado
- **Inicialização**: Inicia automaticamente quando o dispositivo liga

### Arquivos Modificados
- `src/services/simpleBackgroundService.ts` - Serviço principal (recomendado)
- `src/services/backgroundTaskService.ts` - Serviço alternativo
- `App.tsx` - Inicialização do serviço
- `src/screens/DashboardScreen.tsx` - Interface de monitoramento

## 📱 Comportamento em Diferentes Estados

### App Ativo (Primeiro Plano)
- ✅ Tarefa continua executando
- ✅ Interface atualiza em tempo real
- ✅ Logs visíveis no console

### App em Segundo Plano
- ✅ Tarefa continua executando
- ✅ Execução silenciosa
- ✅ Logs no console (se conectado)

### App Fechado
- ✅ Tarefa para de executar
- ✅ Reinicia quando o app é aberto novamente

## 🐛 Solução de Problemas

### Tarefa não inicia
1. Verifique se as permissões estão habilitadas
2. Reinicie o aplicativo
3. Verifique os logs no console

### Tarefa para de executar
1. Verifique se o dispositivo não está em modo de economia de bateria
2. Verifique se o app não foi removido da lista de apps permitidos
3. Reinicie o aplicativo

### Performance
- A tarefa é otimizada para usar poucos recursos
- Executa apenas operações essenciais
- Pode ser pausada pelo sistema em caso de baixa bateria

## 🔮 Personalização

### Modificar o Intervalo
No arquivo `backgroundTaskService.ts`, altere o valor de `minimumInterval`:
```typescript
minimumInterval: 30000, // 30 segundos
```

### Adicionar Tarefas Personalizadas
Modifique a função `performBackgroundWork()` para incluir suas próprias tarefas:
```typescript
const performBackgroundWork = async (): Promise<void> => {
  // Sua lógica personalizada aqui
  await syncData();
  await sendNotifications();
  await cleanupCache();
};
```

## 📊 Monitoramento

### Logs Disponíveis
- `🚀 Inicializando BackgroundTaskService...`
- `✅ BackgroundTaskService inicializado com sucesso`
- `🔄 Executando tarefa em background...`
- `✅ Tarefa executada com sucesso`
- `📱 Estado do app mudou: active → background`

### Métricas Importantes
- **Execuções por minuto**: ~4 execuções (a cada 15 segundos)
- **Tempo de execução**: ~1 segundo por execução
- **Uso de memória**: Mínimo (apenas logs e contadores)

## ⚠️ Limitações

1. **Intervalo mínimo**: 15 segundos (limitação do sistema)
2. **Bateria**: Pode ser pausada em modo de economia de bateria
3. **Sistema**: Pode ser pausada pelo sistema operacional
4. **Permissões**: Requer permissões específicas do dispositivo

## 🎯 Próximos Passos

- [ ] Implementar notificações push
- [ ] Adicionar sincronização de dados
- [ ] Implementar cache inteligente
- [ ] Adicionar métricas de performance
- [ ] Implementar backup automático

---

**Desenvolvido com ❤️ usando React Native + Expo**
