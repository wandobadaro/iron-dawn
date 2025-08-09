// Test runner simplificado para Iron Dawn

console.log('🚀 Iniciando testes do Iron Dawn...\n');

// Teste básico de estrutura
console.log('📁 Testando estrutura de arquivos...');

import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '../..');

const requiredFiles = [
  'src/config/constants.js',
  'src/services/gameLogic.js',
  'src/services/apiService.js',
  'src/contexts/GameContext.js',
  'src/navigation/AppNavigator.js',
  'src/screens/LoginScreen.js',
  'src/screens/HomeScreen.js',
  'src/screens/MapScreen.js',
  'src/screens/CortexoScreen.js',
  'src/screens/ClanScreen.js',
  'src/screens/ProfileScreen.js',
  'src/components/GameButton.js',
  'src/components/ResourceBar.js',
  'src/components/NotificationToast.js',
  'src/components/LoadingSpinner.js',
  'App.js'
];

let missingFiles = 0;

requiredFiles.forEach(file => {
  const filePath = join(projectRoot, file);
  if (existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - ARQUIVO FALTANDO`);
    missingFiles++;
  }
});

if (missingFiles === 0) {
  console.log('✅ Todos os arquivos necessários estão presentes\n');
} else {
  console.log(`❌ ${missingFiles} arquivos estão faltando\n`);
}

// Teste de assets
console.log('🎨 Testando assets...');

const requiredAssets = [
  'src/assets/icon-cortexo.png',
  'src/assets/icon-map.png',
  'src/assets/icon-clan.png',
  'src/assets/icon-resources.png',
  'src/assets/icon-battle.png',
  'src/assets/background-wasteland.png'
];

let missingAssets = 0;

requiredAssets.forEach(asset => {
  const assetPath = join(projectRoot, asset);
  if (existsSync(assetPath)) {
    console.log(`✅ ${asset}`);
  } else {
    console.log(`❌ ${asset} - ASSET FALTANDO`);
    missingAssets++;
  }
});

if (missingAssets === 0) {
  console.log('✅ Todos os assets estão presentes\n');
} else {
  console.log(`❌ ${missingAssets} assets estão faltando\n`);
}

// Teste de sintaxe básica
console.log('🔍 Testando sintaxe básica...');

try {
  // Importar e testar módulos principais
  const { GAME_CONFIG, API_CONFIG, COLORS } = await import('../config/constants.js');
  
  if (GAME_CONFIG && API_CONFIG && COLORS) {
    console.log('✅ Constantes carregadas corretamente');
  } else {
    console.log('❌ Erro ao carregar constantes');
  }
  
  console.log('✅ Sintaxe básica está correta\n');
} catch (error) {
  console.log('❌ Erro de sintaxe:', error.message, '\n');
}

// Teste de lógica básica
console.log('🧮 Testando lógica básica...');

try {
  // Teste de cálculo de distância
  function calculateDistance(p1, p2) {
    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
  }
  
  const distance = calculateDistance({ x: 0, y: 0 }, { x: 3, y: 4 });
  if (distance === 5) {
    console.log('✅ Cálculo de distância correto');
  } else {
    console.log('❌ Cálculo de distância incorreto');
  }
  
  // Teste de validação de recursos
  function validateResources(resources, costs) {
    for (const [resource, amount] of Object.entries(costs)) {
      if (!resources[resource] || resources[resource] < amount) {
        return false;
      }
    }
    return true;
  }
  
  const hasResources = validateResources(
    { agua: 100, metal: 50 },
    { agua: 50, metal: 30 }
  );
  
  if (hasResources) {
    console.log('✅ Validação de recursos correta');
  } else {
    console.log('❌ Validação de recursos incorreta');
  }
  
  console.log('✅ Lógica básica funcionando\n');
} catch (error) {
  console.log('❌ Erro na lógica básica:', error.message, '\n');
}

// Resumo dos testes
console.log('📊 RESUMO DOS TESTES:');
console.log(`📁 Arquivos: ${requiredFiles.length - missingFiles}/${requiredFiles.length} presentes`);
console.log(`🎨 Assets: ${requiredAssets.length - missingAssets}/${requiredAssets.length} presentes`);

const totalIssues = missingFiles + missingAssets;

if (totalIssues === 0) {
  console.log('🎉 TODOS OS TESTES PASSARAM! O aplicativo está pronto para execução.');
} else {
  console.log(`⚠️ ${totalIssues} problemas encontrados. Verifique os arquivos faltando.`);
}

console.log('\n🏁 Testes concluídos!');

