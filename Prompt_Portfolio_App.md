# Prompt Engineering Guide - Portfolio Mobile App

This document contains specialized prompts designed to help you (or another AI) implement the features defined in the PRD and TRD.

## 1. Project Initialization Prompt
> "Initialize a React Native Expo project using the 'Tabs' template. Install and configure **NativeWind** (v4) for styling. Ensure `tailwind.config.js` is set up to scan `app`, `src/components`, and `src/screens`. Set up the folder structure according to the TRD: `src/components/ui`, `src/constants/data`, `src/hooks`, and `src/types`."

## 2. Design System Prompt
> "Using NativeWind and Lucide React Native, create a set of base UI components in `src/components/ui`. Include:
> - **AppText:** A custom text component with variants for 'h1', 'h2', 'body', and 'caption' using modern typography (e.g., Inter/Outfit).
> - **AppButton:** A glassmorphism-style button with haptic feedback integration.
> - **Card:** A rounded container with subtle shadows and border highlights for dark/light modes."

## 3. Data Layer Implementation
> "Create a `src/constants/data.json` file with structured mockup data for a developer portfolio. Include fields for `projects` (name, description, techStack[], links{demo, repo}, imageUri), `experience` (company, role, duration, achievements[]), and `skills` (category, items[]). Then, create a `src/hooks/usePortfolioData.ts` hook to serve this data with type safety."

## 4. Hero Section Prompt
> "Build a premium Home Screen hero section in `app/(tabs)/index.tsx`. Requirements:
> - Centered layout with a high-res profile image (use `expo-image`).
> - Fade-in animations for the name and title using **Moti**.
> - A row of social icons (GitHub, LinkedIn, Email) using **Lucide Icons** that scale slightly on press.
> - Background with a subtle radial gradient effect using NativeWind."

## 5. Project Gallery (FlashList)
> "Implement the Projects Screen using `@shopify/flash-list`. Render each project as a high-fidelity card. Each card should show the project image, tech tags as small pills, and a short description. Implement a horizontal 'Filter Bar' at the top to filter projects by technology (e.g., React, TypeScript, Python)."

## 6. Theme Switching Prompt
> "Implement a global Theme Provider using React Context that toggles between 'light' and 'dark'. Sync this with the `colorScheme` from `nativewind`. Create a `ThemeToggle` component to be placed in the header that uses a Sun/Moon icon animation."

## 7. Refactoring for Clean Architecture
> "Analyze the current components in `app/`. Move all reusable logic to `src/hooks` and UI components to `src/components`. Ensure that the `app/` directory only contains routing logic and top-level screen compositions, following the Clean Architecture principles outlined in the TRD."

## 8. Accessibility & Polish Prompt
> "Review the UI components and ensure they follow mobile accessibility best practices:
> - Add `accessible={true}` and appropriate `accessibilityLabel` to all touchable elements.
> - Ensure text contrast ratios meet WCAG AA standards in both light and dark modes.
> - Integrate `expo-haptics` to provide tactile feedback on all primary interactions (buttons, switches, card taps)."

## 9. Performance Optimization Prompt
> "Audit the Project Gallery list. Ensure it uses `@shopify/flash-list` with a properly calculated `estimatedItemSize`. Memoize expensive components using `React.memo` and ensure that the static data hook (`usePortfolioData`) does not trigger unnecessary re-renders when the data is unchanged."
