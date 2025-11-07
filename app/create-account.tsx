import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function CreateAccountScreen() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    month: '',
    day: '',
    year: '',
    idNumber: '',
    contact: '',
    password: '',
  });

  const handleSignUp = () => {
    const { firstName, lastName, contact, password } = form;
    if (!firstName || !lastName || !contact || !password) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }
    Alert.alert('Success', 'Account created successfully!');
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Precise Back button */}
        <TouchableOpacity
            style={[styles.backButton, { width: 100, height: 40 }]} // you can resize here
            onPress={() => router.back()}
        >

          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>TrailScanner</Text>
        <Text style={styles.heading}>Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={form.firstName}
          onChangeText={(text) => setForm({ ...form, firstName: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={form.lastName}
          onChangeText={(text) => setForm({ ...form, lastName: text })}
        />

        <Text style={styles.label}>Birthday</Text>
        <View style={styles.birthdayRow}>
          <TextInput
            style={[styles.input, styles.birthdayInput]}
            placeholder="Month"
            value={form.month}
            onChangeText={(text) => setForm({ ...form, month: text })}
          />
          <TextInput
            style={[styles.input, styles.birthdayInput]}
            placeholder="Day"
            value={form.day}
            onChangeText={(text) => setForm({ ...form, day: text })}
          />
          <TextInput
            style={[styles.input, styles.birthdayInput]}
            placeholder="Year"
            value={form.year}
            onChangeText={(text) => setForm({ ...form, year: text })}
          />
        </View>

        <TextInput
          style={styles.input}
          placeholder="ID number"
          value={form.idNumber}
          onChangeText={(text) => setForm({ ...form, idNumber: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Email or Phone Number"
          value={form.contact}
          onChangeText={(text) => setForm({ ...form, contact: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={form.password}
          onChangeText={(text) => setForm({ ...form, password: text })}
        />

        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 24, // SafeAreaView handles status bar; keep modest top padding
  },
  backButton: {
    position: 'absolute',
    top: 8,   // safe inside SafeArea
    left: 16,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#292929ff',
    borderRadius: 8,
    zIndex: 10,          // ensure it’s above other content
    ...(Platform.OS === 'android' ? { elevation: 3 } : null),
  },
  backText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'serif',
    marginTop: 24,
    marginBottom: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    marginBottom: 12,
  },
  label: {
    fontWeight: '700',
    marginBottom: 8,
  },
  birthdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  birthdayInput: {
    flex: 1,
    marginRight: 8,
  },
  signUpButton: {
    backgroundColor: '#292929',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  signUpText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});