# Guia de Deploy - Iron Dawn: Survivor's Legacy

Este documento fornece instruções detalhadas para fazer o deploy do aplicativo Iron Dawn: Survivor's Legacy nas lojas de aplicativos iOS e Android.

## Pré-requisitos

### Ferramentas Necessárias
- Node.js (versão 18 ou superior)
- Expo CLI (`npm install -g @expo/cli`)
- EAS CLI (`npm install -g eas-cli`)
- Conta de desenvolvedor Apple (para iOS)
- Conta de desenvolvedor Google Play (para Android)

### Configuração Inicial
1. **Instalar dependências:**
   ```bash
   cd iron-dawn-app
   npm install
   ```

2. **Configurar EAS:**
   ```bash
   eas login
   eas build:configure
   ```

## Deploy para Android (Google Play Store)

### 1. Preparação do Build

1. **Gerar keystore para assinatura:**
   ```bash
   eas credentials
   ```
   - Selecione "Android"
   - Escolha "Build credentials"
   - Gere uma nova keystore

2. **Configurar app.json:**
   - Verifique se o `package` está único
   - Incremente o `versionCode` para atualizações
   - Configure ícones e splash screen

### 2. Build de Produção

```bash
# Build AAB para Google Play Store
eas build --platform android --profile production

# Build APK para testes
eas build --platform android --profile preview
```

### 3. Upload para Google Play Console

1. **Acesse o Google Play Console:**
   - https://play.google.com/console

2. **Criar novo aplicativo:**
   - Nome: "Iron Dawn: Survivor's Legacy"
   - Idioma padrão: Português (Brasil)
   - Tipo: Aplicativo

3. **Upload do AAB:**
   - Vá para "Versões do app" > "Produção"
   - Faça upload do arquivo .aab gerado
   - Preencha as notas da versão

4. **Configurar listagem da loja:**
   - Título: "Iron Dawn: Survivor's Legacy"
   - Descrição curta: "Sobreviva no wasteland pós-apocalíptico com seu Cortexo blindado"
   - Descrição completa: [Ver seção de descrições abaixo]
   - Screenshots: Capture telas do jogo em diferentes dispositivos
   - Ícone: Use o ícone do Cortexo gerado

### 4. Informações da Loja (Android)

**Descrição Curta:**
```
Sobreviva no wasteland pós-apocalíptico comandando seu Cortexo blindado. Forme alianças, colete recursos e domine territórios neste RPG de estratégia em tempo real.
```

**Descrição Completa:**
```
🚛 COMANDE SEU CORTEXO NO WASTELAND

Iron Dawn: Survivor's Legacy é um jogo de estratégia pós-apocalíptico onde você comanda um Cortexo - uma fortaleza móvel blindada - em um mundo devastado pela guerra nuclear.

🎮 CARACTERÍSTICAS PRINCIPAIS:

• CORTEXO PERSONALIZÁVEL: Customize sua base móvel com módulos de armas, defesa e utilidade
• MUNDO PERSISTENTE: Explore um mapa dinâmico com territórios para conquistar e recursos para coletar
• SISTEMA DE CLÃS: Forme alianças com outros sobreviventes e participe de guerras épicas
• EVENTOS DINÂMICOS: Enfrente tempestades de radiação, ataques de mutantes e comboios de suprimentos
• PROGRESSÃO PROFUNDA: Evolua seus líderes, tripulação e equipamentos
• RECOMPENSAS GENEROSAS: Sistema de recompensas que mantém você sempre progredindo

🌍 SOBREVIVA NO WASTELAND:

No mundo de Iron Dawn, a sobrevivência depende da sua capacidade de adaptar-se. Mova seu Cortexo pelo mapa para escapar de perigos, atacar inimigos ou coletar recursos. Cada decisão pode significar a diferença entre a vida e a morte.

⚔️ BATALHAS ESTRATÉGICAS:

Participe de combates táticos onde a preparação é fundamental. Configure seu Cortexo com as armas certas, recrute a tripulação ideal e forme alianças estratégicas para dominar o wasteland.

🏆 SISTEMA DE RECOMPENSAS:

Mesmo nas derrotas, você sempre ganha algo. Nosso sistema de recompensas garante progressão constante, mantendo a motivação alta e recompensando tanto veteranos quanto novatos.

Baixe agora e comece sua jornada de sobrevivência no mundo pós-apocalíptico de Iron Dawn!
```

## Deploy para iOS (App Store)

### 1. Preparação do Build

1. **Configurar certificados:**
   ```bash
   eas credentials
   ```
   - Selecione "iOS"
   - Configure Distribution Certificate
   - Configure Provisioning Profile

2. **Configurar app.json:**
   - Verifique se o `bundleIdentifier` está único
   - Incremente o `buildNumber` para atualizações
   - Configure ícones e splash screen

### 2. Build de Produção

```bash
# Build para App Store
eas build --platform ios --profile production
```

### 3. Upload para App Store Connect

1. **Acesse o App Store Connect:**
   - https://appstoreconnect.apple.com

2. **Criar novo aplicativo:**
   - Nome: "Iron Dawn: Survivor's Legacy"
   - Idioma principal: Português (Brasil)
   - Bundle ID: com.irondawn.survivorslegacy
   - SKU: iron-dawn-survivors-legacy

3. **Upload do IPA:**
   - Use o Transporter ou Xcode
   - Faça upload do arquivo .ipa gerado

