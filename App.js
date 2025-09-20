// App.js
import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const App = () => {
  const [selectedMenu, setSelectedMenu] = useState("All");

  return (
    <ScrollView style={styles.container}>
      {/* Header with background image */}
      <ImageBackground
        source={{ uri: "https://picsum.photos/800/400?random=1" }}
        style={styles.header}
      >
        <Text style={styles.headerText}>My Music</Text>
      </ImageBackground>

      {/* Menu Tabs */}
      <View style={styles.menuRow}>
        {["All", "Podcasts", "Audiobooks"].map((item) => (
          <TouchableOpacity key={item} onPress={() => setSelectedMenu(item)}>
            <Text
              style={[
                styles.menuItem,
                selectedMenu === item && styles.menuItemActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recently Played Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recently Played</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {["Blinding Lights", "Levitating", "Peaches"].map((song, idx) => (
            <TouchableOpacity key={song} style={styles.card}>
              <Image
                source={{ uri: `https://picsum.photos/200/200?random=${idx+2}` }}
                style={styles.albumArt}
              />
              <Text style={styles.songTitle}>{song}</Text>
              <Text style={styles.artist}>Artist {idx + 1}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Playlists Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Playlists</Text>
        {["Chill Vibes", "Workout Mix", "Top Hits"].map((playlist, idx) => (
          <TouchableOpacity key={playlist} style={styles.playlistRow}>
            <Image
              source={{ uri: `https://picsum.photos/100/100?random=${idx+10}` }}
              style={styles.playlistImage}
            />
            <View>
              <Text style={styles.songTitle}>{playlist}</Text>
              <Text style={styles.artist}>{10 + idx * 5} songs</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

// Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  menuRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#f5f5f5",
  },
  menuItem: {
    fontSize: 16,
    color: "gray",
  },
  menuItemActive: {
    color: "#000",
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderBottomColor: "#000",
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },
  card: {
    marginRight: 16,
    width: 140,
  },
  albumArt: {
    width: 140,
    height: 140,
    borderRadius: 8,
  },
  songTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5,
  },
  artist: {
    fontSize: 12,
    color: "gray",
  },
  playlistRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  playlistImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
});

export default App;
