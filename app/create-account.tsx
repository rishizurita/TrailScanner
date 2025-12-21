import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CreateAccountScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    month: "",
    day: "",
    year: "",
    idNumber: "",
    contact: "",
    password: "",
  });

  const handleSignUp = async () => {
    const { firstName, lastName, month, day, year, idNumber, contact, password } = form;

    if (!firstName || !lastName || !contact || !password) {
      Alert.alert("Missing Information", "Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          birthday: `${month}-${day}-${year}`,
          idNumber: idNumber.trim(),
          contact,
          password,
        }),
      });

      const data = await response.json();

      if (data.token) {
        // ✅ store token, idNumber, and fullName for later QR code use
        await AsyncStorage.setItem("token", data.token);
        await AsyncStorage.setItem("idNumber", idNumber.trim());
        await AsyncStorage.setItem("fullName", `${firstName} ${lastName}`);

        Alert.alert("Success", "Account created successfully!");
        router.replace("/login"); // go to login instead of auto-login
      } else {
        Alert.alert("Error", data.error || "Signup failed");
      }
    } catch {
      Alert.alert("Error", "Could not connect to server");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>TrailScanner</Text>
        <Text style={styles.heading}>Create Account</Text>

        <TextInput style={styles.input} placeholder="First Name" value={form.firstName} onChangeText={(text) => setForm({ ...form, firstName: text })} />
        <TextInput style={styles.input} placeholder="Last Name" value={form.lastName} onChangeText={(text) => setForm({ ...form, lastName: text })} />

        <Text style={styles.label}>Birthday</Text>
        <View style={styles.birthdayRow}>
          <TextInput style={[styles.input, styles.birthdayInput]} placeholder="Month" value={form.month} onChangeText={(text) => setForm({ ...form, month: text })} />
          <TextInput style={[styles.input, styles.birthdayInput]} placeholder="Day" value={form.day} onChangeText={(text) => setForm({ ...form, day: text })} />
          <TextInput style={[styles.input, styles.birthdayInput]} placeholder="Year" value={form.year} onChangeText={(text) => setForm({ ...form, year: text })} />
        </View>

        <TextInput style={styles.input} placeholder="ID number" value={form.idNumber} onChangeText={(text) => setForm({ ...form, idNumber: text })} />
        <TextInput style={styles.input} placeholder="Email or Phone Number" value={form.contact} onChangeText={(text) => setForm({ ...form, contact: text })} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={form.password} onChangeText={(text) => setForm({ ...form, password: text })} />

        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 24, paddingTop: 24 },
  title: { fontSize: 32, fontWeight: "600", textAlign: "center", fontFamily: "serif", marginTop: 24, marginBottom: 24 },
  heading: { fontSize: 20, fontWeight: "700", textAlign: "center", marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#000", borderRadius: 6, padding: 12, fontSize: 14, marginBottom: 12 },
  label: { fontWeight: "700", marginBottom: 8 },
  birthdayRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  birthdayInput: { flex: 1, marginRight: 8 },
  signUpButton: { backgroundColor: "#292929", paddingVertical: 12, borderRadius: 8, marginTop: 8 },
  signUpText: { color: "#fff", fontSize: 16, textAlign: "center" },
});
