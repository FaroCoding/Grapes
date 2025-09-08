import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

// Données de démonstration pour les discussions
const DISCUSSIONS_DATA = [
  {
    id: "1",
    userName: "Marie Dubois",
    lastMessage: "Merci pour la recommandation du Château Margaux !",
    timestamp: "14:30",
    avatar: "👩‍💼",
    unreadCount: 2,
  },
  {
    id: "2",
    userName: "Pierre Martin",
    lastMessage: "Qu'est-ce que tu penses de ce millésime 2015 ?",
    timestamp: "12:15",
    avatar: "👨‍🌾",
    unreadCount: 0,
  },
  {
    id: "3",
    userName: "Sophie Laurent",
    lastMessage: "J'ai trouvé un excellent domaine en Bourgogne",
    timestamp: "Hier",
    avatar: "👩‍🎨",
    unreadCount: 1,
  },
  {
    id: "4",
    userName: "Antoine Rousseau",
    lastMessage: "La dégustation était parfaite !",
    timestamp: "Hier",
    avatar: "👨‍🍳",
    unreadCount: 0,
  },
  {
    id: "5",
    userName: "Camille Moreau",
    lastMessage: "Tu connais des bons cavistes à Paris ?",
    timestamp: "Lun",
    avatar: "👩‍💻",
    unreadCount: 3,
  },
  {
    id: "6",
    userName: "Thomas Bernard",
    lastMessage: "Le vin de dessert était délicieux",
    timestamp: "Dim",
    avatar: "👨‍🎓",
    unreadCount: 0,
  },
  {
    id: "7",
    userName: "Julie Petit",
    lastMessage: "Merci pour l'invitation à la cave !",
    timestamp: "Sam",
    avatar: "👩‍⚕️",
    unreadCount: 0,
  },
  {
    id: "8",
    userName: "Nicolas Durand",
    lastMessage: "J'ai acheté la bouteille que tu m'as conseillée",
    timestamp: "Ven",
    avatar: "👨‍💼",
    unreadCount: 1,
  },
];

export default function DiscussionsScreen() {
  const currentUser = "Arthur D";

  const handleDiscussionPress = (userId: string) => {
    router.push(`/conversation?userId=${userId}`);
  };

  const renderDiscussion = ({ item }: { item: typeof DISCUSSIONS_DATA[0] }) => (
    <TouchableOpacity 
      style={styles.discussionItem}
      onPress={() => handleDiscussionPress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        <Text style={styles.avatar}>{item.avatar}</Text>
        {item.unreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{item.unreadCount}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.discussionContent}>
        <View style={styles.discussionHeader}>
          <Text style={styles.userName}>{item.userName}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header discret comme Instagram */}
      <View style={styles.header}>
  <Text style={styles.headerTitle}>{currentUser}</Text>
</View>


      {/* Liste des discussions */}
      <FlatList
        data={DISCUSSIONS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderDiscussion}
        style={styles.discussionsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.discussionsContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#292929", // Même fond sombre que les autres pages
  },
  header: {
    backgroundColor: "#292929",
    paddingVertical: 8, // réduit l'épaisseur
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: "#3a3a3a",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  
  userInfo: {
    alignItems: "center",
  },
  userName: {
    fontSize: 14,
    color: "#8B4513", // Couleur terre pour l'utilisateur
    fontWeight: "400",
    opacity: 0.8,
  },
  discussionsList: {
    flex: 1,
  },
  discussionsContent: {
    paddingBottom: 20,
  },
  discussionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#3a3a3a",
    backgroundColor: "#292929",
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
  },
  avatar: {
    fontSize: 40,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#3a3a3a",
    textAlign: "center",
    lineHeight: 50,
    borderWidth: 2,
    borderColor: "#555",
  },
  unreadBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#8B4513",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#292929",
  },
  unreadText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  discussionContent: {
    flex: 1,
  },
  discussionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  timestamp: {
    fontSize: 12,
    color: "#888",
  },
  lastMessage: {
    fontSize: 14,
    color: "#ccc",
    lineHeight: 18,
  },
});
