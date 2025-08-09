// Utilitários de otimização de performance para Iron Dawn

// Cache para resultados de cálculos pesados
class GameCache {
  constructor(maxSize = 1000) {
    this.cache = new Map();
    this.maxSize = maxSize;
  }

  get(key) {
    if (this.cache.has(key)) {
      // Move para o final (LRU)
      const value = this.cache.get(key);
      this.cache.delete(key);
      this.cache.set(key, value);
      return value;
    }
    return null;
  }

  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // Remove o mais antigo (LRU)
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }

  clear() {
    this.cache.clear();
  }

  size() {
    return this.cache.size;
  }
}

// Instância global do cache
export const gameCache = new GameCache();

// Debounce para operações frequentes
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle para limitação de taxa
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Memoização para cálculos de distância
const distanceCache = new GameCache(500);

export function calculateDistance(point1, point2) {
  const key = `${point1.x},${point1.y}-${point2.x},${point2.y}`;
  
  let distance = distanceCache.get(key);
  if (distance === null) {
    distance = Math.sqrt(
      Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2)
    );
    distanceCache.set(key, distance);
  }
  
  return distance;
}

// Pool de objetos para reduzir garbage collection
class ObjectPool {
  constructor(createFn, resetFn, initialSize = 10) {
    this.createFn = createFn;
    this.resetFn = resetFn;
    this.pool = [];
    
    // Pré-popular o pool
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(this.createFn());
    }
  }

  acquire() {
    if (this.pool.length > 0) {
      return this.pool.pop();
    }
    return this.createFn();
  }

  release(obj) {
    if (this.resetFn) {
      this.resetFn(obj);
    }
    this.pool.push(obj);
  }

  size() {
    return this.pool.length;
  }
}

// Pool para objetos de posição
export const positionPool = new ObjectPool(
  () => ({ x: 0, y: 0 }),
  (pos) => { pos.x = 0; pos.y = 0; },
  50
);

// Pool para resultados de batalha
export const battleResultPool = new ObjectPool(
  () => ({
    victory: false,
    attackerDamage: 0,
    defenderDamage: 0,
    experienceGained: 0,
    resourcesLooted: {},
    battleId: 0
  }),
  (result) => {
    result.victory = false;
    result.attackerDamage = 0;
    result.defenderDamage = 0;
    result.experienceGained = 0;
    result.resourcesLooted = {};
    result.battleId = 0;
  },
  20
);

// Otimização de renderização - Virtual Scrolling
export class VirtualList {
  constructor(items, itemHeight, containerHeight) {
    this.items = items;
    this.itemHeight = itemHeight;
    this.containerHeight = containerHeight;
    this.scrollTop = 0;
  }

  getVisibleItems() {
    const startIndex = Math.floor(this.scrollTop / this.itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(this.containerHeight / this.itemHeight) + 1,
      this.items.length
    );

    return {
      startIndex,
      endIndex,
      items: this.items.slice(startIndex, endIndex),
      offsetY: startIndex * this.itemHeight
    };
  }

  updateScrollTop(scrollTop) {
    this.scrollTop = scrollTop;
  }
}

// Batch processing para operações em lote
export class BatchProcessor {
  constructor(processFn, batchSize = 10, delay = 16) {
    this.processFn = processFn;
    this.batchSize = batchSize;
    this.delay = delay;
    this.queue = [];
    this.processing = false;
  }

  add(item) {
    this.queue.push(item);
    if (!this.processing) {
      this.process();
    }
  }

  async process() {
    this.processing = true;
    
    while (this.queue.length > 0) {
      const batch = this.queue.splice(0, this.batchSize);
      await this.processFn(batch);
      
      // Yield para não bloquear a UI
      if (this.queue.length > 0) {
        await new Promise(resolve => setTimeout(resolve, this.delay));
      }
    }
    
    this.processing = false;
  }
}

// Monitor de performance
export class PerformanceMonitor {
  constructor() {
    this.metrics = new Map();
    this.enabled = __DEV__ || false; // Apenas em desenvolvimento
  }

