import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Alert, Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface SocialLinksProps {
  github?: string;
  linkedin?: string;
  email?: string;
}

// 🔗 Replace this with your hosted resume URL (Google Drive / GitHub / etc.)
// Google Drive example: https://drive.google.com/file/d/YOUR_FILE_ID/view
const RESUME_URL = "https://drive.google.com/file/d/1T4vYgV1qvagXAc7qeuvJ0-l6cxMW_ntD/view?usp=drive_link";

const handleResumePress = async () => {
  try {
    const supported = await Linking.canOpenURL(RESUME_URL);
    if (supported) {
      await Linking.openURL(RESUME_URL);
    } else {
      Alert.alert("Error", "Unable to open the resume link.");
    }
  } catch (error: any) {
    console.error("[Resume] Error:", error);
    Alert.alert("Error", `Could not open resume: ${error.message || error}`);
  }
};

export const SocialLinks = ({ github, linkedin, email }: SocialLinksProps) => {
  return (
    <View style={styles.container}>
      {github && (
        <Pressable
          style={styles.iconBtn}
          onPress={() => Linking.openURL(github)}
        >
          <Ionicons name="logo-github" size={18} color="#a1a1aa" />
        </Pressable>
      )}
      {linkedin && (
        <Pressable
          style={styles.iconBtn}
          onPress={() => Linking.openURL(linkedin)}
        >
          <Ionicons name="logo-linkedin" size={18} color="#a1a1aa" />
        </Pressable>
      )}
      {email && (
        <Pressable
          style={styles.iconBtn}
          onPress={() => Linking.openURL(`mailto:${email}`)}
        >
          <Ionicons name="mail-outline" size={18} color="#a1a1aa" />
        </Pressable>
      )}

      {/* Divider */}
      <View style={styles.divider} />

      {/* Resume CTA */}
      <Pressable style={styles.resumeBtn} onPress={handleResumePress}>
        <Ionicons name="document-text-outline" size={14} color="#10b981" />
        <Text style={styles.resumeText}>RESUME</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 28,
  },
  iconBtn: {
    width: 42,
    height: 42,
    backgroundColor: "#18181b",
    borderWidth: 1,
    borderColor: "#27272a",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: "#27272a",
    marginHorizontal: 4,
  },
  resumeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(16,185,129,0.08)",
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.2)",
    paddingHorizontal: 16,
    height: 42,
    borderRadius: 12,
  },
  resumeText: {
    color: "#10b981",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
});
