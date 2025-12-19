import { BarCodeScanner } from "expo-barcode-scanner";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useEvents } from "../../context/EventContext"; // adjust path if needed

export default function EventDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { createdEvents, addMember } = useEvents();
  const event = createdEvents.find((ev) => ev.id === Number(id));

  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanning, setScanning] = useState(false);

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

  const handleScan = ({ data }: { data: string }) => {
    if (data.startsWith("user:")) {
      const userName = data.replace("user:", "");
      addMember(Number(id), userName);
      setScanning(false); // close scanner after successful scan
    }
  };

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
