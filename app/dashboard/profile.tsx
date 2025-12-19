import { Stack, useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MyProfile() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>My Profile</Text>

        {/* Profile photo placeholder */}
        <TouchableOpacity style={styles.photoContainer}>
          <Image source={{ uri: "https://via.placeholder.com/120" }} style={styles.photo} />
          <Text style={styles.uploadText}>Upload Photo</Text>
        </TouchableOpacity>

        {/* Centered profile info */}
        <Text style={styles.infoText}>Name: John Doe</Text>
        <Text style={styles.infoText}>Birthdate: January 1, 2000</Text>
        <Text style={styles.infoText}>Gender: Male</Text>
        <Text style={styles.infoText}>ID Number: 2025-12345</Text>
        <Text style={styles.infoText}>Course: BS Computer Science</Text>
        <Text style={styles.infoText}>Year: 4th Year</Text>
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

  // Navigation
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#292929ff",
    borderRadius: 6,
  },
  backText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },

  // Title
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "serif",
  },

  // Photo
  photoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#ddd",
    marginBottom: 8,
  },
  uploadText: {
    fontSize: 14,
    color: "#292929",
    textDecorationLine: "underline",
  },

  // Info
  infoText: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: "center",
    color: "#333",
    fontWeight: "500",
  },
});

