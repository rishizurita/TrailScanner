import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function UserDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    setLoading(true);
    // Simulate a short delay before redirecting
    setTimeout(() => {
      setLoading(false);
      router.replace("/login");
    }, 2000); // 2 seconds
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <Text style={styles.title}>TrailScanner</Text>
        <Text style={styles.subTitle}>Dashboard</Text>

        {/* Show loading indicator if logging out */}
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#292929ff" />
            <Text style={styles.loadingText}>Logging out...</Text>
          </View>
        ) : (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/dashboard/profile")}
            >
              <Text style={styles.buttonText}>My Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/dashboard/create-event")}
            >
              <Text style={styles.buttonText}>Create Event</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/dashboard/event-history")}
            >
              <Text style={styles.buttonText}>Events History</Text>
            </TouchableOpacity>

            {/* ✅ New button for My QR Code */}
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/dashboard/my-qr")}
            >
              <Text style={styles.buttonText}>My QR Code</Text>
            </TouchableOpacity>

            {/* ✅ New button for Scan QR Code */}
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/dashboard/scan-qr")}
            >
              <Text style={styles.buttonText}>Scan QR Code</Text>
            </TouchableOpacity>

            {/* Logout button */}
            <TouchableOpacity
              style={[styles.button, styles.logoutButton]}
              onPress={handleLogout}
            >
              <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  // Text
  title: {
    fontSize: 32,
    fontWeight: "bold",
    fontFamily: "serif",
    marginBottom: 10,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },

  // Buttons
  button: {
    width: "100%",
    height: 40,
    backgroundColor: "#292929ff",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    marginVertical: 10,
  },
  logoutButton: {
    backgroundColor: "#b22222", // red for logout
  },

  // Loading
  loadingBox: {
    alignItems: "center",
    marginTop: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#292929",
  },
});
