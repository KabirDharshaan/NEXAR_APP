

import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";

export default function Manager_Login() {
  return (
    <LinearGradient colors={["#0f4c75", "#00b4d8"]} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.box}>
          <Text style={styles.title}>Manager Login</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#e0e0e0"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#e0e0e0"
            secureTextEntry
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <Link href="/pages/Home" asChild>
            <TouchableOpacity>
              <Text style={styles.back}>← Back to Home</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  safe: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    width: "85%",
    backgroundColor: "rgba(255,255,255,0.18)",
    padding: 24,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    color: "#fff",
  },

  button: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    textAlign: "center",
    color: "#0f4c75",
    fontWeight: "700",
    fontSize: 16,
  },

  back: {
    marginTop: 16,
    color: "#fff",
    textAlign: "center",
    opacity: 0.9,
    fontSize: 16,
  },
});
