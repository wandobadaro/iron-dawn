// Contexto do jogo para gerenciamento de estado global

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { gameEngine } from '../services/gameLogic';
import { apiService } from '../services/apiService';

// Estado inicial do jogo
const initialState = {
  // Autenticação
  isAuthenticated: false,
  user: null,
  token: null,

  // Dados do jogador
  player: {
    id: null,
    username: '',
    level: 1,
    experience: 0,
    experienceToNext: 1000,
  },

  // Dados do Cortexo
  cortexo: {
    id: null,
    name: 'Meu Cortexo',
    type: 'blindado',
    level: 1,
    health: 1000,
    maxHealth: 1000,
    fuel: 500,
    maxFuel: 500,
    cargo: 0,
    maxCargo: 200,
    position: { x: 120, y: 120 },
    modules: [],
    crew: [],
  },

  // Recursos
  resources: {
    agua: 100,
    comida: 100,
    combustivel: 100,
    metal: 50,
    circuitos: 25,
  },

  // Clã
  clan: {
    id: null,
    name: '',
    level: 1,
    members: [],
    resources: {},
    territory: null,
  },

  // Mapa
  map: {
    territories: [],
    events: [],
    playerPosition: { x: 120, y: 120 },
  },

  // Estado da UI
  ui: {
    loading: false,
    error: null,
    notifications: [],
    activeScreen: 'login',
  },

  // Eventos ativos
  activeEvents: [],

  // Histórico de batalhas
  battleHistory: [],
};

// Tipos de ações
const ActionTypes = {
  // Autenticação
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',

  // Dados do jogador
  UPDATE_PLAYER: 'UPDATE_PLAYER',
  GAIN_EXPERIENCE: 'GAIN_EXPERIENCE',
  LEVEL_UP: 'LEVEL_UP',

  // Cortexo
  UPDATE_CORTEXO: 'UPDATE_CORTEXO',
  MOVE_CORTEXO: 'MOVE_CORTEXO',
  DAMAGE_CORTEXO: 'DAMAGE_CORTEXO',
  REPAIR_CORTEXO: 'REPAIR_CORTEXO',
  INSTALL_MODULE: 'INSTALL_MODULE',
  UPGRADE_MODULE: 'UPGRADE_MODULE',

  // Recursos
  UPDATE_RESOURCES: 'UPDATE_RESOURCES',
  ADD_RESOURCES: 'ADD_RESOURCES',
  CONSUME_RESOURCES: 'CONSUME_RESOURCES',

  // Clã
  UPDATE_CLAN: 'UPDATE_CLAN',
  JOIN_CLAN: 'JOIN_CLAN',
  LEAVE_CLAN: 'LEAVE_CLAN',

  // Mapa
  UPDATE_MAP: 'UPDATE_MAP',
  UPDATE_TERRITORIES: 'UPDATE_TERRITORIES',

  // UI
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  SET_ACTIVE_SCREEN: 'SET_ACTIVE_SCREEN',

  // Eventos
  UPDATE_EVENTS: 'UPDATE_EVENTS',
  ADD_EVENT: 'ADD_EVENT',
  REMOVE_EVENT: 'REMOVE_EVENT',

  // Batalhas
  ADD_BATTLE: 'ADD_BATTLE',
  UPDATE_BATTLE_HISTORY: 'UPDATE_BATTLE_HISTORY',
};

