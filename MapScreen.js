import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { COLORS } from '../config/constants';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const [selectedTerritory, setSelectedTerritory] = useState(null);

  // Dados simulados do mapa
  const territories = [
    { id: 1, name: 'Ruínas de Ferro', type: 'city', x: 100, y: 150, controlled: true, resources: ['metal', 'circuitos'] },
    { id: 2, name: 'Oásis Perdido', type: 'oasis', x: 200, y: 100, controlled: false, resources: ['agua', 'comida'] },
    { id: 3, name: 'Fábrica Abandonada', type: 'factory', x: 150, y: 200, controlled: false, resources: ['combustivel', 'metal'] },
    { id: 4, name: 'Acampamento Nômade', type: 'camp', x: 250, y: 180, controlled: false, resources: ['comida'] },
    { id: 5, name: 'Base dos Ferrosos', type: 'base', x: 120, y: 120, controlled: true, resources: ['todos'] },
  ];

  const cortexoPosition = { x: 120, y: 120 }; // Posição atual do Cortexo

  const events = [
    { id: 1, name: 'Tempestade de Radiação', x: 180, y: 80, type: 'danger' },
    { id: 2, name: 'Comboio de Suprimentos', x: 220, y: 160, type: 'opportunity' },
  ];

  const handleTerritoryPress = (territory) => {
    setSelectedTerritory(territory);
  };

  const handleMoveToTerritory = (territory) => {
    console.log(`Movendo Cortexo para ${territory.name}`);
    // TODO: Implementar lógica de movimento
  };

  const getTerritoryIcon = (type) => {
    switch (type) {
      case 'city': return '🏙️';
      case 'oasis': return '🏝️';
      case 'factory': return '🏭';
      case 'camp': return '⛺';
      case 'base': return '🏰';
      default: return '📍';
    }
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'danger': return '⚠️';
      case 'opportunity': return '💰';
      default: return '❓';
    }
  };

  return (
    <View style={styles.container}>
      {/* Mapa */}
      <View style={styles.mapContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          style={styles.mapScrollView}
          contentContainerStyle={styles.mapContent}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.mapContent}
          >
            {/* Fundo do mapa */}
            <View style={styles.mapBackground}>
              
              {/* Cortexo do jogador */}
              <View
                style={[
                  styles.cortexo,
                  { left: cortexoPosition.x, top: cortexoPosition.y }
                ]}
              >
                <Text style={styles.cortexoIcon}>🚛</Text>
                <Text style={styles.cortexoLabel}>Seu Cortexo</Text>
              </View>

              {/* Territórios */}
              {territories.map((territory) => (
                <TouchableOpacity
                  key={territory.id}
                  style={[
                    styles.territory,
                    { left: territory.x, top: territory.y },
                    territory.controlled && styles.controlledTerritory,
                    selectedTerritory?.id === territory.id && styles.selectedTerritory,
                  ]}
                  onPress={() => handleTerritoryPress(territory)}
                >
                  <Text style={styles.territoryIcon}>
                    {getTerritoryIcon(territory.type)}
                  </Text>
                  <Text style={styles.territoryLabel}>{territory.name}</Text>
                </TouchableOpacity>
              ))}

              {/* Eventos */}
              {events.map((event) => (
                <View
                  key={event.id}
                  style={[
                    styles.event,
                    { left: event.x, top: event.y },
                    event.type === 'danger' && styles.dangerEvent,
                    event.type === 'opportunity' && styles.opportunityEvent,
                  ]}
                >
                  <Text style={styles.eventIcon}>
                    {getEventIcon(event.type)}
                  </Text>
                  <Text style={styles.eventLabel}>{event.name}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </ScrollView>
      </View>

      {/* Painel de informações */}
      <View style={styles.infoPanel}>
        {selectedTerritory ? (
          <View style={styles.territoryInfo}>
            <Text style={styles.infoTitle}>{selectedTerritory.name}</Text>
            <Text style={styles.infoText}>
              Status: {selectedTerritory.controlled ? 'Controlado' : 'Neutro'}
            </Text>
            <Text style={styles.infoText}>
              Recursos: {selectedTerritory.resources.join(', ')}
            </Text>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleMoveToTerritory(selectedTerritory)}
              >
                <Text style={styles.actionButtonText}>Mover para Cá</Text>
              </TouchableOpacity>
              
              {!selectedTerritory.controlled && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.attackButton]}
                  onPress={() => console.log('Atacar território')}
                >
                  <Text style={styles.actionButtonText}>Atacar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
          <View style={styles.defaultInfo}>
            <Text style={styles.infoTitle}>Mapa do Wasteland</Text>
            <Text style={styles.infoText}>
              Toque em um território para ver mais informações
            </Text>
            <Text style={styles.infoText}>
              🚛 = Seu Cortexo • 🏰 = Base Controlada • ⚠️ = Perigo
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  mapContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  mapScrollView: {
    flex: 1,
  },
  mapContent: {
    width: width * 2,
    height: height * 1.5,
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#3a3a2a',
    position: 'relative',
  },
  cortexo: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 10,
  },
  cortexoIcon: {
    fontSize: 24,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 15,
    padding: 5,
  },
  cortexoLabel: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 2,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 4,
    borderRadius: 3,
  },
  territory: {
    position: 'absolute',
    alignItems: 'center',
    padding: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 69, 19, 0.3)',
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
  },
  controlledTerritory: {
    backgroundColor: 'rgba(34, 139, 34, 0.3)',
    borderColor: COLORS.SUCCESS,
  },
  selectedTerritory: {
    backgroundColor: 'rgba(247, 147, 30, 0.5)',
    borderColor: COLORS.ACCENT,
    borderWidth: 2,
  },
  territoryIcon: {
    fontSize: 20,
  },
  territoryLabel: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 8,
    textAlign: 'center',
    marginTop: 2,
    maxWidth: 60,
  },
  event: {
    position: 'absolute',
    alignItems: 'center',
    padding: 3,
    borderRadius: 6,
  },
  dangerEvent: {
    backgroundColor: 'rgba(220, 20, 60, 0.3)',
  },
  opportunityEvent: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
  },
  eventIcon: {
    fontSize: 16,
  },
  eventLabel: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 8,
    textAlign: 'center',
    marginTop: 1,
    maxWidth: 50,
  },
  infoPanel: {
    height: 150,
    backgroundColor: COLORS.BACKGROUND,
    borderTopWidth: 1,
    borderTopColor: COLORS.PRIMARY,
    padding: 15,
  },
  territoryInfo: {
    flex: 1,
  },
  defaultInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  infoTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    marginBottom: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    marginRight: 10,
  },
  attackButton: {
    backgroundColor: COLORS.DANGER,
  },
  actionButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

