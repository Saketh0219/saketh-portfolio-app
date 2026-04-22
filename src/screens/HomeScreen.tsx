import React, { useRef, useCallback } from "react";
import { useRouter } from "expo-router";
import { View, ScrollView, Text, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MotiView } from "moti";
import { Ionicons } from "@expo/vector-icons";
import { usePortfolioData, Skill } from "../hooks/usePortfolioData";
import { ProfileHeader } from "../components/ProfileHeader";
import { SocialLinks } from "../components/SocialLinks";
import { ProjectCard } from "../components/ProjectCard";
import { SkillBadge } from "../components/SkillBadge";

const COLORS = {
  bg: "#070709",
  cardBg: "#111113",
  border: "#1e1e22",
  emerald: "#10b981",
  emeraldDim: "#059669",
  textPrimary: "#e4e4e7",
  textSecondary: "#a1a1aa",
  textMuted: "#52525b",
  textDim: "#3f3f46",
};

const SectionLabel = ({ label }: { label: string }) => (
  <View style={sectionStyles.container}>
    <View style={sectionStyles.bar} />
    <Text style={sectionStyles.label}>{label}</Text>
    <View style={sectionStyles.line} />
  </View>
);

const sectionStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },
  bar: {
    width: 3,
    height: 14,
    backgroundColor: COLORS.emerald,
    borderRadius: 2,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  line: {
    flex: 1,
    height: 0.5,
    backgroundColor: COLORS.border,
  },
});

export const HomeScreen = () => {
  const { profile, projects, skills, experience } = usePortfolioData();
  const router = useRouter();
  const isNavigating = useRef(false);

  const handleProjectPress = useCallback((projectId: string) => {
    if (isNavigating.current) return;  // block rapid taps
    isNavigating.current = true;
    router.push(`/project/${projectId}` as any);
    // Reset after 1 second so back-navigation works normally
    setTimeout(() => { isNavigating.current = false; }, 1000);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── HERO ─────────────────────────── */}
        <View style={styles.section}>
          <ProfileHeader
            name={profile.name}
            role={profile.role}
            image={profile.image}
          />
          <SocialLinks
            github={profile.github}
            linkedin={profile.linkedin}
            email={profile.email}
          />
        </View>

        {/* ── ABOUT ME ─────────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 600, delay: 400 }}
          style={styles.section}
        >
          <SectionLabel label="About Me" />
          <View style={styles.card}>
            <Text style={styles.bodyText}>
              Full Stack Developer with{" "}
              <Text style={styles.highlight}>2.7 years</Text> of experience
              building mobile apps & backend APIs using{" "}
              <Text style={styles.highlight}>React Native</Text>,{" "}
              <Text style={styles.highlight}>.NET MAUI</Text>, and{" "}
              <Text style={styles.highlight}>ASP.NET Core</Text>. Proficient in
              AI-assisted development workflows.
            </Text>

            <View style={styles.certRow}>
              <Ionicons name="ribbon-outline" size={13} color={COLORS.emerald} />
              <Text style={styles.certText}>
                MICROSOFT CERTIFIED AZURE DATA ENGINEER
              </Text>
            </View>
          </View>
        </MotiView>

        {/* ── EXPERIENCE ───────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 600, delay: 500 }}
          style={styles.section}
        >
          <SectionLabel label="Experience" />
          {experience.map((exp) => (
            <View key={exp.id} style={styles.card}>
              <View style={styles.expHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.expCompany}>{exp.company}</Text>
                  <Text style={styles.expRole}>{exp.role}</Text>
                </View>
                <View style={styles.durationPill}>
                  <Text style={styles.durationText}>{exp.duration}</Text>
                </View>
              </View>
              <Text style={styles.expDesc}>{exp.description}</Text>
            </View>
          ))}
        </MotiView>

        {/* ── PROJECTS ─────────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 600, delay: 600 }}
          style={styles.section}
        >
          <SectionLabel label="Featured Projects" />
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              id={(index + 1).toString()}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              onPress={() => handleProjectPress(project.id)}
            />
          ))}
        </MotiView>

        {/* ── SKILLS ───────────────────────── */}
        <MotiView
          from={{ opacity: 0, translateY: 16 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 600, delay: 700 }}
          style={styles.section}
        >
          <SectionLabel label="Technical Skills" />
          {skills.map((skillGroup: Skill) => (
            <View key={skillGroup.category} style={{ marginBottom: 20 }}>
              <Text style={styles.skillCategoryLabel}>
                {skillGroup.category}
              </Text>
              <View style={styles.skillGrid}>
                {skillGroup.items.map((skill, index) => (
                  <SkillBadge
                    key={`${skillGroup.category}-${index}`}
                    label={skill}
                    category={skillGroup.category}
                  />
                ))}
              </View>
            </View>
          ))}
        </MotiView>

        {/* ── FOOTER ───────────────────────── */}
        <View style={styles.footer}>
          <Text style={styles.footerCopy}>© 2026 Saketh Gajula</Text>
          <View style={styles.footerStatus}>
            <View style={styles.footerDot} />
            <Text style={styles.footerStatusText}>OPEN TO WORK</Text>
          </View>
        </View>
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
    paddingBottom: 80,
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 40,
  },

  // Cards
  card: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 20,
    marginBottom: 10,
  },

  // About Me
  bodyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: "400",
  },
  highlight: {
    color: COLORS.emerald,
    fontWeight: "600",
  },
  certRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  certText: {
    color: COLORS.emeraldDim,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },

  // Experience
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  expCompany: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: "700",
  },
  expRole: {
    color: COLORS.emerald,
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2,
  },
  durationPill: {
    backgroundColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  durationText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: "600",
  },
  expDesc: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 20,
  },



  // Skills
  skillCategoryLabel: {
    color: COLORS.textDim,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  skillGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  // Footer
  footer: {
    marginTop: 56,
    paddingHorizontal: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#18181b",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerCopy: {
    color: COLORS.textDim,
    fontSize: 10,
    fontWeight: "500",
  },
  footerStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  footerDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.emerald,
  },
  footerStatusText: {
    color: COLORS.emeraldDim,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },
});
