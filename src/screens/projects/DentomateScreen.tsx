import React from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  Pressable,
  StyleSheet,
  StatusBar,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MotiView } from "moti";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const IMAGE_WIDTH = SCREEN_WIDTH - 48;

const COLORS = {
  bg: "#070709",
  cardBg: "#111113",
  cardBgAlt: "#0d0d0f",
  border: "#1e1e22",
  emerald: "#10b981",
  emeraldDim: "#059669",
  emeraldBg: "rgba(16, 185, 129, 0.08)",
  textPrimary: "#e4e4e7",
  textSecondary: "#a1a1aa",
  textMuted: "#52525b",
  textDim: "#3f3f46",
};

// Import local images
const DentomateDashboard = require("@/assets/DentomateDashboard.jpg");
const DentomatePatientsList = require("@/assets/DentomatePatientsList.jpg");
const DentomateAddPatient = require("@/assets/DentomateAddPatient.jpg");
const DentomateNavigationMenu = require("@/assets/DentomateNavigationMenu.jpg");

const screenshots = [
  { source: DentomateDashboard, label: "Dashboard" },
  { source: DentomatePatientsList, label: "Patients List" },
  { source: DentomateAddPatient, label: "Add Patient" },
  { source: DentomateNavigationMenu, label: "Navigation Menu" },
];

const highlights = [
  {
    icon: "medical-outline" as const,
    title: "Patient Management",
    desc: "Manage appointments, visit history, and medical reports from a centralized dashboard.",
  },
  {
    icon: "swap-horizontal-outline" as const,
    title: "Platform Migration",
    desc: "Initially built with .NET MAUI, later migrated to React Native for improved performance and UI flexibility.",
  },
  {
    icon: "analytics-outline" as const,
    title: "Real-time Dashboard",
    desc: "Centralized dashboard providing real-time access to patient data, reducing manual record-keeping.",
  },
  {
    icon: "cloud-outline" as const,
    title: "REST API Integration",
    desc: "Integrated backend REST APIs to synchronize appointment schedules, patient records, and medical reports.",
  },
  {
    icon: "phone-portrait-outline" as const,
    title: "Cross-platform",
    desc: "Responsive UI/UX ensuring smooth navigation and consistent performance across Android and iOS.",
  },
];

const techStack = [".NET MAUI", "React Native", "REST API"];

export const DentomateScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* ── HEADER BAR ────────────────────── */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color={COLORS.textPrimary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerIndex}>01 / Project</Text>
        </View>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── TITLE BLOCK ─────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500 }}
          style={styles.section}
        >
          <Text style={styles.projectTitle}>Dentomate AI</Text>
          <Text style={styles.projectSubtitle}>
            Patient Management System
          </Text>
          <View style={styles.typeBadge}>
            <Ionicons
              name="phone-portrait-outline"
              size={11}
              color={COLORS.emerald}
            />
            <Text style={styles.typeBadgeText}>Mobile App</Text>
          </View>
        </MotiView>

        {/* ── DESCRIPTION ─────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500, delay: 100 }}
          style={styles.section}
        >
          <Text style={styles.description}>
            A cross-platform patient management mobile app enabling doctors to
            manage patient appointments, visit history, and medical reports
            efficiently. Initially built with{" "}
            <Text style={styles.highlight}>.NET MAUI</Text>, later upgraded and
            migrated to <Text style={styles.highlight}>React Native</Text> to
            improve performance, scalability, and UI flexibility.
          </Text>
        </MotiView>

        {/* ── TECH STACK ──────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500, delay: 200 }}
          style={styles.section}
        >
          <Text style={styles.sectionLabel}>TECH STACK</Text>
          <View style={styles.techRow}>
            {techStack.map((tech) => (
              <View key={tech} style={styles.techPill}>
                <Text style={styles.techPillText}>{tech}</Text>
              </View>
            ))}
          </View>
        </MotiView>

        {/* ── SCREENSHOTS ─────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500, delay: 300 }}
          style={styles.section}
        >
          <Text style={styles.sectionLabel}>SCREENSHOTS</Text>
          {screenshots.map((shot, index) => (
            <MotiView
              key={shot.label}
              from={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "timing",
                duration: 400,
                delay: 400 + index * 120,
              }}
            >
              <View style={styles.screenshotCard}>
                <Image
                  source={shot.source}
                  style={styles.screenshotImage}
                  resizeMode="contain"
                />
                <View style={styles.screenshotLabelRow}>
                  <View style={styles.screenshotDot} />
                  <Text style={styles.screenshotLabel}>{shot.label}</Text>
                </View>
              </View>
            </MotiView>
          ))}
        </MotiView>

        {/* ── KEY HIGHLIGHTS ──────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500, delay: 500 }}
          style={styles.section}
        >
          <Text style={styles.sectionLabel}>KEY HIGHLIGHTS</Text>
          {highlights.map((item, index) => (
            <MotiView
              key={item.title}
              from={{ opacity: 0, translateX: -12 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{
                type: "timing",
                duration: 400,
                delay: 600 + index * 100,
              }}
            >
              <View style={styles.highlightCard}>
                <View style={styles.highlightIcon}>
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={COLORS.emerald}
                  />
                </View>
                <View style={styles.highlightContent}>
                  <Text style={styles.highlightTitle}>{item.title}</Text>
                  <Text style={styles.highlightDesc}>{item.desc}</Text>
                </View>
              </View>
            </MotiView>
          ))}
        </MotiView>

        {/* ── SPACER ──────────────────────── */}
        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    alignItems: "center",
  },
  headerIndex: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    textTransform: "uppercase",
  },

  // Sections
  section: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 3,
    marginBottom: 16,
  },

  // Title
  projectTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  projectSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: "500",
    marginTop: 4,
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 14,
    backgroundColor: COLORS.emeraldBg,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeBadgeText: {
    color: COLORS.emerald,
    fontSize: 11,
    fontWeight: "700",
  },

  // Description
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: "400",
  },
  highlight: {
    color: COLORS.emerald,
    fontWeight: "600",
  },

  // Tech Stack
  techRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  techPill: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  techPillText: {
    color: COLORS.emeraldDim,
    fontSize: 12,
    fontWeight: "700",
  },

  // Screenshots
  screenshotCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14,
  },
  screenshotImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_WIDTH * 1.78,
    alignSelf: "center",
    backgroundColor: COLORS.cardBgAlt,
  },
  screenshotLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  screenshotDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.emerald,
  },
  screenshotLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
  },

  // Highlights
  highlightCard: {
    flexDirection: "row",
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    gap: 14,
  },
  highlightIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.emeraldBg,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  highlightContent: {
    flex: 1,
  },
  highlightTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  highlightDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "500",
  },
});
