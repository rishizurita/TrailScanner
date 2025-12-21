import { BarCodeScanner } from "expo-barcode-scanner";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ScanQR() {
  const router = useRouter();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    const getBarCodeScannerPermissions = async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    };

    getBarCodeScannerPermissions();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    try {
      const parts = data.split('|');
      const user: any = {};
      parts.forEach(part => {
        const [key, value] = part.split(': ');
        if (key && value) {
          if (key === 'Name') {
            const nameParts = value.split(' ');
            user.firstName = nameParts[0];
            user.lastName = nameParts.slice(1).join(' ');
          } else {
            user[key.toLowerCase()] = value;
          }
        }
      });
      Alert.alert(
        "User Information",
        `Name: ${user.firstName} ${user.lastName}`,
        [{ text: "OK", onPress: () => setScanned(false) }]
      );
    } catch (error) {
      Alert.alert("Invalid QR Code", "The scanned QR code is not valid.");
      setScanned(false);
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Scan QR Code</Text>
        <Text style={styles.subTitle}>Point your camera at a QR code</Text>

        <View style={styles.scannerContainer}>
          <BarCodeScanner
            onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.overlay}>
            <View style={styles.scanArea} />
          </View>
        </View>

        {scanned && (
          <TouchableOpacity style={styles.scanAgainButton} onPress={() => setScanned(false)}>
            <Text style={styles.scanAgainText}>Tap to Scan Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backButton: { position: "absolute", top: 40, left: 20, zIndex: 1, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#292929ff", borderRadius: 6 },
  backText: { fontSize: 16, color: "#fff", fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "bold", marginTop: 60, marginBottom: 10, textAlign: "center" },
  subTitle: { fontSize: 16, marginBottom: 20, textAlign: "center", color: "#555" },
  scannerContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: "center", alignItems: "center" },
  scanArea: { width: 250, height: 250, borderWidth: 2, borderColor: "#fff", backgroundColor: "transparent" },
  scanAgainButton: { position: "absolute", bottom: 50, alignSelf: "center", paddingVertical: 12, paddingHorizontal: 20, backgroundColor: "#292929ff", borderRadius: 6 },
  scanAgainText: { fontSize: 16, color: "#fff", fontWeight: "600" },
});