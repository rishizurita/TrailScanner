import { Stack, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null); // ✅ fixed type

  const handleSignIn = () => {
    if (loading) return;
    setLoading(true);

    // Simulate sign-in
    timerRef.current = setTimeout(() => {
      setLoading(false);
      router.replace("/dashboard"); // ✅ ensure this matches your folder structure
    }, 1500);
  };

  // Cleanup timer to avoid memory leaks
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        <Text style={styles.title}>TrailScanner</Text>
        <Text style={styles.subTitle}>Sign in</Text>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#292929ff" />
            <Text style={styles.loadingText}>Signing in...</Text>
          </View>
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder="ID number"
              placeholderTextColor="#888"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#888"
              secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleSignIn}>
              <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push("/create-account")}
            >
              <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ paddingVertical: 8 }}
              onPress={() => router.push("/forgot-password")}
            >
              <Text style={styles.link}>Forgot password?</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    fontFamily: "serif",
    textAlign: "center",
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 40,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  button: {
    width: "100%",
    height: 40,
    backgroundColor: "#292929ff",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  link: {
    color: "#000",
    fontSize: 16,
    marginVertical: 10,
    textDecorationLine: "underline",
  },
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
