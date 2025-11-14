


import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <LinearGradient colors={["#0f4c75", "#00b4d8"]} style={styles.gradient}>
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={[
            styles.innerContainer,
            isMobile ? styles.innerMobile : styles.innerDesktop,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* LEFT SECTION */}
          <View style={[styles.leftContainer, isMobile && styles.leftMobile]}>
            <Text style={[styles.heading, isMobile && styles.headingMobile]}>
              Empowering People.{"\n"}Elevating Work.
            </Text>

            <Text style={[styles.subtext, isMobile && styles.subtextMobile]}>
              NEXAR — The Intelligent HR Suite for Modern Workplaces. Transform
              your workforce management with enterprise-grade tools trusted by
              Fortune 500 companies.
            </Text>

            {/* LOGIN BUTTONS */}
            <View style={[styles.buttonRow, isMobile && styles.buttonRowMobile]}>
              
              {/* Manager Login */}
              <TouchableOpacity
                style={[styles.managerBtn, isMobile && styles.managerBtnMobile]}
                onPress={() => navigation.navigate("Manager")}
              >
                <Text style={styles.managerBtnText}>Manager Login</Text>
              </TouchableOpacity>

              {/* Employee Login */}
              <TouchableOpacity
                style={[styles.employeeBtn, isMobile && styles.employeeBtnMobile]}
                onPress={() => navigation.navigate("Employee")}
              >
                <Text style={styles.employeeBtnText}>Employee Login</Text>
              </TouchableOpacity>
            </View>

            {/* STATISTICS */}
            <View style={[styles.statsRow, isMobile && styles.statsRowMobile]}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>500+</Text>
                <Text style={styles.statLabel}>Companies</Text>
              </View>

              <View style={styles.statItem}>
                <Text style={styles.statNumber}>50K+</Text>
                <Text style={styles.statLabel}>Employees</Text>
              </View>

              <View style={styles.statItem}>
                <Text style={styles.statNumber}>99.9%</Text>
                <Text style={styles.statLabel}>Uptime</Text>
              </View>
            </View>
          </View>

          {/* RIGHT SECTION */}
          <View style={[styles.rightContainer, isMobile && styles.rightMobile]}>
            <View style={[styles.card, isMobile && styles.cardMobile]}>
              <View style={styles.featureBox}>
                <Text style={styles.icon}>👥</Text>
                <Text style={styles.featureTitle}>Workforce Management</Text>
                <Text style={styles.featureDesc}>Complete employee lifecycle</Text>
              </View>

              <View style={styles.featureBox}>
                <Text style={styles.icon}>📈</Text>
                <Text style={styles.featureTitle}>Analytics</Text>
                <Text style={styles.featureDesc}>Real-time insights</Text>
              </View>

              <View style={styles.featureBox}>
                <Text style={styles.icon}>🔒</Text>
                <Text style={styles.featureTitle}>Security</Text>
                <Text style={styles.featureDesc}>Enterprise-grade protection</Text>
              </View>

              <View style={styles.featureBox}>
                <Text style={styles.icon}>🏢</Text>
                <Text style={styles.featureTitle}>Multi-tenant</Text>
                <Text style={styles.featureDesc}>Scalable architecture</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },

  innerContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  innerDesktop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  innerMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "flex-start",
    rowGap: 24,
  },

  /* LEFT */
  leftContainer: {
    width: "48%",
  },
  leftMobile: {
    width: "100%",
    marginBottom: 12,
  },

  heading: {
    fontSize: 34,
    fontWeight: "700",
    color: "#fff",
    lineHeight: 42,
  },
  headingMobile: {
    fontSize: 26,
    lineHeight: 34,
    textAlign: "left",
  },

  subtext: {
    marginTop: 14,
    fontSize: 16,
    color: "#fff",
    opacity: 0.95,
    lineHeight: 22,
    width: "95%",
  },
  subtextMobile: {
    width: "100%",
    fontSize: 15,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 24,
  },
  buttonRowMobile: {
    justifyContent: "flex-start",
  },

  managerBtn: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 10,
    marginRight: 14,
  },

  managerBtnText: {
    color: "#0f4c75",
    fontWeight: "700",
    fontSize: 16,
  },

  employeeBtn: {
    borderWidth: 2,
    borderColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 10,
  },
  employeeBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  statsRow: {
    flexDirection: "row",
    marginTop: 28,
    justifyContent: "flex-start",
  },
  statsRowMobile: {
    justifyContent: "space-between",
    marginTop: 20,
  },
  statItem: {
    marginRight: 36,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
  },
  statLabel: {
    fontSize: 13,
    color: "#fff",
    opacity: 0.9,
    marginTop: 4,
  },

  /* RIGHT */
  rightContainer: {
    width: "48%",
    alignItems: "center",
    justifyContent: "center",
  },
  rightMobile: {
    width: "100%",
  },

  card: {
    width: 340,
    backgroundColor: "rgba(255,255,255,0.22)",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  cardMobile: {
    width: "100%",
    paddingHorizontal: 14,
  },

  featureBox: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 12,
  },

  icon: {
    fontSize: 26,
    marginBottom: 6,
    color: "#fff",
  },

  featureTitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },

  featureDesc: {
    color: "#fff",
    opacity: 0.9,
    fontSize: 12,
    marginTop: 4,
  },
});
