import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface User {
  firstName: string;
  lastName: string;
  birthday: string;
  idNumber: string;
  contact: string;
}

export default function MyProfile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
          router.replace("/login");
          return;
        }
        const response = await fetch("http://localhost:3000/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (data.error) {
          Alert.alert("Error", data.error);
        } else {
          setUser(data);
        }
      } catch (err) {
        Alert.alert("Error", "Could not fetch profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
        {user && (
          <>
            <Text style={styles.infoText}>Name: {user.firstName} {user.lastName}</Text>
            <Text style={styles.infoText}>Birthdate: {user.birthday}</Text>
            <Text style={styles.infoText}>ID Number: {user.idNumber}</Text>
            <Text style={styles.infoText}>Contact: {user.contact}</Text>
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