// Reducer do jogo
function gameReducer(state, action) {
  switch (action.type) {
    case ActionTypes.LOGIN_START:
      return {
        ...state,
        ui: { ...state.ui, loading: true, error: null },
      };

    case ActionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        ui: { ...state.ui, loading: false, activeScreen: 'home' },
      };

    case ActionTypes.LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        ui: { ...state.ui, loading: false, error: action.payload.error },
      };

    case ActionTypes.LOGOUT:
      return {
        ...initialState,
        ui: { ...initialState.ui, activeScreen: 'login' },
      };

    case ActionTypes.UPDATE_PLAYER:
      return {
        ...state,
        player: { ...state.player, ...action.payload },
      };

    case ActionTypes.GAIN_EXPERIENCE:
      const newExp = state.player.experience + action.payload.amount;
      const shouldLevelUp = newExp >= state.player.experienceToNext;
      
      if (shouldLevelUp) {
        const newLevel = state.player.level + 1;
        const remainingExp = newExp - state.player.experienceToNext;
        const nextLevelExp = newLevel * 1000; // Fórmula simples para XP necessário
        
        return {
          ...state,
          player: {
            ...state.player,
            level: newLevel,
            experience: remainingExp,
            experienceToNext: nextLevelExp,
          },
        };
      }
      
      return {
        ...state,
        player: {
          ...state.player,
          experience: newExp,
        },
      };

    case ActionTypes.UPDATE_CORTEXO:
      return {
        ...state,
        cortexo: { ...state.cortexo, ...action.payload },
      };

    case ActionTypes.MOVE_CORTEXO:
      return {
        ...state,
        cortexo: {
          ...state.cortexo,
          position: action.payload.position,
          fuel: action.payload.fuel,
        },
        map: {
          ...state.map,
          playerPosition: action.payload.position,
        },
      };

    case ActionTypes.DAMAGE_CORTEXO:
      return {
        ...state,
        cortexo: {
          ...state.cortexo,
          health: Math.max(0, state.cortexo.health - action.payload.damage),
        },
      };

    case ActionTypes.REPAIR_CORTEXO:
      return {
        ...state,
        cortexo: {
          ...state.cortexo,
          health: Math.min(
            state.cortexo.maxHealth,
            state.cortexo.health + action.payload.amount
          ),
        },
      };

    case ActionTypes.UPDATE_RESOURCES:
      return {
        ...state,
        resources: { ...state.resources, ...action.payload },
      };

    case ActionTypes.ADD_RESOURCES:
      const updatedResources = { ...state.resources };
      Object.entries(action.payload).forEach(([resource, amount]) => {
        updatedResources[resource] = (updatedResources[resource] || 0) + amount;
      });
      return {
        ...state,
        resources: updatedResources,
      };

    case ActionTypes.CONSUME_RESOURCES:
      const consumedResources = { ...state.resources };
      Object.entries(action.payload).forEach(([resource, amount]) => {
        consumedResources[resource] = Math.max(0, consumedResources[resource] - amount);
      });
      return {
        ...state,
        resources: consumedResources,
      };

    case ActionTypes.UPDATE_CLAN:
      return {
        ...state,
        clan: { ...state.clan, ...action.payload },
      };

    case ActionTypes.UPDATE_MAP:
      return {
        ...state,
        map: { ...state.map, ...action.payload },
      };

    case ActionTypes.SET_LOADING:
      return {
        ...state,
        ui: { ...state.ui, loading: action.payload },
      };

    case ActionTypes.SET_ERROR:
      return {
        ...state,
        ui: { ...state.ui, error: action.payload },
      };

    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        ui: { ...state.ui, error: null },
      };

    case ActionTypes.ADD_NOTIFICATION:
      return {
        ...state,
        ui: {
          ...state.ui,
          notifications: [...state.ui.notifications, action.payload],
        },
      };

    case ActionTypes.REMOVE_NOTIFICATION:
      return {
        ...state,
        ui: {
          ...state.ui,
          notifications: state.ui.notifications.filter(
            (notification) => notification.id !== action.payload
          ),
        },
      };

    case ActionTypes.UPDATE_EVENTS:
      return {
        ...state,
        activeEvents: action.payload,
      };

    case ActionTypes.ADD_BATTLE:
      return {
        ...state,
        battleHistory: [action.payload, ...state.battleHistory.slice(0, 19)], // Manter apenas 20 batalhas
      };

    default:
      return state;
  }
}

// Criar contexto
const GameContext = createContext();

