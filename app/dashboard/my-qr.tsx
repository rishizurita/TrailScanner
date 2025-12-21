import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function UserQRCode() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
          alert("No token found, please login again");
          router.replace("/login");
          return;
        }

        const response = await fetch("http://192.168.1.11:3000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.ok) {
          const user = await response.json();
          setUserData(user);
        } else if (response.status === 404) {
          alert("User not found");
          router.replace("/login");
        } else {
          alert("Failed to load user data");
          router.replace("/login");
        }
      } catch (error) {
        alert("Error loading user data");
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };
    loadUserData();
  }, []);

  // Build QR payload string
  const qrPayload = userData
    ? `Name: ${userData.firstName} ${userData.lastName}|ID: ${userData.idNumber}|Birthday: ${userData.birthday}|Contact: ${userData.contact}`
    : "";

  // QuickChart URL
  const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(qrPayload)}&size=220&margin=2&ecLevel=H`;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>My QR Code</Text>
        <Text style={styles.subTitle}>Scan this code to identify me</Text>

        <View style={styles.qrBox}>
          {loading ? (
            <Text>Loading QR...</Text>
          ) : userData ? (
            <Image source={{ uri: qrUrl }} style={{ width: 220, height: 220 }} />
          ) : (
            <Text>Failed to load QR code</Text>
          )}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", paddingHorizontal: 20 },
  backButton: { position: "absolute", top: 40, left: 20, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#292929ff", borderRadius: 6 },
  backText: { fontSize: 16, color: "#fff", fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  subTitle: { fontSize: 16, marginBottom: 20, textAlign: "center", color: "#555" },
  qrBox: { marginTop: 20, alignItems: "center" },
});
