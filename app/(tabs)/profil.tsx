import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfilePage() {
  const images = Array.from({ length: 12 }).map((_, i) => ({
    id: i.toString(),
    uri: `https://picsum.photos/200?random=${i}`,
  }));

  return (
    <ScrollView style={styles.container}>
      {/* Nom d'utilisateur en haut */}
      <Text style={styles.username}>arthur_wine</Text>

      {/* Bloc photo + stats */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://picsum.photos/200" }}
          style={styles.avatar}
        />
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Bouteilles</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>200</Text>
            <Text style={styles.statLabel}>Abonnés</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Abonnements</Text>
          </View>
        </View>
      </View>

      {/* Boutons */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Modifier profil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Partager profil</Text>
        </TouchableOpacity>
      </View>

      {/* Galerie */}
      <View style={styles.gallery}>
        {images.map((item) => (
          <Image key={item.id} source={{ uri: item.uri }} style={styles.galleryItem} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1c1c1c" },

  username: {
    fontSize: 20,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginTop: 60,
    marginBottom: 20,
    color: "#fff",
    marginLeft: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 20,
    backgroundColor: "lightgray",
  },
  stats: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
  },
  statItem: { alignItems: "center" },
  statNumber: { fontSize: 20, fontWeight: "bold", color: "white" },
  statLabel: { fontSize: 14, color: "white" },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#6A0DAD",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: { color: "white", fontWeight: "600" },

  gallery: {
    flexDirection: "row",      // 👈 aligne horizontalement
    flexWrap: "wrap",          // 👈 retour à la ligne
    justifyContent: "space-between",
    padding: 10,
  },
  galleryItem: {
    width: "32%",              // 👈 3 colonnes
    aspectRatio: 1,            // 👈 carré
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "lightgray",
  },
});