// Provider do contexto
export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Ações do jogo
  const actions = {
    // Autenticação
    async login(email, password) {
      dispatch({ type: ActionTypes.LOGIN_START });
      
      try {
        // Simulação de login (substituir pela API real)
        const response = await new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              success: true,
              user: { id: 1, username: 'Comandante', email },
              token: 'fake-jwt-token',
            });
          }, 1000);
        });

        if (response.success) {
          dispatch({
            type: ActionTypes.LOGIN_SUCCESS,
            payload: { user: response.user, token: response.token },
          });
          
          // Inicializar dados do jogo
          await actions.loadGameData();
        }
      } catch (error) {
        dispatch({
          type: ActionTypes.LOGIN_FAILURE,
          payload: { error: error.message },
        });
      }
    },

    logout() {
      dispatch({ type: ActionTypes.LOGOUT });
    },

    // Carregar dados do jogo
    async loadGameData() {
      try {
        // Simular carregamento de dados (substituir pela API real)
        const gameData = {
          player: {
            id: 1,
            username: 'Comandante',
            level: 15,
            experience: 2750,
            experienceToNext: 1250,
          },
          cortexo: {
            id: 1,
            name: 'Cortexo Vingança',
            type: 'blindado',
            level: 8,
            health: 850,
            maxHealth: 1000,
            fuel: 320,
            maxFuel: 500,
            cargo: 150,
            maxCargo: 200,
            position: { x: 120, y: 120 },
          },
          resources: {
            agua: 150,
            comida: 200,
            combustivel: 80,
            metal: 120,
            circuitos: 45,
          },
        };

        dispatch({ type: ActionTypes.UPDATE_PLAYER, payload: gameData.player });
        dispatch({ type: ActionTypes.UPDATE_CORTEXO, payload: gameData.cortexo });
        dispatch({ type: ActionTypes.UPDATE_RESOURCES, payload: gameData.resources });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Mover Cortexo
    async moveCortexo(newPosition) {
      try {
        const result = gameEngine.cortexoManager.moveTo(newPosition);
        
        dispatch({
          type: ActionTypes.MOVE_CORTEXO,
          payload: {
            position: result.newPosition,
            fuel: result.fuelRemaining,
          },
        });

        actions.addNotification({
          type: 'success',
          message: `Cortexo movido! Combustível usado: ${result.fuelUsed}`,
        });
      } catch (error) {
        actions.addNotification({
          type: 'error',
          message: error.message,
        });
      }
    },

    // Adicionar recursos
    addResources(resources) {
      dispatch({ type: ActionTypes.ADD_RESOURCES, payload: resources });
    },

    // Consumir recursos
    consumeResources(resources) {
      dispatch({ type: ActionTypes.CONSUME_RESOURCES, payload: resources });
    },

    // Ganhar experiência
    gainExperience(amount) {
      dispatch({ type: ActionTypes.GAIN_EXPERIENCE, payload: { amount } });
    },

    // Adicionar notificação
    addNotification(notification) {
      const id = Date.now();
      dispatch({
        type: ActionTypes.ADD_NOTIFICATION,
        payload: { ...notification, id },
      });

      // Remover notificação após 5 segundos
      setTimeout(() => {
        dispatch({ type: ActionTypes.REMOVE_NOTIFICATION, payload: id });
      }, 5000);
    },

    // Limpar erro
    clearError() {
      dispatch({ type: ActionTypes.CLEAR_ERROR });
    },

    // Definir carregamento
    setLoading(loading) {
      dispatch({ type: ActionTypes.SET_LOADING, payload: loading });
    },
  };

  // Inicializar motor do jogo
  useEffect(() => {
    if (state.isAuthenticated) {
      gameEngine.initialize({
        cortexo: state.cortexo,
        resources: state.resources,
      });
    }
  }, [state.isAuthenticated]);

  // Processar tick do jogo a cada 30 segundos
  useEffect(() => {
    if (!state.isAuthenticated) return;

    const interval = setInterval(() => {
      const tickResult = gameEngine.gameTick();
      
      // Atualizar recursos se houve mudanças
      if (tickResult.resources) {
        dispatch({ type: ActionTypes.UPDATE_RESOURCES, payload: tickResult.resources });
      }

      // Processar novos eventos
      if (tickResult.events.newEvent) {
        actions.addNotification({
          type: 'info',
          message: `Novo evento: ${tickResult.events.newEvent.title}`,
        });
      }
    }, 30000); // 30 segundos

    return () => clearInterval(interval);
  }, [state.isAuthenticated]);

  return (
    <GameContext.Provider value={{ state, actions }}>
      {children}
    </GameContext.Provider>
  );
}

// Hook para usar o contexto
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
}

export { ActionTypes };

