# Iron Dawn: Survivor's Legacy

<div align="center">
  <img src="iron-dawn-app/src/assets/icon-cortexo.png" alt="Iron Dawn Logo" width="128" height="128">
  
  **Um jogo de estratégia pós-apocalíptico para dispositivos móveis**
  
  [![React Native](https://img.shields.io/badge/React%20Native-0.76.5-blue.svg)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/Expo-SDK%2053-black.svg)](https://expo.dev/)
  [![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
  [![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey.svg)](https://github.com/yourusername/iron-dawn)
</div>

## 📖 Sobre o Jogo

Iron Dawn: Survivor's Legacy é um jogo de estratégia em tempo real ambientado em um mundo pós-apocalíptico. Os jogadores comandam um **Cortexo** - uma fortaleza móvel blindada - enquanto navegam por um wasteland perigoso, formam alianças com outros sobreviventes e lutam pela supremacia em um mundo devastado pela guerra nuclear.

### 🎮 Características Principais

- **🚛 Cortexo Personalizável**: Customize sua base móvel com módulos de armas, defesa e utilidade
- **🌍 Mundo Persistente**: Explore um mapa dinâmico com territórios para conquistar e recursos para coletar
- **👥 Sistema de Clãs**: Forme alianças estratégicas com outros jogadores
- **⚡ Eventos Dinâmicos**: Enfrente tempestades de radiação, ataques de mutantes e comboios de suprimentos
- **📈 Progressão Profunda**: Evolua seus líderes, tripulação e equipamentos
- **🎁 Recompensas Generosas**: Sistema que recompensa tanto vitórias quanto derrotas

## 🚀 Começando

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI
- Dispositivo móvel ou emulador para testes

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/yourusername/iron-dawn.git
   cd iron-dawn
   ```

2. **Instale as dependências:**
   ```bash
   cd iron-dawn-app
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```

4. **Execute no dispositivo:**
   - **Android**: `npm run android`
   - **iOS**: `npm run ios`
   - **Web**: `npm run web`

### 🧪 Executar Testes

```bash
npm test
```

## 📱 Screenshots

<div align="center">
  <img src="docs/screenshots/login.png" alt="Tela de Login" width="200">
  <img src="docs/screenshots/home.png" alt="Tela Principal" width="200">
  <img src="docs/screenshots/map.png" alt="Mapa do Mundo" width="200">
  <img src="docs/screenshots/cortexo.png" alt="Tela do Cortexo" width="200">
</div>

## 🏗️ Arquitetura

### Stack Tecnológico

- **Frontend**: React Native com Expo
- **Navegação**: React Navigation 6
- **Estado**: Context API + useReducer
- **Build**: EAS Build
- **Deploy**: Expo Application Services

### Estrutura do Projeto

```
iron-dawn-app/
├── src/
│   ├── assets/          # Imagens e recursos visuais
│   ├── components/      # Componentes reutilizáveis
│   ├── config/          # Configurações e constantes
│   ├── contexts/        # Gerenciamento de estado global
│   ├── navigation/      # Configuração de navegação
│   ├── screens/         # Telas do aplicativo
│   ├── services/        # Lógica de negócio e APIs
│   └── utils/           # Utilitários e helpers
├── App.js               # Componente raiz
├── app.json             # Configuração do Expo
└── package.json         # Dependências
```

## 🎯 Funcionalidades

### ✅ Implementado

- [x] Sistema de autenticação
- [x] Navegação entre telas
- [x] Gerenciamento de estado global
- [x] Lógica do Cortexo (movimento, reparos, módulos)
- [x] Sistema de recursos
- [x] Mecânicas de batalha
- [x] Eventos dinâmicos
- [x] Interface de usuário temática
- [x] Sistema de notificações
- [x] Otimizações de performance

### 🚧 Em Desenvolvimento

- [ ] Backend completo
- [ ] Multiplayer em tempo real
- [ ] Sistema de push notifications
- [ ] Integração com redes sociais

### 📋 Roadmap

- [ ] Sistema de guilds avançado
- [ ] Modo PvP competitivo
- [ ] Eventos sazonais
- [ ] Sistema de conquistas
- [ ] Marketplace de itens

## 🎮 Como Jogar

### Primeiros Passos

1. **Crie sua conta** na tela de login
2. **Personalize seu Cortexo** escolhendo nome e tipo
3. **Explore o mapa** para encontrar recursos e territórios
4. **Colete recursos** para manter seu Cortexo funcionando
5. **Junte-se a um clã** para formar alianças

### Mecânicas Principais

#### 🚛 Cortexo
Sua base móvel blindada que serve como casa, arma e meio de transporte:
- **Movimento**: Consome combustível para se mover pelo mapa
- **Saúde**: Pode ser danificado em batalhas e reparado com metal
- **Módulos**: Instale armas, defesas e utilitários
- **Tripulação**: Recrute especialistas para bônus

#### 💎 Recursos
Gerencie cinco tipos de recursos essenciais:
- **Água**: Necessária para sobrevivência da tripulação
- **Comida**: Mantém a moral e eficiência
- **Combustível**: Permite movimento pelo mapa
- **Metal**: Usado para reparos e construções
- **Circuitos**: Necessários para tecnologia avançada

#### ⚔️ Batalhas
Sistema de combate estratégico:
- **Poder de Combate**: Baseado em nível, módulos e tripulação
- **Táticas**: Escolha entre ataque, defesa ou fuga
- **Recompensas**: Ganhe experiência e recursos mesmo em derrotas

## 📚 Documentação

- [📖 Documentação Técnica](TECHNICAL_DOCUMENTATION.md)
- [🚀 Guia de Deploy](DEPLOYMENT_GUIDE.md)
- [🎮 Manual do Jogador](docs/PLAYER_GUIDE.md)
- [🔧 Guia de Desenvolvimento](docs/DEVELOPMENT_GUIDE.md)

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, leia nosso [Guia de Contribuição](CONTRIBUTING.md) antes de submeter pull requests.

### Processo de Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 🐛 Reportar Bugs

Encontrou um bug? Por favor, abra uma [issue](https://github.com/yourusername/iron-dawn/issues) com:

- Descrição detalhada do problema
- Passos para reproduzir
- Screenshots (se aplicável)
- Informações do dispositivo/sistema

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👥 Equipe

- **Desenvolvedor Principal**: [Seu Nome](https://github.com/yourusername)
- **Design**: [Nome do Designer](https://github.com/designer)
- **Game Design**: [Nome do Game Designer](https://github.com/gamedesigner)

## 🙏 Agradecimentos

- Inspirado pelos clássicos jogos pós-apocalípticos
- Assets visuais criados com IA generativa
- Comunidade React Native pelo suporte
- Expo team pelas ferramentas incríveis

## 📞 Contato

- **Email**: contato@irondawn.com
- **Discord**: [Servidor da Comunidade](https://discord.gg/irondawn)
- **Twitter**: [@IronDawnGame](https://twitter.com/irondawngame)
- **Website**: [www.irondawn.com](https://www.irondawn.com)

---

<div align="center">
  <strong>Sobreviva. Adapte-se. Domine.</strong>
  
  Feito com ❤️ para a comunidade de jogos mobile
</div>

