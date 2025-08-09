import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { COLORS } from '../config/constants';

export default function ProfileScreen() {
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editField, setEditField] = useState('');
  const [editValue, setEditValue] = useState('');

  // Dados simulados do perfil
  const [profileData, setProfileData] = useState({
    username: 'Marcus Ferro',
    email: 'marcus.ferro@wasteland.com',
    level: 25,
    experience: 15750,
    experienceToNext: 2250,
    joinDate: '15/03/2024',
    totalPlayTime: '127h 45m',
    cortexoName: 'Cortexo Vingança',
    clanName: 'Os Ferrosos',
    clanRole: 'Líder',
    achievements: [
      { id: 1, name: 'Primeiro Sangue', description: 'Venceu sua primeira batalha', unlocked: true },
      { id: 2, name: 'Sobrevivente', description: 'Sobreviveu 30 dias no wasteland', unlocked: true },
      { id: 3, name: 'Líder Nato', description: 'Tornou-se líder de um clã', unlocked: true },
      { id: 4, name: 'Colecionador', description: 'Coletou 1000 recursos', unlocked: true },
      { id: 5, name: 'Destruidor', description: 'Destruiu 50 Cortexos inimigos', unlocked: false },
      { id: 6, name: 'Lenda', description: 'Alcançou o nível 50', unlocked: false },
    ],
    statistics: {
      battlesWon: 89,
      battlesLost: 23,
      resourcesCollected: 12450,
      cortexosDestroyed: 34,
      territoriesConquered: 12,
      daysAlive: 156,
    }
  });

  const handleEditProfile = (field, currentValue) => {
    setEditField(field);
    setEditValue(currentValue);
    setEditModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (editValue.trim()) {
      setProfileData(prev => ({
        ...prev,
        [editField]: editValue
      }));
      setEditModalVisible(false);
      Alert.alert('Sucesso', 'Perfil atualizado!');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: () => console.log('Logout') }
      ]
    );
  };

  const getWinRate = () => {
    const total = profileData.statistics.battlesWon + profileData.statistics.battlesLost;
    return total > 0 ? ((profileData.statistics.battlesWon / total) * 100).toFixed(1) : 0;
  };

  const getExperiencePercentage = () => {
    const total = profileData.experience + profileData.experienceToNext;
    return (profileData.experience / total) * 100;
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header do Perfil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {profileData.username.split(' ').map(n => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.username}>{profileData.username}</Text>
          <Text style={styles.email}>{profileData.email}</Text>
          <Text style={styles.joinDate}>Membro desde: {profileData.joinDate}</Text>
        </View>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditProfile('username', profileData.username)}
        >
          <Text style={styles.editButtonText}>✏️</Text>
        </TouchableOpacity>
      </View>

      {/* Nível e Experiência */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progresso</Text>
        <View style={styles.levelContainer}>
          <Text style={styles.levelText}>Nível {profileData.level}</Text>
          <View style={styles.experienceBar}>
            <View 
              style={[
                styles.experienceProgress, 
                { width: `${getExperiencePercentage()}%` }
              ]} 
            />
          </View>
          <Text style={styles.experienceText}>
            {profileData.experience.toLocaleString()} / {(profileData.experience + profileData.experienceToNext).toLocaleString()} XP
          </Text>
        </View>
      </View>

      {/* Informações do Jogo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações do Jogo</Text>
        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Cortexo</Text>
            <Text style={styles.infoValue}>{profileData.cortexoName}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Clã</Text>
            <Text style={styles.infoValue}>{profileData.clanName}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Cargo</Text>
            <Text style={styles.infoValue}>{profileData.clanRole}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Tempo Jogado</Text>
            <Text style={styles.infoValue}>{profileData.totalPlayTime}</Text>
          </View>
        </View>
      </View>

      {/* Estatísticas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estatísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{profileData.statistics.battlesWon}</Text>
            <Text style={styles.statLabel}>Vitórias</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{profileData.statistics.battlesLost}</Text>
            <Text style={styles.statLabel}>Derrotas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{getWinRate()}%</Text>
            <Text style={styles.statLabel}>Taxa de Vitória</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{profileData.statistics.resourcesCollected.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Recursos Coletados</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{profileData.statistics.cortexosDestroyed}</Text>
            <Text style={styles.statLabel}>Cortexos Destruídos</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{profileData.statistics.territoriesConquered}</Text>
            <Text style={styles.statLabel}>Territórios Conquistados</Text>
          </View>
        </View>
      </View>

      {/* Conquistas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conquistas</Text>
        {profileData.achievements.map((achievement) => (
          <View 
            key={achievement.id} 
            style={[
              styles.achievementCard,
              !achievement.unlocked && styles.achievementLocked
            ]}
          >
            <View style={styles.achievementIcon}>
              <Text style={styles.achievementIconText}>
                {achievement.unlocked ? '🏆' : '🔒'}
              </Text>
            </View>
            <View style={styles.achievementInfo}>
              <Text style={[
                styles.achievementName,
                !achievement.unlocked && styles.achievementNameLocked
              ]}>
                {achievement.name}
              </Text>
              <Text style={[
                styles.achievementDescription,
                !achievement.unlocked && styles.achievementDescriptionLocked
              ]}>
                {achievement.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Configurações */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configurações</Text>
        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingButtonText}>Configurações de Som</Text>
          <Text style={styles.settingButtonArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingButtonText}>Notificações</Text>
          <Text style={styles.settingButtonArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingButtonText}>Privacidade</Text>
          <Text style={styles.settingButtonArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingButtonText}>Suporte</Text>
          <Text style={styles.settingButtonArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.settingButton, styles.logoutButton]}
          onPress={handleLogout}
        >
          <Text style={[styles.settingButtonText, styles.logoutButtonText]}>Sair da Conta</Text>
        </TouchableOpacity>
      </View>

      {/* Modal de Edição */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar {editField}</Text>
            <TextInput
              style={styles.modalInput}
              value={editValue}
              onChangeText={setEditValue}
              placeholder={`Digite o novo ${editField}`}
              placeholderTextColor={COLORS.TEXT_SECONDARY}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleSaveEdit}
              >
                <Text style={styles.modalButtonText}>Salvar</Text>
              </TouchableOpacity>
            </View>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
  },
  username: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 20,
    fontWeight: 'bold',
  },
  email: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    marginTop: 2,
  },
  joinDate: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 2,
  },
  editButton: {
    padding: 10,
  },
  editButtonText: {
    fontSize: 18,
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
  levelContainer: {
    alignItems: 'center',
  },
  levelText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  experienceBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(245, 245, 220, 0.2)',
    borderRadius: 4,
    marginBottom: 8,
  },
  experienceProgress: {
    height: '100%',
    backgroundColor: COLORS.ACCENT,
    borderRadius: 4,
  },
  experienceText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoLabel: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginBottom: 5,
  },
  infoValue: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    width: '31%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },
  achievementCard: {
    backgroundColor: 'rgba(247, 147, 30, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementLocked: {
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
  },
  achievementIcon: {
    marginRight: 15,
  },
  achievementIconText: {
    fontSize: 24,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  achievementNameLocked: {
    color: COLORS.TEXT_SECONDARY,
  },
  achievementDescription: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 2,
  },
  achievementDescriptionLocked: {
    color: 'rgba(210, 180, 140, 0.5)',
  },
  settingButton: {
    backgroundColor: 'rgba(245, 245, 220, 0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: 'rgba(220, 20, 60, 0.2)',
  },
  settingButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
  },
  logoutButtonText: {
    color: COLORS.DANGER,
  },
  settingButtonArrow: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 18,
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
  modalInput: {
    backgroundColor: 'rgba(245, 245, 220, 0.1)',
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
    borderRadius: 8,
    padding: 15,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 20,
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