4. **Configurar informações do app:**
   - Preencha metadados
   - Adicione screenshots
   - Configure preços e disponibilidade

### 4. Informações da Loja (iOS)

**Nome do App:** Iron Dawn: Survivor's Legacy

**Subtítulo:** Estratégia Pós-Apocalíptica

**Palavras-chave:**
```
estratégia, pós-apocalíptico, RPG, sobrevivência, clãs, multiplayer, wasteland, ação, aventura, guerra
```

**Descrição:**
```
Sobreviva no wasteland pós-apocalíptico comandando seu Cortexo blindado.

CARACTERÍSTICAS:
• Cortexo personalizável com módulos únicos
• Mundo persistente com territórios para conquistar
• Sistema de clãs e alianças estratégicas
• Eventos dinâmicos e desafios constantes
• Progressão profunda de personagens
• Recompensas generosas em todas as atividades

GAMEPLAY:
Explore um mundo devastado pela guerra nuclear, colete recursos escassos, forme alianças com outros sobreviventes e participe de batalhas épicas. Seu Cortexo é sua casa, sua arma e sua esperança de sobrevivência.

ESTRATÉGIA EM TEMPO REAL:
Cada decisão importa. Mova seu Cortexo estrategicamente, gerencie recursos com sabedoria e construa alianças que podem determinar seu destino no wasteland.

Baixe agora e comece sua jornada de sobrevivência!
```

## Screenshots Necessários

### Android (Google Play)
- **Telefone:** 16:9 ou 9:16 (mínimo 320px)
- **Tablet 7":** 16:10 ou 10:16
- **Tablet 10":** 16:10 ou 10:16

### iOS (App Store)
- **iPhone 6.7":** 1290 x 2796 pixels
- **iPhone 6.5":** 1242 x 2688 pixels
- **iPhone 5.5":** 1242 x 2208 pixels
- **iPad Pro 12.9":** 2048 x 2732 pixels
- **iPad Pro 11":** 1668 x 2388 pixels

### Sugestões de Screenshots
1. **Tela de Login** - Mostrando o visual pós-apocalíptico
2. **Tela Principal** - Dashboard com recursos e Cortexo
3. **Mapa do Mundo** - Mostrando territórios e eventos
4. **Tela do Cortexo** - Customização e módulos
5. **Tela do Clã** - Interface social e chat
6. **Batalha em Ação** - Combate dinâmico

## Configurações de Privacidade

### Coleta de Dados (Ambas as Plataformas)
- **Dados coletados:** Email, nome de usuário, progresso do jogo
- **Finalidade:** Autenticação, salvamento de progresso, experiência personalizada
- **Compartilhamento:** Não compartilhamos dados com terceiros
- **Segurança:** Dados criptografados em trânsito e em repouso

### Permissões Necessárias
- **Internet:** Para conectividade online
- **Armazenamento:** Para cache de dados do jogo

## Classificação Etária

### ESRB (Estados Unidos)
- **Classificação Sugerida:** T (Teen 13+)
- **Conteúdo:** Violência fantasiosa, temas sugestivos

### PEGI (Europa)
- **Classificação Sugerida:** 12+
- **Conteúdo:** Violência não realística

### ClassInd (Brasil)
- **Classificação Sugerida:** 12 anos
- **Conteúdo:** Violência fantasiosa

## Checklist de Deploy

### Antes do Build
- [ ] Testar aplicativo em dispositivos físicos
- [ ] Verificar todas as funcionalidades principais
- [ ] Confirmar que não há crashes ou bugs críticos
- [ ] Validar performance em dispositivos de baixo desempenho
- [ ] Testar conectividade online e offline

### Preparação da Loja
- [ ] Criar ícones em todas as resoluções necessárias
- [ ] Capturar screenshots em diferentes dispositivos
- [ ] Escrever descrições otimizadas para SEO
- [ ] Preparar materiais promocionais
- [ ] Definir estratégia de preços (gratuito com IAP)

### Pós-Deploy
- [ ] Monitorar reviews e feedback dos usuários
- [ ] Acompanhar métricas de download e retenção
- [ ] Preparar atualizações baseadas no feedback
- [ ] Configurar analytics para acompanhar comportamento dos usuários

## Comandos Úteis

```bash
# Verificar status do build
eas build:list

# Baixar build específico
eas build:download [BUILD_ID]

# Submeter para lojas automaticamente
eas submit --platform android
eas submit --platform ios

# Gerar preview build para testes
eas build --platform all --profile preview

# Limpar cache do Expo
expo r -c

# Verificar configuração
expo config

# Executar testes antes do deploy
npm test
```

## Troubleshooting

### Problemas Comuns

1. **Build falha por dependências:**
   ```bash
   rm -rf node_modules
   npm install
   ```

2. **Erro de certificados iOS:**
   ```bash
   eas credentials --clear-cache
   eas credentials
   ```

3. **Problema de keystore Android:**
   ```bash
   eas credentials --platform android --clear-cache
   ```

4. **App rejeitado por conteúdo:**
   - Revisar guidelines das lojas
   - Ajustar classificação etária
   - Modificar conteúdo se necessário

### Contatos de Suporte
- **Expo:** https://docs.expo.dev/
- **Google Play:** https://support.google.com/googleplay/android-developer/
- **App Store:** https://developer.apple.com/support/

---

**Nota:** Este guia assume que você tem as contas de desenvolvedor necessárias e acesso aos serviços de build do Expo. Para builds locais, consulte a documentação específica do React Native CLI.

