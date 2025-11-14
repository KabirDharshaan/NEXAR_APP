
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";

export default function Employee_Login() {
  // State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Animations
  const titleAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(formAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(buttonAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={["#0f4c75", "#00b4d8"]} style={styles.container}>
      <SafeAreaView style={styles.safe}>

        <View style={styles.box}>

          {/* Title Animation */}
          <Animated.View
            style={{
              opacity: titleAnim,
              transform: [
                {
                  translateY: titleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            }}
          >
            <Text style={styles.title}>Employee Login</Text>
          </Animated.View>

          {/* Form Animation */}
          <Animated.View style={{ opacity: formAnim }}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#e0e0e0"
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#e0e0e0"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </Animated.View>

          {/* Button Animation */}
          <Animated.View
            style={{
              opacity: buttonAnim,
              transform: [
                {
                  translateY: buttonAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            }}
          >
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Back Button */}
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

// -----------------------------------------------------
// STYLES (exact same UI theme as Manager Login)
// -----------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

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
