// Lógica principal do jogo Iron Dawn: Survivor's Legacy

import { GAME_CONFIG } from '../config/constants';

// Classe para gerenciar o Cortexo
export class CortexoManager {
  constructor(cortexoData) {
    this.data = cortexoData;
  }

  // Mover o Cortexo para uma nova posição
  moveTo(newPosition) {
    const fuelCost = this.calculateFuelCost(this.data.position, newPosition);
    
    if (this.data.fuel < fuelCost) {
      throw new Error('Combustível insuficiente para o movimento');
    }

    this.data.fuel -= fuelCost;
    this.data.position = newPosition;
    
    return {
      success: true,
      newPosition,
      fuelRemaining: this.data.fuel,
      fuelUsed: fuelCost
    };
  }

  // Calcular custo de combustível baseado na distância
  calculateFuelCost(from, to) {
    const distance = Math.sqrt(
      Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2)
    );
    return Math.ceil(distance / 10); // 1 combustível por 10 unidades de distância
  }

  // Reparar o Cortexo
  repair(repairAmount, metalCost) {
    if (this.data.resources.metal < metalCost) {
      throw new Error('Metal insuficiente para reparo');
    }

    const actualRepair = Math.min(
      repairAmount, 
      this.data.maxHealth - this.data.health
    );

    this.data.health += actualRepair;
    this.data.resources.metal -= metalCost;

    return {
      success: true,
      healthRestored: actualRepair,
      currentHealth: this.data.health,
      metalUsed: metalCost
    };
  }

  // Abastecer combustível
  refuel(fuelAmount, fuelCost) {
    const actualRefuel = Math.min(
      fuelAmount,
      this.data.maxFuel - this.data.fuel
    );

    this.data.fuel += actualRefuel;

    return {
      success: true,
      fuelAdded: actualRefuel,
      currentFuel: this.data.fuel
    };
  }

  // Verificar se pode instalar um módulo
  canInstallModule(module) {
    const installedModules = this.data.modules.filter(m => m.installed);
    const maxModules = this.getMaxModuleSlots();
    
    return {
      canInstall: installedModules.length < maxModules,
      slotsUsed: installedModules.length,
      maxSlots: maxModules,
      reason: installedModules.length >= maxModules ? 'Slots de módulos esgotados' : null
    };
  }

  // Obter número máximo de slots de módulos baseado no nível
  getMaxModuleSlots() {
    return Math.floor(this.data.level / 2) + 3; // 3 slots base + 1 a cada 2 níveis
  }
}

// Classe para gerenciar recursos
export class ResourceManager {
  constructor(resources) {
    this.resources = resources;
  }

  // Adicionar recursos
  addResources(resourceType, amount) {
    if (!this.resources[resourceType]) {
      this.resources[resourceType] = 0;
    }
    
    this.resources[resourceType] += amount;
    
    return {
      success: true,
      resourceType,
      amountAdded: amount,
      newTotal: this.resources[resourceType]
    };
  }

  // Consumir recursos
  consumeResources(costs) {
    // Verificar se tem recursos suficientes
    for (const [resourceType, amount] of Object.entries(costs)) {
      if (!this.resources[resourceType] || this.resources[resourceType] < amount) {
        return {
          success: false,
          error: `${resourceType} insuficiente`,
          required: amount,
          available: this.resources[resourceType] || 0
        };
      }
    }

    // Consumir recursos
    for (const [resourceType, amount] of Object.entries(costs)) {
      this.resources[resourceType] -= amount;
    }

    return {
      success: true,
      consumed: costs,
      remaining: { ...this.resources }
    };
  }

  // Verificar se tem recursos suficientes
  hasResources(costs) {
    for (const [resourceType, amount] of Object.entries(costs)) {
      if (!this.resources[resourceType] || this.resources[resourceType] < amount) {
        return false;
      }
    }
    return true;
  }
}

// Classe para gerenciar batalhas
export class BattleManager {
  constructor() {
    this.battleHistory = [];
  }

  // Calcular resultado de uma batalha
  calculateBattle(attacker, defender) {
    const attackerPower = this.calculateCombatPower(attacker);
    const defenderPower = this.calculateCombatPower(defender);
    
    // Adicionar elemento de aleatoriedade (±20%)
    const randomFactor = 0.8 + Math.random() * 0.4;
    const finalAttackerPower = attackerPower * randomFactor;
    
    const victory = finalAttackerPower > defenderPower;
    const damageDealt = Math.floor(finalAttackerPower * 0.3);
    const damageReceived = Math.floor(defenderPower * 0.2);

    const result = {
      victory,
      attackerDamage: damageReceived,
      defenderDamage: damageDealt,
      experienceGained: victory ? 100 : 50,
      resourcesLooted: victory ? this.calculateLoot(defender) : {},
      battleId: Date.now()
    };

    this.battleHistory.push(result);
    return result;
  }

  // Calcular poder de combate
  calculateCombatPower(cortexo) {
    let basePower = cortexo.level * 10;
    
    // Adicionar bônus dos módulos
    cortexo.modules.forEach(module => {
      if (module.installed && module.type === 'weapon') {
        basePower += module.damage || 0;
      }
    });

    // Adicionar bônus da tripulação
    cortexo.crew.forEach(member => {
      basePower += member.level * 2;
    });

    // Penalidade por dano
    const healthPercentage = cortexo.health / cortexo.maxHealth;
    basePower *= healthPercentage;

    return Math.floor(basePower);
  }

