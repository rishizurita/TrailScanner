import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) {
      Alert.alert("Input Required", "Please enter your email or phone number.");
      return;
    }
    Alert.alert("Link Sent", `Recovery link sent to: ${input}`);
    // After sending, you can redirect back to login if you want:
    // router.push("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrailScanner</Text>

      <Text style={styles.heading}>Forgot Password?</Text>

      <Text style={styles.description}>
        Enter your email or phone number and we'll send you a link to get back
        into your account.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email or Phone Number"
        placeholderTextColor="#777"
        value={input}
        onChangeText={setInput}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "600",
    textAlign: "center",
    fontFamily: "serif",
    marginBottom: 40,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    textAlign: "center",
    fontSize: 14,
    color: "#333",
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backButton: {
    backgroundColor: "#292929ff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  sendButton: {
    backgroundColor: "#292929ff",
    paddingVertical: 10,
    paddingHorizontal: 60,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
  },
});