import AsyncStorage from "@react-native-async-storage/async-storage";
import { BarCodeScanner } from "expo-barcode-scanner";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Event {
  name: string;
  date: string;
  place: string;
  members: string[];
}

export default function EventDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
          router.replace("/login");
          return;
        }
        const response = await fetch(`http://localhost:3000/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (data.error) {
          Alert.alert("Error", data.error);
        } else {
          setEvent(data);
        }
      } catch (err) {
        Alert.alert("Error", "Could not fetch event");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  // Request camera permission only when button is pressed
  const requestCamera = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    if (status === "granted") {
      setHasPermission(true);
      setScanning(true);
    } else {
      setHasPermission(false);
    }
  };

  const handleScan = async ({ data }: { data: string }) => {
    if (data.startsWith("user:")) {
      const userName = data.replace("user:", "");
      // Add member to event
      try {
        const token = await AsyncStorage.getItem("token");
        const response = await fetch(`http://localhost:3000/events/${id}/add-member`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ member: userName }),
        });
        const result = await response.json();
        if (result.error) {
          Alert.alert("Error", result.error);
        } else {
          setEvent(result.event);
        }
      } catch (err) {
        Alert.alert("Error", "Could not add member");
      }
      setScanning(false);
    }
  };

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
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Event details */}
        <Text style={styles.title}>{event.name}</Text>
        <Text style={styles.detail}>📅 {event.date}</Text>
        <Text style={styles.detail}>📍 {event.place}</Text>

        {/* Members list */}
        <Text style={styles.sectionTitle}>Members Attended:</Text>
        {event.members.length === 0 ? (
          <Text style={styles.emptyText}>No members yet.</Text>
        ) : (
          event.members.map((m, idx) => (
            <Text key={idx} style={styles.member}>{m}</Text>
          ))
        )}

        {/* Scan button */}
        <TouchableOpacity style={styles.scanButton} onPress={requestCamera}>
          <Text style={styles.scanText}>Scan Attendee QR Code</Text>
        </TouchableOpacity>

        {/* Scanner view */}
        {scanning && hasPermission && (
          <>
            <BarCodeScanner
              onBarCodeScanned={handleScan}
              style={{ width: 300, height: 300, marginTop: 20 }}
            />
            <TouchableOpacity style={styles.closeButton} onPress={() => setScanning(false)}>
              <Text style={styles.closeText}>Close Scanner</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Permission denied message */}
        {hasPermission === false && (
          <Text style={{ color: "red", marginTop: 10 }}>
            Camera permission denied.
          </Text>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20, paddingTop: 80 },
  backButton: { position: "absolute", top: 40, left: 20, padding: 8, backgroundColor: "#292929ff", borderRadius: 6 },
  backText: { color: "#fff", fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  detail: { fontSize: 16, marginBottom: 10, textAlign: "center" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginTop: 20, marginBottom: 10 },
  member: { fontSize: 16, marginBottom: 6, textAlign: "center", color: "#333" },
  emptyText: { fontSize: 14, color: "#888", fontStyle: "italic", textAlign: "center" },
  scanButton: { marginTop: 20, backgroundColor: "#292929ff", padding: 12, borderRadius: 6, alignItems: "center" },
  scanText: { color: "#fff", fontWeight: "600" },
  closeButton: { marginTop: 10, backgroundColor: "#ccc", padding: 10, borderRadius: 6, alignItems: "center" },
  closeText: { color: "#000", fontWeight: "600" },
});
