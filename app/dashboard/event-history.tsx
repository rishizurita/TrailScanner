import { Stack, useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useEvents } from "../context/EventContext";

export default function EventHistory() {
  const router = useRouter();
  const { createdEvents } = useEvents();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Event History</Text>

        <ScrollView style={styles.scrollBox} contentContainerStyle={{ paddingBottom: 40 }}>
          <Text style={styles.sectionTitle}>Your Created Events</Text>
          {createdEvents.length === 0 ? (
            <Text style={styles.emptyText}>No events created yet.</Text>
          ) : (
            createdEvents.map((event) => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventBox}
                onPress={() => router.push(`/dashboard/event-detail/${event.id}`)} // ✅ fixed for dashboard folder
              >
                <Text style={styles.eventName}>{event.name}</Text>
                <Text style={styles.eventDetails}>
                  {event.date} • {event.place}
                </Text>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20, paddingTop: 80 },
  backButton: { position: "absolute", top: 40, left: 20, padding: 8, backgroundColor: "#292929ff", borderRadius: 6 },
  backText: { color: "#fff", fontWeight: "600" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginTop: 20, marginBottom: 10 },
  scrollBox: { flex: 1 },
  eventBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
  },
  eventName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  eventDetails: { fontSize: 14, color: "#555" },
  emptyText: { fontSize: 14, color: "#888", fontStyle: "italic" },
});
