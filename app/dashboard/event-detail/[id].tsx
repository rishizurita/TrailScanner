import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Event {
  name: string;
  date: string;
  place: string;
  members: string[]; // ✅ just strings now
}

export default function EventDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEvent = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        router.replace("/login");
        return;
      }
      const response = await fetch(`http://192.168.1.11:3000/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.error) {
        Alert.alert("Error", data.error);
      } else {
        setEvent(data);
      }
    } catch {
      Alert.alert("Error", "Could not fetch event");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchEvent();
    }, [id])
  );

  useEffect(() => {
    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!event) return <Text>Event not found.</Text>;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <Text style={styles.title}>{event.name}</Text>
        <Text style={styles.detail}>📅 {event.date}</Text>
        <Text style={styles.detail}>📍 {event.place}</Text>

        <Text style={styles.sectionTitle}>Members Attended:</Text>
        {event.members.length === 0 ? (
          <Text style={styles.emptyText}>No members yet.</Text>
        ) : (
          <FlatList
            data={event.members}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <Text style={styles.member}>
                {index + 1}. {item}
              </Text>
            )}
            style={{ flexGrow: 0 }}
          />
        )}

        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push(`/dashboard/event-detail/${id}/scanner`)}
        >
          <Text style={styles.scanText}>Scan Attendee QR Code</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 80 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  detail: { fontSize: 16, marginBottom: 10, textAlign: "center" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
  },
  member: {
    fontSize: 16,
    marginBottom: 6,
    textAlign: "left", // ✅ left aligned
    color: "#333",
  },
  emptyText: {
    fontSize: 14,
    color: "#888",
    fontStyle: "italic",
    textAlign: "center",
  },
  scanButton: {
    marginTop: 20,
    backgroundColor: "#292929ff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  scanText: { color: "#fff", fontWeight: "600" },
});
