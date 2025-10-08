# Sistema de Autenticação

Este projeto implementa um sistema completo de autenticação com login para React Native usando Expo.

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Button.tsx      # Botão customizado
│   ├── Input.tsx       # Input customizado
│   └── LoadingScreen.tsx # Tela de carregamento
├── contexts/           # Contextos React
│   └── AuthContext.tsx # Contexto de autenticação
├── navigation/         # Navegação
│   └── AppNavigator.tsx # Navegador principal
├── screens/           # Telas da aplicação
│   ├── LoginScreen.tsx # Tela de login
│   └── DashboardScreen.tsx # Tela principal
├── services/          # Serviços
│   └── authService.ts # Serviço de autenticação mock
└── types/            # Tipos TypeScript
    └── auth.ts       # Tipos de autenticação
```

## Funcionalidades

### 🔐 Autenticação
- Login com email e senha
- Validação de formulário
- Autenticação mock para testes
- Gerenciamento de estado com React Context
- Logout seguro

### 📱 Interface
- Design moderno e responsivo
- Componentes reutilizáveis
- Validação em tempo real
- Feedback visual para o usuário
- Tela de carregamento

### 🧪 Dados de Teste
O sistema inclui usuários mock para teste:

**Administrador:**
- Email: `admin@test.com`
- Senha: `123456`

**Usuário:**
- Email: `user@test.com`
- Senha: `password`

## Como Usar

1. **Iniciar o projeto:**
   ```bash
   npm start
   # ou
   expo start
   ```

2. **Fazer login:**
   - Use uma das credenciais de teste acima
   - O sistema validará o email e senha
   - Após o login, você será redirecionado para o dashboard

3. **Navegar:**
   - Dashboard: Visualizar informações do usuário e funcionalidades
   - Logout: Botão para sair da conta

## Componentes Principais

### AuthContext
Gerencia o estado global de autenticação:
- `user`: Usuário logado
- `isLoading`: Estado de carregamento
- `login()`: Função de login
- `logout()`: Função de logout

### AuthService
Serviço mock que simula autenticação:
- Validação de credenciais
- Simulação de delay de rede
- Dados de usuários mock

### Telas
- **LoginScreen**: Formulário de login com validação
- **DashboardScreen**: Tela principal após login
- **LoadingScreen**: Tela de carregamento

## Próximos Passos

Para integrar com um backend real:

1. Substitua o `AuthService` mock por chamadas HTTP reais
2. Implemente armazenamento seguro de tokens (AsyncStorage)
3. Adicione refresh token para sessões longas
4. Implemente recuperação de senha
5. Adicione registro de novos usuários

## Tecnologias Utilizadas

- React Native
- Expo
- TypeScript
- React Context API
- StyleSheet para estilização

