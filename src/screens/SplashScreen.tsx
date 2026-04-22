import React, { useEffect } from "react";
import { View, Text, StyleSheet, StatusBar } from "react-native";
import { MotiView, MotiText } from "moti";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  bg: "#070709",
  emerald: "#10b981",
  emeraldDim: "#059669",
  emeraldBg: "rgba(16, 185, 129, 0.1)",
  emeraldBorder: "rgba(16, 185, 129, 0.25)",
  textPrimary: "#e4e4e7",
  textSecondary: "#a1a1aa",
  textMuted: "#52525b",
  border: "#1e1e22",
};

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen = ({ onFinish }: SplashScreenProps) => {
  useEffect(() => {
    // Auto-navigate after 2.6 seconds
    const timer = setTimeout(onFinish, 2600);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* ── Ambient glow ──────────────────── */}
      <MotiView
        from={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "timing", duration: 1000 }}
        style={styles.glow}
      />

      {/* ── Top accent line ───────────────── */}
      <MotiView
        from={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ type: "timing", duration: 700, delay: 200 }}
        style={styles.accentLine}
      />

      {/* ── Monogram badge ────────────────── */}
      <MotiView
        from={{ opacity: 0, scale: 0.7, translateY: 10 }}
        animate={{ opacity: 1, scale: 1, translateY: 0 }}
        transition={{ type: "spring", damping: 14, stiffness: 120, delay: 300 }}
        style={styles.monogramContainer}
      >
        <Text style={styles.monogram}>SG</Text>
      </MotiView>

      {/* ── Name ─────────────────────────── */}
      <MotiText
        from={{ opacity: 0, translateY: 14 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 500, delay: 550 }}
        style={styles.name}
      >
        Saketh Gajula
      </MotiText>

      {/* ── Role pill ────────────────────── */}
      <MotiView
        from={{ opacity: 0, translateY: 10 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 500, delay: 700 }}
        style={styles.rolePill}
      >
        <View style={styles.roleDot} />
        <Text style={styles.roleText}>Full Stack Developer</Text>
      </MotiView>

      {/* ── Tech icons row ───────────────── */}
      <MotiView
        from={{ opacity: 0, translateY: 8 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 500, delay: 900 }}
        style={styles.techRow}
      >
        {["phone-portrait-outline", "server-outline", "cloud-outline"].map(
          (icon, i) => (
            <MotiView
              key={icon}
              from={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                damping: 12,
                stiffness: 100,
                delay: 1000 + i * 100,
              }}
              style={styles.techIcon}
            >
              <Ionicons
                name={icon as any}
                size={14}
                color={COLORS.emeraldDim}
              />
            </MotiView>
          )
        )}
      </MotiView>

      {/* ── Bottom loading bar ────────────── */}
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "timing", duration: 400, delay: 1200 }}
        style={styles.loadingTrack}
      >
        <MotiView
          from={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ type: "timing", duration: 1200, delay: 1300 }}
          style={styles.loadingBar}
        />
      </MotiView>

      {/* ── Footer label ─────────────────── */}
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "timing", duration: 400, delay: 1400 }}
        style={styles.footer}
      >
        <Text style={styles.footerText}>PORTFOLIO · 2026</Text>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
  },

  // Ambient glow behind monogram
  glow: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(16, 185, 129, 0.04)",
  },

  // Top accent line
  accentLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: COLORS.emerald,
    transformOrigin: "left",
  },

  // Monogram
  monogramContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.emeraldBg,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  monogram: {
    color: COLORS.emerald,
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 1,
  },

  // Name
  name: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 12,
  },

  // Role pill
  rolePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.emeraldBg,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    borderRadius: 20,
    marginBottom: 32,
  },
  roleDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.emerald,
  },
  roleText: {
    color: COLORS.emerald,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // Tech icon row
  techRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 52,
  },
  techIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.border,
    borderWidth: 1,
    borderColor: "#27272a",
    alignItems: "center",
    justifyContent: "center",
  },

  // Loading bar
  loadingTrack: {
    position: "absolute",
    bottom: 56,
    width: 120,
    height: 2,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: "hidden",
  },
  loadingBar: {
    height: "100%",
    backgroundColor: COLORS.emerald,
    borderRadius: 2,
    transformOrigin: "left",
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 36,
  },
  footerText: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 3,
  },
});
