import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Données de démonstration pour les messages
const MESSAGES_DATA = {
  "1": [
    { id: "1", text: "Salut ! Comment vas-tu ?", isMe: false, timestamp: "14:25" },
    { id: "2", text: "Salut ! Ça va bien merci, et toi ?", isMe: true, timestamp: "14:26" },
    { id: "3", text: "Très bien ! J'ai goûté ce Château Margaux que tu m'as recommandé", isMe: false, timestamp: "14:28" },
    { id: "4", text: "Ah super ! Qu'est-ce que tu en as pensé ?", isMe: true, timestamp: "14:30" },
    { id: "5", text: "Merci pour la recommandation du Château Margaux !", isMe: false, timestamp: "14:30" },
  ],
  "2": [
    { id: "1", text: "Salut Arthur !", isMe: false, timestamp: "12:10" },
    { id: "2", text: "Salut Pierre !", isMe: true, timestamp: "12:12" },
    { id: "3", text: "Qu'est-ce que tu penses de ce millésime 2015 ?", isMe: false, timestamp: "12:15" },
  ],
  "3": [
    { id: "1", text: "Coucou !", isMe: false, timestamp: "Hier 16:30" },
    { id: "2", text: "Salut Sophie !", isMe: true, timestamp: "Hier 16:32" },
    { id: "3", text: "J'ai trouvé un excellent domaine en Bourgogne", isMe: false, timestamp: "Hier 16:35" },
  ],
};

const USER_NAMES = {
  "1": "Marie Dubois",
  "2": "Pierre Martin", 
  "3": "Sophie Laurent",
  "4": "Antoine Rousseau",
  "5": "Camille Moreau",
  "6": "Thomas Bernard",
  "7": "Julie Petit",
  "8": "Nicolas Durand",
};

export default function ConversationScreen() {
  const { userId } = useLocalSearchParams();
  const [messages, setMessages] = useState(MESSAGES_DATA[userId as keyof typeof MESSAGES_DATA] || []);
  const [inputText, setInputText] = useState("");
  const userName = USER_NAMES[userId as keyof typeof USER_NAMES] || "Utilisateur";

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: inputText.trim(),
        isMe: true,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, newMessage]);
      setInputText("");
    }
  };

  const renderMessage = ({ item }: { item: typeof messages[0] }) => (
    <View style={[
      styles.messageContainer,
      item.isMe ? styles.myMessage : styles.otherMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.isMe ? styles.myBubble : styles.otherBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.isMe ? styles.myMessageText : styles.otherMessageText
        ]}>
          {item.text}
        </Text>
        <Text style={[
          styles.timestamp,
          item.isMe ? styles.myTimestamp : styles.otherTimestamp
        ]}>
          {item.timestamp}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header custom (on cache celui du Stack) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{userName}</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        {/* Liste des messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          inverted={false}
        />

        {/* Input pour écrire un message */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Écrire un message..."
            placeholderTextColor="#888"
            multiline
            maxLength={500}
          />
          <TouchableOpacity 
            style={[
              styles.sendButton,
              inputText.trim() ? styles.sendButtonActive : styles.sendButtonInactive
            ]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Text style={[
              styles.sendButtonText,
              inputText.trim() ? styles.sendButtonTextActive : styles.sendButtonTextInactive
            ]}>
              Envoyer
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#292929",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#292929",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#3a3a3a",
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 20,
    color: "#8B4513",
    fontWeight: "bold",
  },
  headerInfo: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  placeholder: {
    width: 36,
  },
  keyboardView: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    paddingBottom: 12,
  },
  messageContainer: {
    marginVertical: 4,
  },
  myMessage: {
    alignItems: "flex-end",
  },
  otherMessage: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
  myBubble: {
    backgroundColor: "#8B4513",
    borderBottomRightRadius: 5,
  },
  otherBubble: {
    backgroundColor: "#3a3a3a",
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: "#fff",
  },
  otherMessageText: {
    color: "#fff",
  },
  timestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  myTimestamp: {
    color: "#fff",
    opacity: 0.7,
    textAlign: "right",
  },
  otherTimestamp: {
    color: "#888",
    textAlign: "left",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#3a3a3a",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#555",
  },
  textInput: {
    flex: 1,
    backgroundColor: "#292929",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: "#fff",
    maxHeight: 100,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#555",
  },
  sendButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 80,
    alignItems: "center",
  },
  sendButtonActive: {
    backgroundColor: "#8B4513",
  },
  sendButtonInactive: {
    backgroundColor: "#555",
  },
  sendButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  sendButtonTextActive: {
    color: "#fff",
  },
  sendButtonTextInactive: {
    color: "#888",
  },
});

