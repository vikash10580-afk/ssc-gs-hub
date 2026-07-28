# SSC Vocab Hub — Developer Instructions

This file documents the key layout rules, styling principles, dataset structures, and compiling workflows for the **SSC Vocab Hub** application.

## Core Project Guidelines

### 1. Scope Discipline & Requirements
- **App Name**: `SSC Vocab Hub` (Must be set to this exactly inside both `metadata.json` and page layouts).
- **Core Subject**: RWA (Rojgar with Ankit) PYQ Series, Lesson "B Vocabulary", containing exactly **101 questions/items**.
- **Interactive Mock Test**: Replicates the custom scoring scheme (+2 for Correct, -0.5 for Wrong), features a clickable Question Navigator (Grid of 101 items), Question Card with tags, and detailed Solutions showing translations, examples, and all options' meanings explained.
- **Study Explorer**: Includes search and bookmark systems to study all 101 words.

### 2. Layout, Branding, and Colors
- **Design Language**: Immersive Android Device simulator on widescreen/desktops, scaling down to fluid full-screen layout on actual mobile devices and iframe embeds.
- **Font Face**: Google Fonts `"Rajdhani"` (highly structured display/headings) and `"Nunito"` (rounded, highly readable body copy).
- **Color Codes (Preserved from Source HTML)**:
  - Slate Dark Canvas Background: `#0d1117`
  - Container Cards: `#161b22`
  - Border Lines: `#21262d`
  - Accent Gold: `#f7c948`
  - Accent Blue: `#4fc3f7`
  - Correct Answers: `#2ea44f`
  - Incorrect/Error indicators: `#da3633`

---

## Expo React Native (EAS) Migration Protocol

If exporting this prototype to **Expo React Native (EAS)** for compiling an Android APK:

### 1. File Structure Mapping
- Map `/src/data/questions.ts` directly into `/data/questions.ts` inside the Expo workspace.
- Replace HTML components with React Native's `<View>`, `<Text>`, `<ScrollView>`, and `<TouchableOpacity>`.
- Replace Tailwind utility classes with standard `StyleSheet` styling, or use `NativeWind` for seamless Tailwind class imports.

### 2. Sample App Configuration (`app.json`)
```json
{
  "expo": {
    "name": "SSC Vocab Hub",
    "slug": "ssc-vocab-hub",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "dark",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#0d1117"
    },
    "android": {
      "package": "com.ssc.vocab.hub"
    }
  }
}
```

### 3. CLI Command Sequences
1. Initialize EAS config: `eas build:configure`
2. Create Android release preview: `eas build --platform android --profile preview`
3. Generate production build: `eas build --platform android --profile production`
