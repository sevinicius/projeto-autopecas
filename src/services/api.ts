import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { LoginRequest, LoginResponse, RegisterRequest, User, Produto, ProdutoCreateRequest } from '../types';
import { API_CONFIG } from '../config/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token nas requisições
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para tratar respostas
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Métodos de autenticação
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await this.api.post<LoginResponse>(API_CONFIG.ENDPOINTS.AUTH.LOGIN, credentials);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer login');
    }
  }

  async register(userData: RegisterRequest): Promise<User> {
    try {
      const response = await this.api.post<User>(API_CONFIG.ENDPOINTS.AUTH.REGISTER, userData);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao registrar usuário');
    }
  }

  // Métodos de produtos
  async getProdutos(): Promise<Produto[]> {
    try {
      const response = await this.api.get<Produto[]>(API_CONFIG.ENDPOINTS.PRODUCTS.LIST);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao buscar produtos');
    }
  }

  async createProduto(produto: ProdutoCreateRequest): Promise<void> {
    try {
      await this.api.post(API_CONFIG.ENDPOINTS.PRODUCTS.CREATE, produto);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao criar produto');
    }
  }

  async updateProduto(id: number, produto: Partial<Produto>): Promise<void> {
    try {
      await this.api.put(`${API_CONFIG.ENDPOINTS.PRODUCTS.UPDATE}?id=${id}`, produto);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao atualizar produto');
    }
  }

  async deleteProduto(nome: string): Promise<void> {
    try {
      await this.api.delete(`${API_CONFIG.ENDPOINTS.PRODUCTS.DELETE}?nome=${encodeURIComponent(nome)}`);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao deletar produto');
    }
  }

  async getProdutoByNome(nome: string): Promise<Produto> {
    try {
      const response = await this.api.get<Produto>(`${API_CONFIG.ENDPOINTS.PRODUCTS.SEARCH}?nome=${encodeURIComponent(nome)}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Produto não encontrado');
    }
  }
}

const apiService = new ApiService();
export default apiService;
