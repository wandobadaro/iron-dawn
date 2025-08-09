import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { COLORS } from '../config/constants';

export default function ClanScreen() {
  const [activeTab, setActiveTab] = useState('members');
  const [chatMessage, setChatMessage] = useState('');
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [inviteUsername, setInviteUsername] = useState('');

  // Dados simulados do clã
  const clanData = {
    name: 'Os Ferrosos',
    level: 12,
    members: 24,
    maxMembers: 30,
    territory: 'Ruínas de Ferro',
    resources: {
      agua: 2500,
      comida: 3200,
      combustivel: 1800,
      metal: 4500,
      circuitos: 890,
    },
    membersList: [
      { id: 1, name: 'Marcus Ferro', role: 'Líder', level: 25, status: 'online', contribution: 1250 },
      { id: 2, name: 'Elena Vasquez', role: 'Vice-Líder', level: 22, status: 'online', contribution: 980 },
      { id: 3, name: 'Zack Demolidor', role: 'Oficial', level: 20, status: 'offline', contribution: 850 },
      { id: 4, name: 'Sarah Connor', role: 'Membro', level: 18, status: 'online', contribution: 720 },
      { id: 5, name: 'John Wasteland', role: 'Membro', level: 15, status: 'offline', contribution: 650 },
    ],
    chatMessages: [
      { id: 1, sender: 'Marcus Ferro', message: 'Pessoal, vamos atacar a Fábrica Abandonada hoje às 20h!', time: '14:30' },
      { id: 2, sender: 'Elena Vasquez', message: 'Confirmado! Já estou preparando os suprimentos.', time: '14:32' },
      { id: 3, sender: 'Zack Demolidor', message: 'Conto comigo! Meu Cortexo está pronto para a batalha.', time: '14:35' },
      { id: 4, sender: 'Sarah Connor', message: 'Alguém pode me ajudar com recursos para upgrade?', time: '14:40' },
    ],
    events: [
      { id: 1, type: 'war', title: 'Guerra contra Nômades do Deserto', time: 'Hoje 20:00', participants: 15 },
      { id: 2, type: 'mission', title: 'Missão: Comboio de Suprimentos', time: 'Amanhã 18:00', participants: 8 },
      { id: 3, type: 'defense', title: 'Defesa da Base Principal', time: 'Sexta 19:00', participants: 20 },
    ]
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      console.log('Enviando mensagem:', chatMessage);
      setChatMessage('');
      // TODO: Implementar envio de mensagem
    }
  };

  const handleInviteMember = () => {
    if (inviteUsername.trim()) {
      console.log('Convidando membro:', inviteUsername);
      setInviteUsername('');
      setInviteModalVisible(false);
      Alert.alert('Sucesso', 'Convite enviado!');
    }
  };

  const handleJoinEvent = (event) => {
    Alert.alert(
      'Participar do Evento',
      `Deseja participar de "${event.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Participar', onPress: () => console.log('Participando do evento') }
      ]
    );
  };

  const getStatusColor = (status) => {
    return status === 'online' ? COLORS.SUCCESS : COLORS.TEXT_SECONDARY;
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'war': return '⚔️';
      case 'mission': return '📋';
      case 'defense': return '🛡️';
      default: return '📅';
    }
  };

  const renderMembers = () => (
    <View style={styles.tabContent}>
      <View style={styles.clanStats}>
        <Text style={styles.statsText}>Membros: {clanData.members}/{clanData.maxMembers}</Text>
        <TouchableOpacity
          style={styles.inviteButton}
          onPress={() => setInviteModalVisible(true)}
        >
          <Text style={styles.inviteButtonText}>Convidar</Text>
        </TouchableOpacity>
      </View>
      
      {clanData.membersList.map((member) => (
        <View key={member.id} style={styles.memberCard}>
          <View style={styles.memberInfo}>
            <View style={styles.memberHeader}>
              <Text style={styles.memberName}>{member.name}</Text>
              <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(member.status) }]} />
            </View>
            <Text style={styles.memberRole}>{member.role} • Nível {member.level}</Text>
            <Text style={styles.memberContribution}>Contribuição: {member.contribution} pontos</Text>
          </View>
          <TouchableOpacity style={styles.memberButton}>
            <Text style={styles.memberButtonText}>Perfil</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const renderChat = () => (
    <View style={styles.tabContent}>
      <ScrollView style={styles.chatContainer}>
        {clanData.chatMessages.map((message) => (
          <View key={message.id} style={styles.chatMessage}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatSender}>{message.sender}</Text>
              <Text style={styles.chatTime}>{message.time}</Text>
            </View>
            <Text style={styles.chatText}>{message.message}</Text>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.chatInput}>
        <TextInput
          style={styles.messageInput}
          placeholder="Digite sua mensagem..."
          placeholderTextColor={COLORS.TEXT_SECONDARY}
          value={chatMessage}
          onChangeText={setChatMessage}
          multiline
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendMessage}
        >
          <Text style={styles.sendButtonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEvents = () => (
    <View style={styles.tabContent}>
      {clanData.events.map((event) => (
        <View key={event.id} style={styles.eventCard}>
          <View style={styles.eventHeader}>
            <Text style={styles.eventIcon}>{getEventIcon(event.type)}</Text>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventTime}>{event.time}</Text>
              <Text style={styles.eventParticipants}>
                {event.participants} participantes
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.joinEventButton}
            onPress={() => handleJoinEvent(event)}
          >
            <Text style={styles.joinEventButtonText}>Participar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const renderResources = () => (
    <View style={styles.tabContent}>
      <Text style={styles.resourcesTitle}>Recursos do Clã</Text>
      <View style={styles.resourcesGrid}>
        {Object.entries(clanData.resources).map(([resource, amount]) => (
          <View key={resource} style={styles.resourceCard}>
            <Text style={styles.resourceAmount}>{amount.toLocaleString()}</Text>
            <Text style={styles.resourceName}>
              {resource.charAt(0).toUpperCase() + resource.slice(1)}
            </Text>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.donateButton}>
        <Text style={styles.donateButtonText}>Doar Recursos</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header do Clã */}
      <View style={styles.header}>
        <Text style={styles.clanName}>{clanData.name}</Text>
        <Text style={styles.clanInfo}>
          Nível {clanData.level} • Território: {clanData.territory}
        </Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {[
          { key: 'members', label: 'Membros' },
          { key: 'chat', label: 'Chat' },
          { key: 'events', label: 'Eventos' },
          { key: 'resources', label: 'Recursos' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Conteúdo das Tabs */}
      <ScrollView style={styles.content}>
        {activeTab === 'members' && renderMembers()}
        {activeTab === 'chat' && renderChat()}
        {activeTab === 'events' && renderEvents()}
        {activeTab === 'resources' && renderResources()}
      </ScrollView>

      {/* Modal de Convite */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={inviteModalVisible}
        onRequestClose={() => setInviteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Convidar Membro</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Nome do usuário"
              placeholderTextColor={COLORS.TEXT_SECONDARY}
              value={inviteUsername}
              onChangeText={setInviteUsername}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setInviteModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleInviteMember}
              >
                <Text style={styles.modalButtonText}>Convidar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  clanName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 24,
    fontWeight: 'bold',
  },
  clanInfo: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    marginTop: 5,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.PRIMARY,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.PRIMARY,
  },
  tabText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 14,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 15,
  },
  clanStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(139, 69, 19, 0.3)',
  },
  statsText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  inviteButton: {
    backgroundColor: COLORS.ACCENT,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  inviteButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  memberCard: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberInfo: {
    flex: 1,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  memberName: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  memberRole: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginBottom: 2,
  },
  memberContribution: {
    color: COLORS.ACCENT,
    fontSize: 12,
  },
  memberButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
  },
  memberButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatContainer: {
    flex: 1,
    maxHeight: 300,
    marginBottom: 15,
  },
  chatMessage: {
    backgroundColor: 'rgba(245, 245, 220, 0.1)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  chatSender: {
    color: COLORS.ACCENT,
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatTime: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 10,
  },
  chatText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  messageInput: {
    flex: 1,
    backgroundColor: 'rgba(245, 245, 220, 0.1)',
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
    borderRadius: 8,
    padding: 10,
    color: COLORS.TEXT_PRIMARY,
    maxHeight: 80,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
  },
  sendButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: 'bold',
  },
  eventCard: {
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  eventTime: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 2,
  },
  eventParticipants: {
    color: COLORS.ACCENT,
    fontSize: 12,
    marginTop: 2,
  },
  joinEventButton: {
    backgroundColor: COLORS.SUCCESS,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 5,
  },
  joinEventButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  resourcesTitle: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  resourcesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  resourceCard: {
    backgroundColor: 'rgba(247, 147, 30, 0.2)',
    width: '18%',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  resourceAmount: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: 'bold',
  },
  resourceName: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  donateButton: {
    backgroundColor: COLORS.PRIMARY,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  donateButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 16,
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

