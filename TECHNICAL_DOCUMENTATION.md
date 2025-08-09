# Documentação Técnica - Iron Dawn: Survivor's Legacy

## Visão Geral

Iron Dawn: Survivor's Legacy é um jogo de estratégia pós-apocalíptico desenvolvido em React Native com Expo. O jogo permite aos jogadores comandar um Cortexo (base móvel blindada) em um mundo devastado, participar de clãs, coletar recursos e participar de eventos dinâmicos.

## Arquitetura do Sistema

### Stack Tecnológico

- **Frontend:** React Native 0.76.5
- **Framework:** Expo SDK 53
- **Navegação:** React Navigation 6
- **Gerenciamento de Estado:** Context API + useReducer
- **Linguagem:** JavaScript (ES6+)
- **Build System:** EAS Build
- **Deployment:** Expo Application Services

### Estrutura de Pastas

```
iron-dawn-app/
├── src/
│   ├── assets/                 # Imagens, ícones e recursos visuais
│   ├── components/             # Componentes reutilizáveis
│   ├── config/                 # Configurações e constantes
│   ├── contexts/               # Contextos React para estado global
│   ├── hooks/                  # Custom hooks
│   ├── navigation/             # Configuração de navegação
│   ├── screens/                # Telas do aplicativo
│   ├── services/               # Lógica de negócio e APIs
│   └── utils/                  # Utilitários e helpers
├── App.js                      # Componente raiz
├── app.json                    # Configuração do Expo
├── eas.json                    # Configuração do EAS Build
└── package.json                # Dependências e scripts
```

## Componentes Principais

### 1. GameContext (`src/contexts/GameContext.js`)

Gerencia o estado global do jogo usando Context API e useReducer.

**Estado Principal:**
- Autenticação do usuário
- Dados do jogador (nível, experiência)
- Dados do Cortexo (saúde, combustível, posição)
- Recursos (água, comida, metal, etc.)
- Informações do clã
- Estado da UI (loading, erros, notificações)

**Ações Disponíveis:**
- `login(email, password)` - Autenticar usuário
- `logout()` - Deslogar usuário
- `moveCortexo(position)` - Mover Cortexo no mapa
- `addResources(resources)` - Adicionar recursos
- `consumeResources(resources)` - Consumir recursos
- `gainExperience(amount)` - Ganhar experiência
- `addNotification(notification)` - Adicionar notificação

### 2. GameEngine (`src/services/gameLogic.js`)

Motor principal do jogo que processa a lógica de negócio.

**Classes Principais:**

#### CortexoManager
Gerencia operações relacionadas ao Cortexo:
- Movimento e cálculo de combustível
- Reparos e manutenção
- Instalação de módulos
- Gerenciamento de tripulação

```javascript
const cortexo = new CortexoManager(cortexoData);
const result = cortexo.moveTo({ x: 100, y: 100 });
```

#### ResourceManager
Gerencia recursos do jogador:
- Adição e consumo de recursos
- Validação de disponibilidade
- Cálculos de custos

```javascript
const resources = new ResourceManager(playerResources);
const canAfford = resources.hasResources({ metal: 50, agua: 20 });
```

#### BattleManager
Processa combates e batalhas:
- Cálculo de poder de combate
- Simulação de batalhas
- Sistema de saque

```javascript
const battle = new BattleManager();
const result = battle.calculateBattle(attacker, defender);
```

#### EventManager
Gerencia eventos dinâmicos do jogo:
- Geração de eventos aleatórios
- Processamento de participação
- Controle de duração

### 3. API Service (`src/services/apiService.js`)

Centraliza comunicação com backend (quando implementado).

**Métodos Principais:**
- Autenticação (login, registro, logout)
- Dados do jogador e Cortexo
- Operações de clã
- Sincronização de dados

## Telas do Aplicativo

### 1. LoginScreen (`src/screens/LoginScreen.js`)
- Interface de autenticação
- Validação de credenciais
- Navegação para registro

### 2. HomeScreen (`src/screens/HomeScreen.js`)
- Dashboard principal
- Resumo de recursos
- Status do Cortexo
- Notificações importantes

### 3. MapScreen (`src/screens/MapScreen.js`)
- Mapa interativo do mundo
- Posição atual do Cortexo
- Territórios e eventos
- Controles de movimento

### 4. CortexoScreen (`src/screens/CortexoScreen.js`)
- Detalhes do Cortexo
- Módulos instalados
- Opções de customização
- Reparos e upgrades

### 5. ClanScreen (`src/screens/ClanScreen.js`)
- Informações do clã
- Chat entre membros
- Doações e contribuições
- Guerras e alianças

### 6. ProfileScreen (`src/screens/ProfileScreen.js`)
- Perfil do jogador
- Estatísticas
- Configurações
- Histórico de batalhas

## Componentes Reutilizáveis

### GameButton (`src/components/GameButton.js`)
Botão customizado com tema pós-apocalíptico:
- Múltiplas variantes (primary, secondary, danger, etc.)
- Diferentes tamanhos
- Suporte a ícones
- Estados de loading e disabled

### ResourceBar (`src/components/ResourceBar.js`)
Barra de progresso para recursos:
- Indicação visual de quantidade
- Cores dinâmicas baseadas em porcentagem
- Suporte a labels e números

