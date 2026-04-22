import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  onPress?: () => void;
}

export const ProjectCard = ({ id, title, techStack, onPress }: ProjectCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Left: Index + Info */}
      <View style={styles.content}>
        <Text style={styles.index}>0{id} / Project</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.tech}>{techStack.slice(0, 4).join("  ·  ")}</Text>
      </View>

      {/* Right: Arrow */}
      <View style={styles.arrow}>
        <Ionicons name="arrow-forward" size={14} color="#10b981" />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#111113",
    borderWidth: 1,
    borderColor: "#1e1e22",
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  index: {
    color: "#52525b",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  title: {
    color: "#e4e4e7",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 4,
  },
  tech: {
    color: "#059669",
    fontSize: 11,
    fontWeight: "600",
  },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1a1a1e",
    alignItems: "center",
    justifyContent: "center",
  },
});
