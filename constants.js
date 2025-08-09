// Constantes do jogo Iron Dawn: Survivor's Legacy

export const GAME_CONFIG = {
  // Configurações básicas
  MAX_CORTEXO_HEALTH: 1000,
  MAX_CORTEXO_FUEL: 500,
  MAX_CORTEXO_CARGO: 200,
  
  // Tipos de Cortexo
  CORTEXO_TYPES: {
    BLINDADO: 'blindado',
    SAQUEADOR: 'saqueador',
    TECNO: 'tecno'
  },
  
  // Classes de Líderes
  LEADER_CLASSES: {
    COMANDANTE: 'comandante',
    SAQUEADOR: 'saqueador',
    TECNOLOGO: 'tecnologo',
    DIPLOMATA: 'diplomata'
  },
  
  // Recursos do jogo
  RESOURCES: {
    AGUA: 'agua',
    COMIDA: 'comida',
    COMBUSTIVEL: 'combustivel',
    METAL: 'metal',
    CIRCUITOS: 'circuitos'
  },
  
  // Eventos do jogo
  EVENTS: {
    TEMPESTADE_RADIACAO: 'tempestade_radiacao',
    ATAQUE_MUTANTES: 'ataque_mutantes',
    COMBOIO_SUPRIMENTOS: 'comboio_suprimentos'
  }
};

export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api',
  ENDPOINTS: {
    AUTH: '/auth',
    PLAYER: '/player',
    CORTEXO: '/cortexo',
    CLAN: '/clan',
    MAP: '/map',
    EVENTS: '/events'
  }
};

export const COLORS = {
  PRIMARY: '#8B4513',      // Marrom ferrugem
  SECONDARY: '#FF6B35',    // Laranja queimado
  ACCENT: '#F7931E',       // Amarelo dourado
  BACKGROUND: '#2C1810',   // Marrom escuro
  TEXT_PRIMARY: '#F5F5DC', // Bege claro
  TEXT_SECONDARY: '#D2B48C', // Tan
  DANGER: '#DC143C',       // Vermelho
  SUCCESS: '#228B22',      // Verde
  WARNING: '#FFD700'       // Dourado
};

