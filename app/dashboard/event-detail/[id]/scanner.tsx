// app/dashboard/event-detail/[id]/scanner.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Camera, CameraView } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Text, View } from "react-native";

export default function Scanner() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleScan = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);

    // ✅ Clean data: remove newlines and trim spaces
    const cleanData = (data || "").replace(/\n/g, "").trim();
    console.log("Scanned raw:", cleanData);

    // ✅ Expect QR format: "Name: John Doe|ID: 12345|Birthday: ...|Contact: ..."
    const parts = cleanData.split("|");
    const parsed: Record<string, string> = {};

    parts.forEach((p) => {
      const [key, value] = p.split(":").map((s) => (s ? s.trim() : ""));
      if (key && value) parsed[key] = value;
    });

    if (!parsed["Name"]) {
      Alert.alert("Invalid QR", "QR must include 'Name: ...'");
      router.back();
      return;
    }

    const userName = parsed["Name"];

    try {
      const token = await AsyncStorage.getItem("token");
      const response = await fetch(
        `http://192.168.1.11:3000/events/${id}/add-member`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          // ✅ Only send the name string
          body: JSON.stringify({ member: userName }),
        }
      );
      const result = await response.json();
      if (result.error) {
        Alert.alert("Error", result.error);
      } else {
        Alert.alert("Success", `Added ${userName}`);
      }
    } catch (err) {
      Alert.alert("Error", "Could not add member");
    }

    router.back(); // ✅ return to EventDetail
  };

  if (hasPermission === null) return <Text>Requesting camera permission…</Text>;
  if (hasPermission === false) return <Text>No access to camera</Text>;

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        onBarcodeScanned={({ data }) => handleScan({ data })}
      />
    </View>
  );
}
