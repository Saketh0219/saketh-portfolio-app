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
const FireExtDashboard = require("@/assets/FireExtDashboard.jpg");
const FireExtAddNewExtinguisher = require("@/assets/FireExtAddNewExtinguisher.jpg");
const FireExtMaintanance = require("@/assets/FireExtMaintanance.jpg");
const FireExtNavigationMenu = require("@/assets/FireExtNavigationMenu.jpg");
const FireExtPendingList = require("@/assets/FireExtPendingList.jpg");

const screenshots = [
  { source: FireExtDashboard, label: "Dashboard" },
  { source: FireExtAddNewExtinguisher, label: "Add New Extinguisher" },
  { source: FireExtMaintanance, label: "Maintenance Records" },
  { source: FireExtPendingList, label: "Pending Inspections" },
  { source: FireExtNavigationMenu, label: "Navigation Menu" },
];

const highlights = [
  {
    icon: "flame-outline" as const,
    title: "1,500+ Extinguishers",
    desc: "Track fire extinguishers across multiple locations with NFC tag identification.",
  },
  {
    icon: "hardware-chip-outline" as const,
    title: "NFC Tag Integration",
    desc: "Register and search extinguishers by ID using NFC tags for quick field access.",
  },
  {
    icon: "calendar-outline" as const,
    title: "Quarterly Inspections",
    desc: "Automatic due date calculations for quarterly inspection cycles and 5-year pressure test tracking.",
  },
  {
    icon: "bar-chart-outline" as const,
    title: "Admin Dashboard",
    desc: "Total assets, pending maintenance, and progress reports with Excel export using Azure Blob Storage.",
  },
  {
    icon: "server-outline" as const,
    title: "ASP.NET Core Web API",
    desc: "Backend APIs for registering extinguishers, updating maintenance records, and data synchronization.",
  },
];

const techStack = ["React Native", "ASP.NET Core Web API", "NFC", "Azure Blob Storage"];

export const FireExtScreen = () => {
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
          <Text style={styles.headerIndex}>02 / Project</Text>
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
          <Text style={styles.projectTitle}>FireExt</Text>
          <Text style={styles.projectSubtitle}>
            Fire Extinguisher Maintenance System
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
            A <Text style={styles.highlight}>React Native</Text> mobile
            application to track{" "}
            <Text style={styles.highlight}>1,500+ fire extinguishers</Text>{" "}
            across multiple locations. Built with{" "}
            <Text style={styles.highlight}>ASP.NET Core Web APIs</Text> for
            registering extinguishers, updating maintenance records, and
            searching by ID using{" "}
            <Text style={styles.highlight}>NFC tags</Text>. Features quarterly
            inspection system with automatic due date calculations and 5-year
            pressure test tracking.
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
