import AsyncStorage from "@react-native-async-storage/async-storage";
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
  const [idNumber, setIdNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idNumber, password }),
      });
      const data = await response.json();

      if (data.token) {
        await AsyncStorage.setItem("token", data.token);
        await AsyncStorage.setItem("idNumber", data.user.idNumber);
        await AsyncStorage.setItem("fullName", `${data.user.firstName} ${data.user.lastName}`);
        router.replace("/dashboard"); // ✅ redirect after login
      } else {
        alert(data.error || "Login failed");
      }
    } catch (err) {
      alert("Could not connect to server");
    } finally {
      setLoading(false);
    }
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);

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
              value={idNumber} // ✅ bound to state
              onChangeText={(text) => setIdNumber(text)} // ✅ updates state
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#888"
              secureTextEntry
              value={password} // ✅ bound to state
              onChangeText={(text) => setPassword(text)} // ✅ updates state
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