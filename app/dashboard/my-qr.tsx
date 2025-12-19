import { Stack, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function UserQRCode() {
  const router = useRouter();

  // Replace this with your actual user identifier (e.g. from auth system)
  const userId = "user-12345";  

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
          <QRCode
            value={`user:${userId}`} // 👈 encodes the unique user ID
            size={220}
            color="#292929"
            backgroundColor="#fff"
          />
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
