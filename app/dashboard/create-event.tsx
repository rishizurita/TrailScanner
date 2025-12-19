import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CreateEvent() {
  const router = useRouter();

  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventPlace, setEventPlace] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!eventName || !eventDate || !eventPlace) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        router.replace("/login");
        return;
      }
      const response = await fetch("http://localhost:3000/events/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: eventName, date: eventDate, place: eventPlace }),
      });
      const data = await response.json();
      if (data.error) {
        Alert.alert("Error", data.error);
      } else {
        Alert.alert("Success", "Event created successfully!");
        router.push("/dashboard/event-history");
      }
    } catch (err) {
      Alert.alert("Error", "Could not create event");
    } finally {
      setLoading(false);
    }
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

        <TouchableOpacity style={styles.button} onPress={handleCreate} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? "Saving..." : "Save Event"}</Text>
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
