import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useEvents } from "../context/EventContext";

export default function CreateEvent() {
  const router = useRouter();
  const { addEvent } = useEvents();

  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventPlace, setEventPlace] = useState("");
  const [error, setError] = useState("");

  const handleCreate = () => {
    if (!eventName || !eventDate || !eventPlace) {
      setError("⚠️ Please fill in all fields before saving.");
      return;
    }

    setError("");
    // ✅ only pass name, date, place
    addEvent({ name: eventName, date: eventDate, place: eventPlace });
    router.push("/dashboard/event-history");
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <Text style={styles.title}>Create Event</Text>

        <TextInput
          style={styles.input}
          placeholder="Event Name"
          value={eventName}
          onChangeText={setEventName}
        />
        <TextInput
          style={styles.input}
          placeholder="Event Date"
          value={eventDate}
          onChangeText={setEventDate}
        />
        <TextInput
          style={styles.input}
          placeholder="Event Place"
          value={eventPlace}
          onChangeText={setEventPlace}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleCreate}>
          <Text style={styles.buttonText}>Save Event</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center", alignItems: "center", paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center", fontFamily: "serif" },
  input: { width: "100%", height: 40, borderColor: "#000", borderWidth: 1, borderRadius: 4, marginBottom: 15, paddingHorizontal: 10 },
  button: { width: "100%", height: 40, backgroundColor: "#292929ff", justifyContent: "center", alignItems: "center", borderRadius: 4, marginVertical: 10 },
  buttonText: { color: "#fff", fontWeight: "600" },
  backButton: { position: "absolute", top: 40, left: 20, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#292929ff", borderRadius: 6 },
  backText: { fontSize: 16, color: "#fff", fontWeight: "600" },
  errorText: { color: "red", marginBottom: 10, fontSize: 14, textAlign: "center" },
});
