# Scripts de Desenvolvimento - Frontend

## Comandos Disponíveis

### Desenvolvimento
```bash
# Instalar dependências
npm install

# Iniciar em modo desenvolvimento
npm start

# Build para produção
npm run build

# Executar testes
npm test

# Ejetar configurações (não recomendado)
npm run eject
```

### Docker
```bash
# Build da imagem
docker build -t vini-autos-frontend .

# Executar container
docker run -p 3000:80 vini-autos-frontend
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto frontend:

```env
REACT_APP_API_URL=http://localhost:8081
REACT_APP_ENV=development
REACT_APP_API_TIMEOUT=10000
```

## Estrutura de Desenvolvimento

### Componentes
- `components/auth/` - Autenticação (Login, Register)
- `components/products/` - Gestão de produtos
- `components/layout/` - Layout e navegação
- `components/ui/` - Componentes reutilizáveis

### Serviços
- `services/api.ts` - Cliente HTTP para API
- `contexts/AuthContext.tsx` - Contexto de autenticação

### Tipos
- `types/index.ts` - Definições TypeScript

## Desenvolvimento Local

1. Instalar dependências: `npm install`
2. Configurar variáveis de ambiente
3. Iniciar backend: `docker-compose up -d postgres backend`
4. Iniciar frontend: `npm start`
5. Acessar: http://localhost:3000