### NotificationToast (`src/components/NotificationToast.js`)
Sistema de notificações:
- Diferentes tipos (success, error, warning, info)
- Animações de entrada e saída
- Auto-dismiss configurável

### LoadingSpinner (`src/components/LoadingSpinner.js`)
Indicador de carregamento:
- Animação suave
- Cores customizáveis
- Tamanhos variáveis

## Configurações e Constantes

### GAME_CONFIG (`src/config/constants.js`)
Configurações do jogo:
- Tipos de Cortexo
- Tipos de eventos
- Custos e recompensas
- Limites e restrições

### API_CONFIG
Configurações de API:
- URLs de endpoints
- Timeouts
- Headers padrão

### COLORS
Paleta de cores do tema:
- Cores primárias e secundárias
- Estados (success, error, warning)
- Cores de texto

## Sistema de Performance

### Cache (`src/utils/performance.js`)
- Cache LRU para cálculos pesados
- Memoização de funções custosas
- Pools de objetos para reduzir GC

### Otimizações
- Debounce para operações frequentes
- Throttle para limitação de taxa
- Virtual scrolling para listas grandes
- Batch processing para operações em lote

## Testes

### Test Runner (`src/utils/testRunner.js`)
Sistema de testes automatizados:
- Verificação de estrutura de arquivos
- Validação de assets
- Testes de sintaxe
- Testes de lógica básica

### Test Utils (`src/utils/testUtils.js`)
Utilitários para testes:
- Dados mock para desenvolvimento
- Testes unitários das classes principais
- Benchmarks de performance
- Validação de dados

## Fluxo de Dados

### 1. Inicialização
```
App.js → GameProvider → Carregamento de dados → Tela inicial
```

### 2. Autenticação
```
LoginScreen → GameContext.login() → API → Atualização do estado → HomeScreen
```

### 3. Movimento do Cortexo
```
MapScreen → GameContext.moveCortexo() → CortexoManager.moveTo() → Atualização do estado
```

### 4. Eventos do Jogo
```
GameEngine.gameTick() → EventManager → Novos eventos → Notificações
```

## Configuração de Build

### Desenvolvimento
```bash
npm start          # Inicia o servidor de desenvolvimento
npm run android    # Executa no Android
npm run ios        # Executa no iOS
npm run web        # Executa no navegador
```

### Produção
```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

### Testes
```bash
npm test           # Executa testes automatizados
```

## Dependências Principais

### Runtime
- `react`: 19.0.0
- `react-native`: 0.76.5
- `expo`: ~53.0.0
- `@react-navigation/native`: ^6.1.18
- `@react-navigation/stack`: ^6.4.1
- `@react-navigation/bottom-tabs`: ^6.6.1

### Desenvolvimento
- `@babel/core`: ^7.25.2
- `eas-cli`: Para builds e deploys

## Configurações de Segurança

### Autenticação
- Tokens JWT para sessões
- Validação no frontend e backend
- Logout automático em caso de token expirado

### Dados Sensíveis
- Não armazenamento de senhas no dispositivo
- Criptografia de dados salvos localmente
- Validação de entrada em todos os formulários

## Monitoramento e Analytics

### Métricas Importantes
- Tempo de carregamento das telas
- Taxa de retenção de usuários
- Frequência de crashes
- Uso de recursos do dispositivo

### Logs
- Erros de runtime
- Ações importantes do usuário
- Performance de operações críticas

## Roadmap Técnico

### Versão 1.1
- [ ] Implementação de backend real
- [ ] Sistema de push notifications
- [ ] Cache offline avançado
- [ ] Otimizações de performance

### Versão 1.2
- [ ] Multiplayer em tempo real
- [ ] Sistema de chat avançado
- [ ] Integração com redes sociais
- [ ] Analytics avançados

### Versão 2.0
- [ ] Migração para TypeScript
- [ ] Arquitetura de microserviços
- [ ] Sistema de mods/plugins
- [ ] Realidade aumentada

## Troubleshooting

### Problemas Comuns

1. **App não inicia:**
   - Verificar versão do Node.js
   - Limpar cache: `expo r -c`
   - Reinstalar dependências: `rm -rf node_modules && npm install`

2. **Erro de build:**
   - Verificar configuração do app.json
   - Validar certificados (iOS)
   - Verificar keystore (Android)

3. **Performance ruim:**
   - Ativar modo de desenvolvimento
   - Verificar logs de performance
   - Usar ferramentas de profiling

4. **Problemas de navegação:**
   - Verificar estrutura de navegação
   - Validar parâmetros de tela
   - Checar deep links

### Logs Úteis

```bash
# Logs do Expo
expo logs

# Logs do dispositivo Android
adb logcat

# Logs do dispositivo iOS
xcrun simctl spawn booted log stream
```

## Contribuição

### Padrões de Código
- ESLint para linting
- Prettier para formatação
- Comentários em português
- Nomes de variáveis descritivos

### Git Workflow
- Feature branches para novas funcionalidades
- Pull requests obrigatórios
- Testes automatizados em CI/CD
- Versionamento semântico

### Documentação
- README atualizado
- Comentários em código complexo
- Documentação de APIs
- Guias de setup para novos desenvolvedores

---

Esta documentação deve ser atualizada conforme o projeto evolui. Para dúvidas técnicas específicas, consulte o código-fonte ou entre em contato com a equipe de desenvolvimento.

