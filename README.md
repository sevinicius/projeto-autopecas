# Vini Autos Frontend

Interface React para o sistema de gerenciamento de autopeças Vini Autos.

## 🚀 Tecnologias

- **React 18**
- **TypeScript**
- **Material Icons**
- **Axios**
- **React Router**

## 📋 Pré-requisitos

- Node.js 16+ 
- npm ou yarn

## 🔧 Instalação e Execução

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:
```env
REACT_APP_API_URL=http://localhost:8081
```

### 3. Executar em Desenvolvimento
```bash
npm start
```

A aplicação estará disponível em: http://localhost:3000

### 4. Build para Produção
```bash
npm run build
```

## 🐳 Execução com Docker

```bash
# Construir imagem
docker build -t vini-autos-frontend .

# Executar container
docker run -p 3000:80 vini-autos-frontend
```

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes React
│   ├── auth/            # Componentes de autenticação
│   ├── dashboard/       # Componentes do dashboard
│   ├── layout/          # Componentes de layout
│   ├── products/        # Componentes de produtos
│   └── ui/              # Componentes reutilizáveis
├── config/              # Configurações
├── contexts/            # Contextos React
├── services/            # Serviços de API
├── types/               # Definições TypeScript
└── App.tsx              # Componente principal
```

## 🎨 Componentes Principais

### Dashboard
- **DashboardCards**: Cards com estatísticas
- **LowStockProducts**: Lista de produtos com estoque baixo
- **RecentSales**: Módulo de vendas (em desenvolvimento)
- **MainDashboard**: Dashboard principal

### Produtos
- **ProductsPage**: Página de gerenciamento de produtos
- **ProductsTable**: Tabela de produtos
- **ProductForm**: Formulário de produto
- **ProductModal**: Modal para criar/editar produtos

### Autenticação
- **AuthPage**: Página de autenticação
- **LoginForm**: Formulário de login
- **RegisterForm**: Formulário de registro

### Layout
- **Dashboard**: Layout principal
- **Header**: Cabeçalho da aplicação
- **Sidebar**: Barra lateral de navegação
- **ProtectedRoute**: Rota protegida

## 🔧 Configuração da API

### Configuração da URL da API
```typescript
// src/config/api.ts
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8081',
  TIMEOUT: parseInt(process.env.REACT_APP_API_TIMEOUT || '10000'),
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
    },
    PRODUCTS: {
      LIST: '/produto',
      CREATE: '/produto',
      UPDATE: '/produto',
      DELETE: '/produto',
      SEARCH: '/produto/buscar',
    },
  },
};
```

### Serviço de API
```typescript
// src/services/api.ts
class ApiService {
  async getProdutos(): Promise<Produto[]>
  async createProduto(produto: ProdutoCreateRequest): Promise<void>
  async updateProduto(id: number, produto: Partial<Produto>): Promise<void>
  async deleteProduto(nome: string): Promise<void>
  async login(credentials: LoginRequest): Promise<LoginResponse>
  async register(userData: RegisterRequest): Promise<User>
}
```

## 🔐 Autenticação

### Contexto de Autenticação
```typescript
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (credentials: LoginRequest) => Promise<boolean>;
  register: (userData: RegisterRequest) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}
```

### Uso do Contexto
```typescript
const { user, login, logout, isAuthenticated } = useAuth();
```

## 🎯 Funcionalidades

### Dashboard
- ✅ Estatísticas em tempo real
- ✅ Produtos com estoque baixo
- ✅ Criação rápida de produtos
- ✅ Interface responsiva

### Gerenciamento de Produtos
- ✅ Listagem com paginação
- ✅ Criação de produtos
- ✅ Edição de produtos
- ✅ Exclusão de produtos
- ✅ Validação de formulários
- ✅ Estados de loading

### Autenticação
- ✅ Login com JWT
- ✅ Registro de usuários
- ✅ Proteção de rotas
- ✅ Gerenciamento de sessão

## 🎨 Estilização

### Classes CSS Utilizadas
- **Tailwind CSS**: Framework de utilitários CSS
- **Material Icons**: Ícones do Google Material Design
- **Responsive Design**: Layout adaptável

### Temas e Cores
```css
/* Cores principais */
--primary-blue: #3B82F6;
--success-green: #10B981;
--warning-orange: #F59E0B;
--danger-red: #EF4444;
--gray-50: #F9FAFB;
--gray-900: #111827;
```

## 🧪 Testes

```bash
# Executar testes
npm test

# Executar testes com cobertura
npm run test:coverage

# Executar testes em modo watch
npm run test:watch
```

## 📦 Scripts Disponíveis

```bash
npm start          # Iniciar em desenvolvimento
npm run build      # Build para produção
npm test           # Executar testes
npm run eject      # Ejetar configurações (não recomendado)
```

## 🚀 Deploy

### Build de Produção
```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `build/`.

### Deploy com Nginx
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔧 Desenvolvimento

### Adicionar Novo Componente
```typescript
// src/components/meu-componente/MeuComponente.tsx
import React from 'react';

interface MeuComponenteProps {
  title: string;
  onAction?: () => void;
}

const MeuComponente: React.FC<MeuComponenteProps> = ({ title, onAction }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {onAction && (
        <button onClick={onAction} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Ação
        </button>
      )}
    </div>
  );
};

export default MeuComponente;
```

### Adicionar Nova Página
```typescript
// src/components/minha-pagina/MinhaPagina.tsx
import React from 'react';

const MinhaPagina: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Minha Página</h1>
      {/* Conteúdo da página */}
    </div>
  );
};

export default MinhaPagina;
```

### Configurar Rota
```typescript
// src/App.tsx
import MinhaPagina from './components/minha-pagina/MinhaPagina';

// Adicionar rota
<Route path="/minha-pagina" element={<MinhaPagina />} />
```

## 🐛 Debugging

### Ferramentas de Desenvolvimento
- **React Developer Tools**: Extensão do navegador
- **Redux DevTools**: Para gerenciamento de estado
- **Network Tab**: Para debug de requisições

### Logs de Debug
```typescript
console.log('Debug info:', data);
console.error('Error:', error);
```

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Classes Responsivas
```css
/* Mobile first */
.container {
  @apply w-full px-4;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    @apply px-6;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    @apply px-8;
  }
}
```

## 🔄 Estado da Aplicação

### Contextos Utilizados
- **AuthContext**: Gerenciamento de autenticação
- **NavigationContext**: Estado de navegação

### Gerenciamento de Estado Local
```typescript
const [products, setProducts] = useState<Produto[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
```

## 📚 Recursos Adicionais

### Documentação
- [React](https://reactjs.org/docs)
- [TypeScript](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Boas Práticas
- Use TypeScript para type safety
- Componentes funcionais com hooks
- Props tipadas com interfaces
- Tratamento de erros adequado
- Loading states para UX

---

Para mais informações, consulte o README.md principal do projeto.