  // Calcular recursos saqueados
  calculateLoot(defender) {
    const lootPercentage = 0.1 + Math.random() * 0.2; // 10-30% dos recursos
    const loot = {};

    Object.entries(defender.resources).forEach(([resource, amount]) => {
      loot[resource] = Math.floor(amount * lootPercentage);
    });

    return loot;
  }
}

// Classe para gerenciar eventos do jogo
export class EventManager {
  constructor() {
    this.activeEvents = [];
    this.eventHistory = [];
  }

  // Gerar evento aleatório
  generateRandomEvent() {
    const events = [
      {
        type: GAME_CONFIG.EVENTS.TEMPESTADE_RADIACAO,
        title: 'Tempestade de Radiação',
        description: 'Uma tempestade radioativa se aproxima! Mova seu Cortexo para área segura.',
        duration: 3600000, // 1 hora
        effects: {
          movementRequired: true,
          healthDamage: 50
        }
      },
      {
        type: GAME_CONFIG.EVENTS.ATAQUE_MUTANTES,
        title: 'Ataque de Mutantes',
        description: 'Mutantes atacam seu Cortexo! Defenda-se ou fuja.',
        duration: 1800000, // 30 minutos
        effects: {
          combatRequired: true,
          enemyPower: 150
        }
      },
      {
        type: GAME_CONFIG.EVENTS.COMBOIO_SUPRIMENTOS,
        title: 'Comboio de Suprimentos',
        description: 'Um comboio abandonado foi avistado. Chegue primeiro para saquear!',
        duration: 2700000, // 45 minutos
        effects: {
          resourceReward: {
            agua: 100,
            comida: 150,
            combustivel: 75
          }
        }
      }
    ];

    const randomEvent = events[Math.floor(Math.random() * events.length)];
    randomEvent.id = Date.now();
    randomEvent.startTime = Date.now();
    randomEvent.endTime = Date.now() + randomEvent.duration;

    this.activeEvents.push(randomEvent);
    return randomEvent;
  }

  // Processar eventos ativos
  processActiveEvents() {
    const currentTime = Date.now();
    const expiredEvents = [];

    this.activeEvents = this.activeEvents.filter(event => {
      if (currentTime > event.endTime) {
        expiredEvents.push(event);
        this.eventHistory.push(event);
        return false;
      }
      return true;
    });

    return {
      activeEvents: this.activeEvents,
      expiredEvents
    };
  }

  // Participar de um evento
  participateInEvent(eventId, playerAction) {
    const event = this.activeEvents.find(e => e.id === eventId);
    if (!event) {
      throw new Error('Evento não encontrado ou expirado');
    }

    // Processar ação do jogador baseada no tipo de evento
    switch (event.type) {
      case GAME_CONFIG.EVENTS.COMBOIO_SUPRIMENTOS:
        return {
          success: true,
          rewards: event.effects.resourceReward,
          message: 'Você saqueou o comboio com sucesso!'
        };
      
      case GAME_CONFIG.EVENTS.ATAQUE_MUTANTES:
        // Simular combate contra mutantes
        const victory = Math.random() > 0.3; // 70% chance de vitória
        return {
          success: victory,
          rewards: victory ? { metal: 50, circuitos: 20 } : {},
          damage: victory ? 20 : 80,
          message: victory ? 'Você derrotou os mutantes!' : 'Os mutantes causaram danos ao seu Cortexo!'
        };
      
      default:
        return {
          success: true,
          message: 'Evento processado'
        };
    }
  }
}

// Classe principal do jogo
export class GameEngine {
  constructor() {
    this.cortexoManager = null;
    this.resourceManager = null;
    this.battleManager = new BattleManager();
    this.eventManager = new EventManager();
    this.gameTime = Date.now();
  }

  // Inicializar jogo com dados do jogador
  initialize(playerData) {
    this.cortexoManager = new CortexoManager(playerData.cortexo);
    this.resourceManager = new ResourceManager(playerData.resources);
    
    return {
      success: true,
      message: 'Jogo inicializado com sucesso'
    };
  }

  // Processar tick do jogo (chamado periodicamente)
  gameTick() {
    const currentTime = Date.now();
    const deltaTime = currentTime - this.gameTime;
    this.gameTime = currentTime;

    // Processar eventos
    const eventResults = this.eventManager.processActiveEvents();

    // Gerar novos eventos ocasionalmente
    if (Math.random() < 0.1) { // 10% chance por tick
      const newEvent = this.eventManager.generateRandomEvent();
      eventResults.newEvent = newEvent;
    }

    // Regeneração passiva de recursos (exemplo)
    if (deltaTime > 300000) { // A cada 5 minutos
      this.resourceManager.addResources('agua', 5);
      this.resourceManager.addResources('comida', 3);
    }

    return {
      deltaTime,
      events: eventResults,
      resources: this.resourceManager.resources,
      cortexo: this.cortexoManager.data
    };
  }
}

// Exportar instância singleton do motor do jogo
export const gameEngine = new GameEngine();

