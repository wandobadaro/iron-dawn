// Serviço para comunicação com a API do backend

import { API_CONFIG } from '../config/constants';

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.token = null;
  }

  // Configurar token de autenticação
  setAuthToken(token) {
    this.token = token;
  }

  // Fazer requisição HTTP
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Adicionar token de autenticação se disponível
    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erro na requisição');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Métodos de autenticação
  async login(email, password) {
    const response = await this.request(`${API_CONFIG.ENDPOINTS.AUTH}/login`, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.token) {
      this.setAuthToken(response.token);
    }

    return response;
  }

  async register(userData) {
    return await this.request(`${API_CONFIG.ENDPOINTS.AUTH}/register`, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    this.token = null;
    return await this.request(`${API_CONFIG.ENDPOINTS.AUTH}/logout`, {
      method: 'POST',
    });
  }

  // Métodos do jogador
  async getPlayerProfile() {
    return await this.request(`${API_CONFIG.ENDPOINTS.PLAYER}/profile`);
  }

  async updatePlayerProfile(profileData) {
    return await this.request(`${API_CONFIG.ENDPOINTS.PLAYER}/profile`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getPlayerStats() {
    return await this.request(`${API_CONFIG.ENDPOINTS.PLAYER}/stats`);
  }

  // Métodos do Cortexo
  async getCortexoData() {
    return await this.request(`${API_CONFIG.ENDPOINTS.CORTEXO}/data`);
  }

  async updateCortexoPosition(position) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CORTEXO}/position`, {
      method: 'PUT',
      body: JSON.stringify({ position }),
    });
  }

  async upgradeModule(moduleId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CORTEXO}/modules/${moduleId}/upgrade`, {
      method: 'POST',
    });
  }

  async installModule(moduleId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CORTEXO}/modules/${moduleId}/install`, {
      method: 'POST',
    });
  }

  async repairCortexo(repairAmount) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CORTEXO}/repair`, {
      method: 'POST',
      body: JSON.stringify({ repairAmount }),
    });
  }

  // Métodos do clã
  async getClanData() {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/data`);
  }

  async joinClan(clanId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/${clanId}/join`, {
      method: 'POST',
    });
  }

  async leaveClan() {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/leave`, {
      method: 'POST',
    });
  }

  async inviteToClan(username) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/invite`, {
      method: 'POST',
      body: JSON.stringify({ username }),
    });
  }

  async sendClanMessage(message) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/chat`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  }

  async getClanMessages(limit = 50) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/chat?limit=${limit}`);
  }

  async donateToClan(resources) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CLAN}/donate`, {
      method: 'POST',
      body: JSON.stringify({ resources }),
    });
  }

  // Métodos do mapa
  async getMapData() {
    return await this.request(`${API_CONFIG.ENDPOINTS.MAP}/data`);
  }

  async getTerritoryInfo(territoryId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.MAP}/territory/${territoryId}`);
  }

  async attackTerritory(territoryId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.MAP}/territory/${territoryId}/attack`, {
      method: 'POST',
    });
  }

  async collectResources(territoryId) {
    return await this.request(`${API_CONFIG.ENDPOINTS.MAP}/territory/${territoryId}/collect`, {
      method: 'POST',
    });
  }

  // Métodos de eventos
  async getActiveEvents() {
    return await this.request(`${API_CONFIG.ENDPOINTS.EVENTS}/active`);
  }

  async participateInEvent(eventId, action) {
    return await this.request(`${API_CONFIG.ENDPOINTS.EVENTS}/${eventId}/participate`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  }

  // Métodos de batalha
  async initiateBattle(targetId) {
    return await this.request('/battle/initiate', {
      method: 'POST',
      body: JSON.stringify({ targetId }),
    });
  }

  async getBattleHistory(limit = 20) {
    return await this.request(`/battle/history?limit=${limit}`);
  }

  // Métodos de recursos
  async getResourcePrices() {
    return await this.request('/market/prices');
  }

  async tradeResources(offer) {
    return await this.request('/market/trade', {
      method: 'POST',
      body: JSON.stringify(offer),
    });
  }

  // Métodos de ranking
  async getLeaderboard(category = 'level', limit = 100) {
    return await this.request(`/leaderboard?category=${category}&limit=${limit}`);
  }

  // Métodos de missões
  async getDailyMissions() {
    return await this.request('/missions/daily');
  }

  async completeMission(missionId) {
    return await this.request(`/missions/${missionId}/complete`, {
      method: 'POST',
    });
  }

  async claimMissionReward(missionId) {
    return await this.request(`/missions/${missionId}/claim`, {
      method: 'POST',
    });
  }
}

// Exportar instância singleton do serviço de API
export const apiService = new ApiService();

// Exportar também a classe para testes
export default ApiService;

