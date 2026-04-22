# Copilot Instructions – Portfolio Mobile App

## Project Overview
This is a cross-platform mobile portfolio application built using:
- React Native (Expo)
- NativeWind for styling
- TypeScript

The app is fully static:
- No backend
- No database
- No API calls
- All data is stored locally in constants or JSON files
- Images are stored in local assets

## Goals
- Clean and minimal UI
- Lightweight performance
- Professional design
- Maintainable and scalable structure

---

## Architecture Guidelines

Follow a clean architecture approach:

src/
 ├── screens/            # Screen-level compositions (Home, Projects, etc.)
 ├── components/         # Reusable UI components (/ui, /shared)
 ├── constants/          # Static data (data.json) and Theme config
 ├── assets/             # Images, icons
 ├── hooks/              # Custom hooks (data, haptics, theme)
 ├── utils/              # Helper functions
 ├── types/              # TypeScript types/interfaces

---

## Coding Standards

### General
- Use **TypeScript strictly**
- Prefer **functional components**
- Use **arrow functions**
- Keep components small and reusable

### Naming
- Components → PascalCase
- Variables → camelCase
- Constants → UPPER_CASE
- Files → kebab-case or PascalCase (consistent)

---

## Styling Rules (NativeWind)
- Use `className` only (avoid StyleSheet unless necessary)
- Follow Tailwind utility-first approach
- Maintain consistent spacing and typography

---

## UI/UX Rules
- Minimal and clean design
- Use consistent spacing (4, 8, 12, 16)
- Avoid clutter
- Ensure responsiveness for different screen sizes

---

## Performance Rules
- Avoid unnecessary re-renders
- Use `React.memo` where needed
- Lazy load heavy components
- Optimize images

---

## Assets Handling
- All images must be stored in `/assets/images`
- Use static imports for images

---

## Navigation
- Use Expo Router or React Navigation
- Keep navigation simple and predictable

---

## Data Handling
- Store all data in `/constants`
Example:
- data.json (Single Source of Truth for projects, skills, profile)

---

## Do NOT
- Do not introduce backend logic
- Do not use external APIs
- Do not add heavy dependencies
- Do not over-engineer

---

## Preferred Output Style
When generating code:
- Provide complete file
- Include types
- Keep code readable and well-structured