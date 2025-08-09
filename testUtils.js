// Utilitários para testes do jogo Iron Dawn

import { gameEngine, CortexoManager, ResourceManager, BattleManager } from '../services/gameLogic';

// Dados de teste simulados
export const mockPlayerData = {
  id: 1,
  username: 'TestPlayer',
  level: 10,
  experience: 5000,
  cortexo: {
    id: 1,
    name: 'Test Cortexo',
    type: 'blindado',
    level: 5,
    health: 800,
    maxHealth: 1000,
    fuel: 300,
    maxFuel: 500,
    cargo: 100,
    maxCargo: 200,
    position: { x: 100, y: 100 },
    modules: [
      { id: 1, name: 'Test Weapon', type: 'weapon', level: 2, damage: 100, installed: true },
      { id: 2, name: 'Test Armor', type: 'defense', level: 1, defense: 50, installed: true },
    ],
    crew: [
      { id: 1, name: 'Test Pilot', role: 'Piloto', level: 8, skill: 'Test Skill' },
    ]
  },
  resources: {
    agua: 200,
    comida: 150,
    combustivel: 100,
    metal: 80,
    circuitos: 30,
  }
};

// Testes para CortexoManager
export function testCortexoManager() {
  console.log('🧪 Testando CortexoManager...');
  
  const cortexo = new CortexoManager(mockPlayerData.cortexo);
  
  // Teste 1: Movimento válido
  try {
    const result = cortexo.moveTo({ x: 120, y: 120 });
    console.log('✅ Movimento válido:', result);
  } catch (error) {
    console.log('❌ Erro no movimento:', error.message);
  }
  
  // Teste 2: Movimento sem combustível suficiente
  try {
    cortexo.data.fuel = 5; // Combustível baixo
    const result = cortexo.moveTo({ x: 500, y: 500 }); // Movimento longo
    console.log('❌ Deveria ter falhado por falta de combustível');
  } catch (error) {
    console.log('✅ Movimento bloqueado corretamente:', error.message);
  }
  
  // Teste 3: Reparo
  try {
    cortexo.data.resources = { metal: 100 };
    cortexo.data.health = 500;
    const result = cortexo.repair(200, 50);
    console.log('✅ Reparo realizado:', result);
  } catch (error) {
    console.log('❌ Erro no reparo:', error.message);
  }
  
  // Teste 4: Verificação de slots de módulos
  const moduleCheck = cortexo.canInstallModule({ id: 3, name: 'New Module' });
  console.log('✅ Verificação de módulos:', moduleCheck);
  
  console.log('🏁 Testes do CortexoManager concluídos\n');
}

// Testes para ResourceManager
export function testResourceManager() {
  console.log('🧪 Testando ResourceManager...');
  
  const resources = new ResourceManager({ ...mockPlayerData.resources });
  
  // Teste 1: Adicionar recursos
  const addResult = resources.addResources('metal', 50);
  console.log('✅ Recursos adicionados:', addResult);
  
  // Teste 2: Consumir recursos válidos
  const consumeResult = resources.consumeResources({ metal: 30, agua: 20 });
  console.log('✅ Recursos consumidos:', consumeResult);
  
  // Teste 3: Tentar consumir recursos insuficientes
  const failedConsume = resources.consumeResources({ metal: 1000 });
  console.log('✅ Consumo bloqueado:', failedConsume);
  
  // Teste 4: Verificar recursos disponíveis
  const hasResources = resources.hasResources({ agua: 50, metal: 20 });
  console.log('✅ Verificação de recursos:', hasResources);
  
  console.log('🏁 Testes do ResourceManager concluídos\n');
}

// Testes para BattleManager
export function testBattleManager() {
  console.log('🧪 Testando BattleManager...');
  
  const battle = new BattleManager();
  
  const attacker = {
    level: 10,
    health: 800,
    maxHealth: 1000,
    modules: [
      { installed: true, type: 'weapon', damage: 100 }
    ],
    crew: [
      { level: 8 }
    ]
  };
  
  const defender = {
    level: 8,
    health: 600,
    maxHealth: 800,
    modules: [
      { installed: true, type: 'defense', defense: 50 }
    ],
    crew: [
      { level: 6 }
    ],
    resources: {
      agua: 100,
      metal: 50,
      combustivel: 30
    }
  };
  
  // Teste 1: Calcular poder de combate
  const attackerPower = battle.calculateCombatPower(attacker);
  const defenderPower = battle.calculateCombatPower(defender);
  console.log('✅ Poder de combate - Atacante:', attackerPower, 'Defensor:', defenderPower);
  
  // Teste 2: Simular batalha
  const battleResult = battle.calculateBattle(attacker, defender);
  console.log('✅ Resultado da batalha:', battleResult);
  
  // Teste 3: Calcular saque
  const loot = battle.calculateLoot(defender);
  console.log('✅ Recursos saqueados:', loot);
  
  console.log('🏁 Testes do BattleManager concluídos\n');
}

