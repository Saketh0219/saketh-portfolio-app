import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MotiView } from "moti";

interface ProfileHeaderProps {
  name: string;
  role: string;
  image: string | number;
}

export const ProfileHeader = ({ name, role }: ProfileHeaderProps) => {
  const nameParts = name.split(" ");
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ");

  return (
    <View>
      {/* Availability Badge */}
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "timing", duration: 500 }}
      >
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>AVAILABLE FOR OPPORTUNITIES</Text>
        </View>
      </MotiView>

      {/* Name */}
      <MotiView
        from={{ opacity: 0, translateY: 12 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600, delay: 150 }}
      >
        <Text style={styles.firstName}>{firstName}</Text>
        <Text style={styles.lastName}>{lastName}</Text>
      </MotiView>

      {/* Role */}
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "timing", duration: 600, delay: 300 }}
      >
        <Text style={styles.role}>{role}</Text>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(16,185,129,0.08)",
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 28,
    gap: 6,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10b981",
  },
  badgeText: {
    color: "#10b981",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2.5,
  },
  firstName: {
    color: "#ffffff",
    fontSize: 52,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: -2,
    lineHeight: 54,
  },
  lastName: {
    color: "#34d399",
    fontSize: 52,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: -2,
    lineHeight: 54,
    marginTop: 2,
  },
  role: {
    color: "#71717a",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 16,
    letterSpacing: 0.5,
  },
});
