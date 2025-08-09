import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { COLORS } from '../config/constants';

export default function CortexoScreen() {
  const [selectedModule, setSelectedModule] = useState(null);
  const [upgradeModalVisible, setUpgradeModalVisible] = useState(false);

  // Dados simulados do Cortexo
  const cortexoData = {
    name: 'Cortexo Vingança',
    type: 'Blindado',
    level: 8,
    health: 850,
    maxHealth: 1000,
    fuel: 320,
    maxFuel: 500,
    cargo: 150,
    maxCargo: 200,
    modules: [
      { id: 1, name: 'Torre de Canhão', type: 'weapon', level: 3, damage: 120, installed: true },
      { id: 2, name: 'Blindagem Reforçada', type: 'defense', level: 2, defense: 80, installed: true },
      { id: 3, name: 'Motor Turbo', type: 'engine', level: 1, speed: 40, installed: true },
      { id: 4, name: 'Tanque Extra', type: 'utility', level: 1, capacity: 100, installed: false },
      { id: 5, name: 'Lança-Chamas', type: 'weapon', level: 1, damage: 90, installed: false },
    ],
    crew: [
      { id: 1, name: 'Marcus "Ferro"', role: 'Piloto', level: 12, skill: 'Condução +15%' },
      { id: 2, name: 'Elena Vasquez', role: 'Engenheira', level: 8, skill: 'Reparos +20%' },
      { id: 3, name: 'Zack "Demolidor"', role: 'Artilheiro', level: 10, skill: 'Precisão +18%' },
    ]
  };

  const handleModulePress = (module) => {
    setSelectedModule(module);
  };

  const handleUpgradeModule = (module) => {
    setUpgradeModalVisible(true);
  };

  const handleInstallModule = (module) => {
    Alert.alert(
      'Instalar Módulo',
      `Deseja instalar ${module.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Instalar', onPress: () => console.log('Instalando módulo') }
      ]
    );
  };

  const getModuleIcon = (type) => {
    switch (type) {
      case 'weapon': return '🔫';
      case 'defense': return '🛡️';
      case 'engine': return '⚙️';
      case 'utility': return '🔧';
      default: return '📦';
    }
  };

  const getHealthBarColor = (current, max) => {
    const percentage = (current / max) * 100;
    if (percentage > 70) return COLORS.SUCCESS;
    if (percentage > 30) return COLORS.WARNING;
    return COLORS.DANGER;
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header do Cortexo */}
      <View style={styles.header}>
        <Text style={styles.cortexoName}>{cortexoData.name}</Text>
        <Text style={styles.cortexoType}>Tipo: {cortexoData.type} • Nível {cortexoData.level}</Text>
      </View>

      {/* Status do Cortexo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status</Text>
        
        {/* Vida */}
        <View style={styles.statusBar}>
          <Text style={styles.statusLabel}>Integridade</Text>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  width: `${(cortexoData.health / cortexoData.maxHealth) * 100}%`,
                  backgroundColor: getHealthBarColor(cortexoData.health, cortexoData.maxHealth)
                }
              ]} 
            />
          </View>
          <Text style={styles.statusValue}>{cortexoData.health}/{cortexoData.maxHealth}</Text>
        </View>

        {/* Combustível */}
        <View style={styles.statusBar}>
          <Text style={styles.statusLabel}>Combustível</Text>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  width: `${(cortexoData.fuel / cortexoData.maxFuel) * 100}%`,
                  backgroundColor: COLORS.ACCENT
                }
              ]} 
            />
          </View>
          <Text style={styles.statusValue}>{cortexoData.fuel}/{cortexoData.maxFuel}</Text>
        </View>

        {/* Carga */}
        <View style={styles.statusBar}>
          <Text style={styles.statusLabel}>Carga</Text>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  width: `${(cortexoData.cargo / cortexoData.maxCargo) * 100}%`,
                  backgroundColor: COLORS.SECONDARY
                }
              ]} 
            />
          </View>
          <Text style={styles.statusValue}>{cortexoData.cargo}/{cortexoData.maxCargo}</Text>
        </View>
      </View>

      {/* Módulos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Módulos</Text>
        {cortexoData.modules.map((module) => (
          <TouchableOpacity
            key={module.id}
            style={[
              styles.moduleCard,
              !module.installed && styles.moduleNotInstalled,
              selectedModule?.id === module.id && styles.moduleSelected
            ]}
            onPress={() => handleModulePress(module)}
          >
            <View style={styles.moduleHeader}>
              <Text style={styles.moduleIcon}>{getModuleIcon(module.type)}</Text>
              <View style={styles.moduleInfo}>
                <Text style={styles.moduleName}>{module.name}</Text>
                <Text style={styles.moduleLevel}>Nível {module.level}</Text>
              </View>
              <View style={styles.moduleActions}>
                {module.installed ? (
                  <TouchableOpacity
                    style={styles.upgradeButton}
                    onPress={() => handleUpgradeModule(module)}
                  >
                    <Text style={styles.upgradeButtonText}>⬆️</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.installButton}
                    onPress={() => handleInstallModule(module)}
                  >
                    <Text style={styles.installButtonText}>+</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            
            {module.installed && (
              <View style={styles.moduleStats}>
                {module.damage && <Text style={styles.moduleStat}>Dano: {module.damage}</Text>}
                {module.defense && <Text style={styles.moduleStat}>Defesa: {module.defense}</Text>}
                {module.speed && <Text style={styles.moduleStat}>Velocidade: +{module.speed}%</Text>}
                {module.capacity && <Text style={styles.moduleStat}>Capacidade: +{module.capacity}</Text>}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Tripulação */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tripulação</Text>
        {cortexoData.crew.map((member) => (
          <View key={member.id} style={styles.crewCard}>
            <View style={styles.crewInfo}>
              <Text style={styles.crewName}>{member.name}</Text>
              <Text style={styles.crewRole}>{member.role} • Nível {member.level}</Text>
              <Text style={styles.crewSkill}>{member.skill}</Text>
            </View>
            <TouchableOpacity style={styles.crewButton}>
              <Text style={styles.crewButtonText}>Treinar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Modal de Upgrade */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={upgradeModalVisible}
        onRequestClose={() => setUpgradeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Upgrade de Módulo</Text>
            {selectedModule && (
              <>
                <Text style={styles.modalText}>
                  Fazer upgrade do {selectedModule.name} para nível {selectedModule.level + 1}?
                </Text>
                <Text style={styles.modalCost}>
                  Custo: 50 Metal + 20 Circuitos
                </Text>
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setUpgradeModalVisible(false)}
                  >
                    <Text style={styles.modalButtonText}>Cancelar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.confirmButton]}
                    onPress={() => {
                      console.log('Fazendo upgrade');
                      setUpgradeModalVisible(false);
                    }}
                  >
                    <Text style={styles.modalButtonText}>Confirmar</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    backgroundColor: COLORS.PRIMARY,
    padding: 20,
    alignItems: 'center',
  },
  cortexoName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: 'bold',
  },
  cortexoType: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    marginTop: 5,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(139, 69, 19, 0.3)',
  },
  sectionTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusLabel: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    width: 80,
  },
  progressBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(245, 245, 220, 0.2)',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  statusValue: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    width: 60,
    textAlign: 'right',
  },
  moduleCard: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
  },
  moduleNotInstalled: {
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderColor: 'rgba(139, 69, 19, 0.3)',
  },
  moduleSelected: {
    borderColor: COLORS.ACCENT,
    borderWidth: 2,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moduleIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  moduleInfo: {
    flex: 1,
  },
  moduleName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  moduleLevel: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },
  moduleActions: {
    width: 40,
    alignItems: 'center',
  },
  upgradeButton: {
    backgroundColor: COLORS.SUCCESS,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeButtonText: {
    fontSize: 16,
  },
  installButton: {
    backgroundColor: COLORS.ACCENT,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  installButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
  },
  moduleStats: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  moduleStat: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginRight: 15,
    marginBottom: 5,
  },
  crewCard: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  crewInfo: {
    flex: 1,
  },
  crewName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  crewRole: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 2,
  },
  crewSkill: {
    color: COLORS.ACCENT,
    fontSize: 12,
    marginTop: 2,
    fontStyle: 'italic',
  },
  crewButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  crewButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: 10,
    padding: 20,
    width: '80%',
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
  },
  modalTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  modalCost: {
    color: COLORS.ACCENT,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    minWidth: 80,
  },
  cancelButton: {
    backgroundColor: COLORS.DANGER,
  },
  confirmButton: {
    backgroundColor: COLORS.SUCCESS,
  },
  modalButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

