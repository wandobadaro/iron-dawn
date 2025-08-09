import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { COLORS } from '../config/constants';

export default function HomeScreen({ navigation }) {
  const playerData = {
    username: 'Comandante',
    level: 15,
    cortexoName: 'Cortexo Vingança',
    resources: {
      agua: 150,
      comida: 200,
      combustivel: 80,
      metal: 120,
      circuitos: 45,
    },
    clan: 'Os Ferrosos',
  };

  const quickActions = [
    { id: 1, title: 'Explorar Território', icon: '🗺️', action: () => navigation.navigate('Map') },
    { id: 2, title: 'Gerenciar Cortexo', icon: '🚛', action: () => navigation.navigate('Cortexo') },
    { id: 3, title: 'Missões Diárias', icon: '📋', action: () => console.log('Missões') },
    { id: 4, title: 'Clã', icon: '👥', action: () => navigation.navigate('Clan') },
  ];

  const recentEvents = [
    { id: 1, type: 'attack', message: 'Seu Cortexo foi atacado por Saqueadores Nômades', time: '2h atrás' },
    { id: 2, type: 'resource', message: 'Coletou 50 unidades de Metal', time: '4h atrás' },
    { id: 3, type: 'clan', message: 'Novo membro se juntou ao clã Os Ferrosos', time: '6h atrás' },
  ];

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://via.placeholder.com/400x200/2C1810/F5F5DC?text=Wasteland' }}
        style={styles.header}
        resizeMode="cover"
      >
        <View style={styles.headerOverlay}>
          <Text style={styles.welcomeText}>Bem-vindo de volta,</Text>
          <Text style={styles.usernameText}>{playerData.username}</Text>
          <Text style={styles.levelText}>Nível {playerData.level}</Text>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        {/* Status do Cortexo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status do Cortexo</Text>
          <View style={styles.cortexoCard}>
            <Text style={styles.cortexoName}>{playerData.cortexoName}</Text>
            <Text style={styles.cortexoStatus}>Operacional • Clã: {playerData.clan}</Text>
          </View>
        </View>

        {/* Recursos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recursos</Text>
          <View style={styles.resourcesGrid}>
            {Object.entries(playerData.resources).map(([resource, amount]) => (
              <View key={resource} style={styles.resourceCard}>
                <Text style={styles.resourceAmount}>{amount}</Text>
                <Text style={styles.resourceName}>{resource.charAt(0).toUpperCase() + resource.slice(1)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Ações Rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.actionCard}
                onPress={action.action}
              >
                <Text style={styles.actionIcon}>{action.icon}</Text>
                <Text style={styles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Eventos Recentes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Eventos Recentes</Text>
          {recentEvents.map((event) => (
            <View key={event.id} style={styles.eventCard}>
              <Text style={styles.eventMessage}>{event.message}</Text>
              <Text style={styles.eventTime}>{event.time}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerOverlay: {
    backgroundColor: 'rgba(44, 24, 16, 0.7)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  welcomeText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 16,
  },
  usernameText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  levelText: {
    color: COLORS.ACCENT,
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.PRIMARY,
    paddingBottom: 5,
  },
  cortexoCard: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
  },
  cortexoName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
  },
  cortexoStatus: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    marginTop: 5,
  },
  resourcesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  resourceCard: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    width: '18%',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  resourceAmount: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  resourceName: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: 'rgba(247, 147, 30, 0.2)',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  actionTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  eventCard: {
    backgroundColor: 'rgba(245, 245, 220, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.SECONDARY,
  },
  eventMessage: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
  },
  eventTime: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 5,
  },
});