// Teste de performance
export function testPerformance() {
  console.log('🧪 Testando Performance...');
  
  const startTime = Date.now();
  
  // Simular múltiplas operações
  for (let i = 0; i < 1000; i++) {
    const cortexo = new CortexoManager(mockPlayerData.cortexo);
    cortexo.calculateFuelCost({ x: 0, y: 0 }, { x: 100, y: 100 });
  }
  
  const endTime = Date.now();
  const duration = endTime - startTime;
  
  console.log(`✅ 1000 cálculos de combustível executados em ${duration}ms`);
  
  if (duration < 100) {
    console.log('✅ Performance excelente!');
  } else if (duration < 500) {
    console.log('⚠️ Performance aceitável');
  } else {
    console.log('❌ Performance ruim - otimização necessária');
  }
  
  console.log('🏁 Testes de performance concluídos\n');
}

// Teste de integração
export function testIntegration() {
  console.log('🧪 Testando Integração...');
  
  try {
    // Inicializar motor do jogo
    gameEngine.initialize(mockPlayerData);
    console.log('✅ Motor do jogo inicializado');
    
    // Simular tick do jogo
    const tickResult = gameEngine.gameTick();
    console.log('✅ Tick do jogo executado:', tickResult);
    
    // Testar geração de eventos
    const event = gameEngine.eventManager.generateRandomEvent();
    console.log('✅ Evento gerado:', event.title);
    
    // Testar participação em evento
    const participation = gameEngine.eventManager.participateInEvent(event.id, 'test_action');
    console.log('✅ Participação em evento:', participation);
    
    console.log('✅ Todos os testes de integração passaram!');
  } catch (error) {
    console.log('❌ Erro na integração:', error.message);
  }
  
  console.log('🏁 Testes de integração concluídos\n');
}

// Executar todos os testes
export function runAllTests() {
  console.log('🚀 Iniciando bateria de testes do Iron Dawn\n');
  
  testCortexoManager();
  testResourceManager();
  testBattleManager();
  testPerformance();
  testIntegration();
  
  console.log('🎉 Todos os testes concluídos!');
}

// Validar dados do jogo
export function validateGameData(data) {
  const errors = [];
  
  // Validar estrutura do jogador
  if (!data.player || !data.player.username) {
    errors.push('Dados do jogador inválidos');
  }
  
  // Validar estrutura do cortexo
  if (!data.cortexo || !data.cortexo.name) {
    errors.push('Dados do cortexo inválidos');
  }
  
  // Validar recursos
  if (!data.resources || typeof data.resources !== 'object') {
    errors.push('Dados de recursos inválidos');
  }
  
  // Validar valores numéricos
  if (data.cortexo) {
    if (data.cortexo.health < 0 || data.cortexo.health > data.cortexo.maxHealth) {
      errors.push('Vida do cortexo inválida');
    }
    
    if (data.cortexo.fuel < 0 || data.cortexo.fuel > data.cortexo.maxFuel) {
      errors.push('Combustível do cortexo inválido');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Benchmark de operações críticas
export function benchmarkCriticalOperations() {
  console.log('📊 Executando benchmark de operações críticas...');
  
  const operations = [
    {
      name: 'Cálculo de movimento',
      operation: () => {
        const cortexo = new CortexoManager(mockPlayerData.cortexo);
        cortexo.calculateFuelCost({ x: 0, y: 0 }, { x: 100, y: 100 });
      }
    },
    {
      name: 'Simulação de batalha',
      operation: () => {
        const battle = new BattleManager();
        battle.calculateBattle(
          { level: 10, health: 800, maxHealth: 1000, modules: [], crew: [] },
          { level: 8, health: 600, maxHealth: 800, modules: [], crew: [], resources: {} }
        );
      }
    },
    {
      name: 'Processamento de recursos',
      operation: () => {
        const resources = new ResourceManager(mockPlayerData.resources);
        resources.addResources('metal', 10);
        resources.consumeResources({ metal: 5 });
      }
    }
  ];
  
  operations.forEach(({ name, operation }) => {
    const iterations = 10000;
    const startTime = Date.now();
    
    for (let i = 0; i < iterations; i++) {
      operation();
    }
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    const opsPerSecond = Math.round((iterations / duration) * 1000);
    
    console.log(`📈 ${name}: ${opsPerSecond} ops/sec (${duration}ms para ${iterations} operações)`);
  });
  
  console.log('📊 Benchmark concluído\n');
}

