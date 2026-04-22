import React from "react";
import {
  View,
  ScrollView,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MotiView } from "moti";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const COLORS = {
  bg: "#070709",
  cardBg: "#111113",
  border: "#1e1e22",
  emerald: "#10b981",
  emeraldDim: "#059669",
  emeraldBg: "rgba(16, 185, 129, 0.08)",
  textPrimary: "#e4e4e7",
  textSecondary: "#a1a1aa",
  textMuted: "#52525b",
  textDim: "#3f3f46",
};

const highlights = [
  {
    icon: "book-outline" as const,
    title: "Course Browsing",
    desc: "Mobile application for online course browsing and learning with course listings and detailed views.",
  },
  {
    icon: "trending-up-outline" as const,
    title: "Progress Tracking",
    desc: "Real-time progress tracking across courses with completion status and learning milestones.",
  },
  {
    icon: "layers-outline" as const,
    title: "Learning Flows",
    desc: "Structured learning flow screens for seamless navigation through course content and modules.",
  },
  {
    icon: "happy-outline" as const,
    title: "User Experience",
    desc: "Focused on user experience and seamless navigation, contributing to improved learner engagement and session duration.",
  },
  {
    icon: "sync-outline" as const,
    title: "Backend Sync",
    desc: "Integrated backend services for real-time course and user data synchronization.",
  },
];

const techStack = ["React Native", "JavaScript"];

const features = [
  { icon: "list-outline" as const, label: "Course Listings" },
  { icon: "bar-chart-outline" as const, label: "Progress Tracking" },
  { icon: "play-circle-outline" as const, label: "Learning Flows" },
  { icon: "cloud-download-outline" as const, label: "Data Sync" },
  { icon: "navigate-outline" as const, label: "Seamless Navigation" },
  { icon: "time-outline" as const, label: "Session Tracking" },
];

export const BitcScreen = () => {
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
          <Text style={styles.headerIndex}>04 / Project</Text>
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
          <Text style={styles.projectTitle}>BITC LMS</Text>
          <Text style={styles.projectSubtitle}>
            Online Learning Management System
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
            A mobile application for online course browsing and learning built
            with <Text style={styles.highlight}>React Native</Text> and{" "}
            <Text style={styles.highlight}>JavaScript</Text>. Supporting course
            listings, progress tracking, and learning flow screens with a focus
            on user experience and seamless navigation to improve learner
            engagement and session duration.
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

        {/* ── FEATURES GRID ───────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 500, delay: 300 }}
          style={styles.section}
        >
          <Text style={styles.sectionLabel}>CORE FEATURES</Text>
          <View style={styles.featuresGrid}>
            {features.map((feat, index) => (
              <MotiView
                key={feat.label}
                from={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "timing",
                  duration: 350,
                  delay: 400 + index * 80,
                }}
                style={styles.featureItem}
              >
                <View style={styles.featureIcon}>
                  <Ionicons
                    name={feat.icon}
                    size={20}
                    color={COLORS.emerald}
                  />
                </View>
                <Text style={styles.featureLabel}>{feat.label}</Text>
              </MotiView>
            ))}
          </View>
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

  // Features Grid
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  featureItem: {
    width: "47%",
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    gap: 10,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.emeraldBg,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  featureLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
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
