# Technical Requirements Document (TRD) - Portfolio Mobile App

## 1. Technology Stack
- **Framework:** [Expo](https://expo.dev/) (SDK 50+) with [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation.
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native) for rapid, responsive UI development.
- **Animations:** [Moti](https://moti.fyi/) (Reanimated 3 wrapper) for performant UI transitions.
- **Icons:** [Lucide React Native](https://lucide.dev/guide/packages/lucide-react-native) for a clean, consistent icon set.
- **Lists:** [@shopify/flash-list](https://github.com/Shopify/flash-list) for high-performance project and timeline rendering.
- **State Management:** React Context API (minimalist approach for theme/user preferences).
- **Type Safety:** TypeScript.

## 2. Clean Architecture
The application follows a simplified Clean Architecture tailored for a static mobile app:

### 2.1. Presentation Layer (`src/presentation`)
- **Screens (`src/screens`):** High-level UI compositions (e.g., `HomeScreen`, `ProjectDetailsScreen`). These are imported and rendered by the `app/` router.
- **Components (`src/components`):** Atomic UI pieces (Buttons, Cards, Modals).
- **Hooks (`src/hooks`):** UI-specific logic (e.g., `useFilterProjects`).
- **Styles:** Global themes and Tailwind configurations.

### 2.2. Domain Layer (`src/domain`)
- **Entities/Models:** TypeScript interfaces defining the shape of `Project`, `Experience`, and `Skill`.
- **Logic:** Utility functions for sorting or formatting data.

### 2.3. Data Layer (`src/data`)
- **Static Assets:** A centralized `src/constants/data.json` file containing all portfolio content.
- **Repositories:** Simple data fetchers (hooks) that read from the local JSON and provide type-safe access.

## 3. Folder Structure
```bash
/app                 # Expo Router (Routing Layer) - Keep files thin
/assets              # Images, fonts, and splash screens
/src
  /screens           # Screen Layer (UI Compositions)
  /components        # Component Layer (Reusable UI parts)
    /ui              # Base components (Button, Text, Card)
    /shared          # Feature components (ProjectCard, Timeline)
  /constants         # Data Layer (data.json, theme.ts)
  /hooks             # Logic Layer (usePortfolioData, useHaptics)
  /types             # Type Definitions
  /utils             # Helper Functions
  /styles            # Styling (NativeWind)
```

## 4. Performance Considerations
- **Image Optimization:** Use `expo-image` for high-performance image loading, caching, and blurhash placeholders.
- **List Rendering:** Utilize `FlashList` for the Projects gallery to ensure smooth scrolling with 100+ items.
- **Bundle Size:** Minimize dependencies and use tree-shaking friendly libraries.
- **Memoization:** Strategic use of `React.memo`, `useMemo`, and `useCallback` for complex UI components.

## 5. Implementation Roadmap
1. **Phase 1: Foundation:** Setup Expo, NativeWind, and project structure.
2. **Phase 2: Core UI:** Implement the Design System (Typography, Colors, Base Components).
3. **Phase 3: Features:** Build Home, Projects (with filtering), and Experience screens.
4. **Phase 4: Polish:** Add animations (Moti), haptic feedback, and dark mode support.
5. **Phase 5: Optimization:** Image compression, performance profiling, and final asset preparation.

## 6. Future Enhancements
- **Multi-language Support (i18n):** Using `i18next`.
- **Analytics:** Integration with Segment or Firebase (if a backend is ever introduced).
- **Blog Section:** Support for local Markdown/MDX files to share technical articles.
- **Project Detail Deep-linking:** Allow sharing specific project screens.
