import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface SkillBadgeProps {
  label: string;
  category?: string;
}

const getDotColor = (category?: string): string => {
  switch (category) {
    case "Frontend": return "#10b981";
    case "Backend": return "#0ea5e9";
    case "Tools & Cloud": return "#f97316";
    default: return "#10b981";
  }
};

export const SkillBadge = ({ label, category }: SkillBadgeProps) => {
  const dotColor = getDotColor(category);

  return (
    <View style={styles.badge}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111113",
    borderWidth: 1,
    borderColor: "#1e1e22",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginRight: 8,
  },
  label: {
    color: "#a1a1aa",
    fontSize: 12,
    fontWeight: "500",
  },
});