  startTimer(name) {
    if (!this.enabled) return;
    
    this.metrics.set(name, {
      startTime: Date.now(),
      endTime: null,
      duration: null
    });
  }

  endTimer(name) {
    if (!this.enabled) return;
    
    const metric = this.metrics.get(name);
    if (metric) {
      metric.endTime = Date.now();
      metric.duration = metric.endTime - metric.startTime;
      
      if (metric.duration > 16) { // Mais de 1 frame (60fps)
        console.warn(`⚠️ Performance: ${name} took ${metric.duration}ms`);
      }
    }
  }

  getMetrics() {
    return Array.from(this.metrics.entries()).map(([name, metric]) => ({
      name,
      duration: metric.duration
    }));
  }

  clear() {
    this.metrics.clear();
  }
}

export const performanceMonitor = new PerformanceMonitor();

// Otimização de imagens
export function optimizeImageUri(uri, width, height, quality = 0.8) {
  // Para React Native, você pode usar bibliotecas como react-native-fast-image
  // ou implementar redimensionamento no servidor
  
  if (!uri) return null;
  
  // Exemplo de URL com parâmetros de otimização
  const params = new URLSearchParams({
    w: width.toString(),
    h: height.toString(),
    q: Math.round(quality * 100).toString(),
    f: 'webp' // Formato otimizado
  });
  
  return `${uri}?${params.toString()}`;
}

// Lazy loading para componentes pesados
export function createLazyComponent(importFn) {
  return React.lazy(() => {
    return new Promise((resolve) => {
      // Adiciona um delay mínimo para evitar flicker
      setTimeout(() => {
        resolve(importFn());
      }, 100);
    });
  });
}

// Otimização de estado - Shallow comparison
export function shallowEqual(obj1, obj2) {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  
  if (keys1.length !== keys2.length) {
    return false;
  }
  
  for (let key of keys1) {
    if (obj1[key] !== obj2[key]) {
      return false;
    }
  }
  
  return true;
}

// Compressão de dados para storage
export function compressGameData(data) {
  try {
    // Remover dados desnecessários
    const compressed = {
      player: {
        id: data.player.id,
        username: data.player.username,
        level: data.player.level,
        experience: data.player.experience
      },
      cortexo: {
        name: data.cortexo.name,
        type: data.cortexo.type,
        level: data.cortexo.level,
        health: data.cortexo.health,
        fuel: data.cortexo.fuel,
        position: data.cortexo.position
      },
      resources: data.resources
    };
    
    return JSON.stringify(compressed);
  } catch (error) {
    console.error('Erro ao comprimir dados:', error);
    return null;
  }
}

export function decompressGameData(compressedData) {
  try {
    return JSON.parse(compressedData);
  } catch (error) {
    console.error('Erro ao descomprimir dados:', error);
    return null;
  }
}

// Cleanup de recursos
export function cleanup() {
  gameCache.clear();
  distanceCache.clear();
  performanceMonitor.clear();
  
  // Limpar pools
  positionPool.pool.length = 0;
  battleResultPool.pool.length = 0;
  
  console.log('🧹 Recursos de performance limpos');
}

// Configurações de performance
export const PERFORMANCE_CONFIG = {
  // Cache
  MAX_CACHE_SIZE: 1000,
  CACHE_TTL: 5 * 60 * 1000, // 5 minutos
  
  // Rendering
  MAX_VISIBLE_ITEMS: 50,
  VIRTUAL_SCROLL_THRESHOLD: 100,
  
  // Network
  REQUEST_TIMEOUT: 10000, // 10 segundos
  MAX_CONCURRENT_REQUESTS: 5,
  
  // Game Logic
  TICK_INTERVAL: 30000, // 30 segundos
  MAX_EVENTS_PER_TICK: 3,
  
  // UI
  DEBOUNCE_DELAY: 300,
  THROTTLE_LIMIT: 100,
  ANIMATION_DURATION: 200
};

