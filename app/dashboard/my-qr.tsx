import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function UserQRCode() {
  const router = useRouter();
  const [idNumber, setIdNumber] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const id = await AsyncStorage.getItem("idNumber");
      const name = await AsyncStorage.getItem("fullName");
      console.log("Loaded values:", id, name); // 👈 debug log
      setIdNumber(id);
      setFullName(name);
    };
    loadData();
  }, []);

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
          {idNumber && fullName ? (
            <QRCode
              value={`${idNumber},${fullName}`} // ✅ cleaner format for iPhone scanner
              size={220}
              color="#292929"
              backgroundColor="#fff"
            />
          ) : (
            <Text>Loading QR...</Text>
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
