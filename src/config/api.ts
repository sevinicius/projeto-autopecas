// Configurações da API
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

// Configurações gerais da aplicação
export const APP_CONFIG = {
  NAME: 'Vini Autos',
  DESCRIPTION: 'Sistema de Gerenciamento de Autopeças',
  VERSION: '1.0.0',
  ENVIRONMENT: process.env.REACT_APP_ENV || 'development',
};
