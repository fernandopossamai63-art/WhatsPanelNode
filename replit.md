# WhatsApp Bot Mobile Application

## Overview

This is a React Native mobile application built with Expo for managing a WhatsApp chatbot. The app allows a single user to monitor conversations, manage automated response templates, view activity logs, and configure bot settings. It provides a mobile interface to control and interact with a WhatsApp bot, featuring a modern UI design inspired by WhatsApp's visual language.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React Native with Expo SDK 54
- **React Version**: 19.1.0
- **React Native Version**: 0.81.5
- **Expo Features**: New Architecture enabled, React Compiler experimental feature enabled

**Navigation**:
- Tab-based navigation using `@react-navigation/bottom-tabs` with 4 main tabs
- Stack navigation within each tab using `@react-navigation/native-stack`
- Platform-adaptive tab bar with blur effects on iOS, solid background on Android
- Transparent headers with blur effects for immersive UI experience

**State Management**:
- Local state management using React hooks
- Custom `useBotData` hook centralizes data management for conversations, messages, response templates, and logs
- No global state management library (Redux, MobX) currently implemented

**UI Components**:
- Custom themed components (`ThemedText`, `ThemedView`) for consistent styling
- Reusable cards for conversations, responses, logs, and messages
- Platform-aware components that adapt to iOS/Android differences
- Animation support via `react-native-reanimated` for smooth interactions

**Styling System**:
- Theme-based design with light/dark mode support
- Centralized theme constants defining colors, spacing, typography, and border radius
- WhatsApp-inspired color palette (primary: #25D366, teal accents)
- Automatic theme switching based on system preferences

**Keyboard Handling**:
- `react-native-keyboard-controller` for advanced keyboard management
- `KeyboardAwareScrollView` for chat screen and forms
- Platform-specific keyboard avoiding behavior

**Gestures & Interactions**:
- `react-native-gesture-handler` for native gesture support
- Spring-based animations for button presses and card interactions
- Haptic feedback support via `expo-haptics`

### Screen Structure

**Main Screens**:
1. **Conversations Tab**: Lists active chats with search and filter functionality
2. **Responses Tab**: Manages automated response templates with add/edit/delete operations
3. **Logs Tab**: Displays activity feed of sent/received messages with clear functionality
4. **Settings Tab**: Bot configuration, user profile, and app preferences

**Modal Screens**:
- Chat detail view for individual conversations
- Response template editor (presented as modal)

**Navigation Pattern**:
- Each tab has its own stack navigator for independent navigation hierarchies
- Floating Action Button (FAB) for primary actions
- Header customization with transparent/blurred backgrounds

### Data Structure

**Core Data Types**:
- `Conversation`: Chat metadata with contact info, last message, timestamp, unread count
- `Message`: Individual message with text, timestamp, direction, and status
- `ResponseTemplate`: Automated response with trigger, response text, type (Text/Buttons/List), enabled state
- `LogEntry`: Activity log with contact, message, timestamp, direction, and status

**Data Persistence**:
- Currently using in-memory state (no persistent storage implemented)
- Ready for integration with local storage (AsyncStorage) or backend API
- Mock data provided for development and testing

### Platform-Specific Adaptations

**iOS**:
- Blur effects for tab bar and headers
- Native haptic feedback
- Edge-to-edge display with safe area handling

**Android**:
- Edge-to-edge enabled
- Predictive back gesture disabled
- Adaptive icon with foreground, background, and monochrome images
- Material Design shadows and elevations

**Web**:
- Fallback for keyboard-aware components
- Single-page output configuration
- Static rendering support with hydration

### Design System

**Spacing Scale**: xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl for consistent layout
**Border Radius**: Standardized values for cards, buttons, and containers
**Typography**: Hierarchical text styles (h1-h4, body, small, link)
**Colors**: Separate light/dark theme palettes with semantic color naming

### Error Handling

- Global `ErrorBoundary` component catches rendering errors
- Development-mode error overlay with detailed stack traces
- Production fallback UI with app restart capability
- Graceful degradation for failed components

### Code Organization

**Directory Structure**:
- `/components`: Reusable UI components
- `/screens`: Screen-level components
- `/navigation`: Navigation configuration and type definitions
- `/hooks`: Custom React hooks for shared logic
- `/constants`: Theme constants and configuration
- `/assets`: Images, icons, and static resources

**Path Aliases**: `@/` prefix for absolute imports from root directory

## External Dependencies

### Core Dependencies

**Expo Ecosystem**:
- `expo`: Core Expo SDK (v54.0.23)
- `expo-status-bar`: Status bar styling
- `expo-splash-screen`: Splash screen management
- `expo-constants`: App constants and configuration
- `expo-font`: Custom font loading
- `expo-image`: Optimized image component
- `expo-linking`: Deep linking support
- `expo-web-browser`: In-app browser
- `expo-system-ui`: System UI customization
- `expo-symbols`: Symbol icons (iOS SF Symbols)

**Visual Effects**:
- `expo-blur`: Blur effects for iOS
- `expo-glass-effect`: Liquid glass effects

**Navigation**:
- `@react-navigation/native`: Core navigation library
- `@react-navigation/native-stack`: Stack navigation
- `@react-navigation/bottom-tabs`: Tab navigation
- `@react-navigation/elements`: Navigation UI elements

**UI Enhancement**:
- `react-native-gesture-handler`: Native gesture support
- `react-native-reanimated`: High-performance animations
- `react-native-safe-area-context`: Safe area handling
- `react-native-screens`: Native screen optimization
- `react-native-keyboard-controller`: Advanced keyboard management
- `@expo/vector-icons`: Icon library (Feather icons)

**Development Tools**:
- TypeScript for type safety
- ESLint with Expo config for code quality
- Prettier for code formatting
- Babel with module resolver for path aliases

### Backend Integration (Future)

The application is currently designed for local data management but is architected to support:
- REST API integration for conversation and message syncing
- WebSocket connections for real-time message updates
- Authentication system integration
- Database persistence (potentially using a service-oriented architecture)

**Note**: No database or backend service is currently implemented. The `useBotData` hook provides a mock data layer that can be replaced with API calls.