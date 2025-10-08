import { User } from '../types/auth';

// Mock de usuários para teste
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@test.com',
    name: 'Administrador'
  },
  {
    id: '2',
    email: 'user@test.com',
    name: 'Usuário Teste'
  }
];

// Mock de senhas (em produção, isso seria feito no backend)
const mockPasswords: { [key: string]: string } = {
  'admin@test.com': '123456',
  'user@test.com': 'password'
};

export class AuthService {
  static async login(email: string, password: string): Promise<User | null> {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    const correctPassword = mockPasswords[email];
    
    if (user && correctPassword === password) {
      return user;
    }
    
    return null;
  }
  
  static async logout(): Promise<void> {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

