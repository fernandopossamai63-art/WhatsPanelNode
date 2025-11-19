# Design Guidelines: WhatsApp Chatbot Mobile Application

## Architecture Decisions

### Authentication
**No Auth Required** - This is a single-user utility app for managing a WhatsApp chatbot. However, include:
- **Profile/Settings Screen** with:
  - User-customizable avatar (generate 1 preset avatar: a modern, geometric robot/bot icon in WhatsApp green)
  - Display name field for bot operator
  - App preferences (theme toggle, notification settings, auto-reply status)

### Navigation Structure
**Tab Navigation** (4 tabs + FAB):
- **Conversas** (Conversations) - List of all active chats
- **Respostas** (Responses) - Manage automated response templates
- **Logs** - Activity feed of sent/received messages
- **Configurações** (Settings) - Bot configuration and profile

**Floating Action Button (FAB)**: 
- Core action: "Nova Mensagem" (New Message) - Send manual message
- Position: Bottom-right, above tab bar
- Color: WhatsApp green (#25D366)

### Screen Specifications

#### 1. Conversas (Conversations List)
- **Purpose**: View all active conversations with contacts
- **Layout**:
  - Transparent header with search bar
  - Header right button: Filter icon
  - Scrollable FlatList as main content
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Components**:
  - Search bar (sticky below header)
  - Conversation cards showing: avatar, contact name, last message preview, timestamp, unread count badge
  - Empty state: "Nenhuma conversa ainda"

#### 2. Chat Individual (Conversation Detail)
- **Purpose**: View and send messages in a conversation
- **Layout**:
  - Standard navigation header (non-transparent) with contact name, back button, menu (right)
  - Scrollable message list (inverted FlatList)
  - Fixed bottom input bar with text input + send button
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**:
  - Message bubbles (sender: green #DCF8C6, receiver: white)
  - Timestamps below each message
  - Message status indicators (sent, delivered, read)
  - Input bar with attach icon, text input, send button

#### 3. Respostas (Response Templates)
- **Purpose**: Manage automated response templates
- **Layout**:
  - Transparent header with title "Respostas Automáticas"
  - Header right button: Add icon
  - Scrollable list of response cards
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Components**:
  - Response template cards showing: trigger keyword, response preview, type badge (Texto/Botões/Lista)
  - Toggle switch on each card (enable/disable)
  - Swipe actions: Edit, Delete
  - Empty state: "Configure respostas automáticas"

#### 4. Nova/Editar Resposta (Add/Edit Response)
- **Purpose**: Create or modify automated response
- **Layout**:
  - Standard navigation header with "Nova Resposta" or "Editar"
  - Header left: Cancel, Header right: Save
  - Scrollable form
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**:
  - Form fields: Trigger keyword input, Response type picker (Texto/Botões/Lista), Content editor
  - For buttons/lists: Add button option fields dynamically
  - Preview section showing how response will look

#### 5. Logs (Activity Feed)
- **Purpose**: Monitor bot activity in real-time
- **Layout**:
  - Transparent header with title "Logs de Atividade"
  - Header right button: Clear logs icon
  - Scrollable activity feed
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Components**:
  - Log entry cards with: timestamp, contact, message snippet, direction indicator (↑ sent / ↓ received)
  - Color-coded status (green: sent, blue: received, red: error)
  - Empty state: "Nenhuma atividade registrada"

#### 6. Configurações (Settings)
- **Purpose**: Configure bot behavior and app preferences
- **Layout**:
  - Transparent header with title "Configurações"
  - Scrollable settings list
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Components**:
  - Profile section: Avatar, display name, edit button
  - Settings groups:
    - **Bot**: Status toggle (Ativo/Pausado), Horário de funcionamento
    - **Respostas**: Auto-reply toggle, Delay entre mensagens
    - **Aparência**: Theme toggle (Claro/Escuro)
    - **Sobre**: Versão do app

#### 7. Nova Mensagem Manual (FAB Modal)
- **Purpose**: Send manual message to any contact
- **Layout**:
  - Native modal (bottom sheet style)
  - Header with "Nova Mensagem" and close button
  - Form with contact selector and message input
  - Bottom: Send button
- **Components**:
  - Contact search/picker
  - Text input (multiline)
  - Optional: Attach media button
  - Send button (full width, WhatsApp green)

## Design System

### Color Palette
**Primary Colors** (WhatsApp-inspired):
- Primary: #25D366 (WhatsApp Green) - FAB, sent messages, accents
- Secondary: #075E54 (Dark Teal) - Headers, active states
- Accent: #128C7E (Teal) - Links, secondary actions

**Message Bubbles**:
- Sent: #DCF8C6 (Light Green)
- Received: #FFFFFF (White)

**Neutral Colors**:
- Background: #ECE5DD (Light Beige - WhatsApp background)
- Surface: #FFFFFF
- Text Primary: #000000
- Text Secondary: #667781
- Divider: #E9EDEF

**Status Colors**:
- Success: #25D366
- Error: #DC3545
- Warning: #FFC107
- Info: #128C7E

### Typography
- **Headers**: SF Pro Display (iOS) / Roboto (Android), Bold, 24-28px
- **Body**: SF Pro Text (iOS) / Roboto (Android), Regular, 16px
- **Captions**: 14px, Secondary color
- **Timestamps**: 12px, #667781
- **Message Text**: 16px, line-height 1.4

### Visual Design

**Icons**:
- Use Feather icons from @expo/vector-icons for all UI elements
- Tab bar icons: 24px
- Header icons: 22px
- In-message icons: 16px

**Message Bubbles**:
- Border radius: 8px
- Padding: 8px 12px
- Max width: 80% of screen
- Sender bubbles: align right
- Receiver bubbles: align left
- Subtle drop shadow ONLY on bubbles:
  - shadowOffset: { width: 0, height: 1 }
  - shadowOpacity: 0.08
  - shadowRadius: 1

**Cards** (Conversation items, Response templates, Logs):
- Background: White
- Border radius: 12px
- Padding: 16px
- Margin: 8px horizontal, 4px vertical
- NO drop shadow (flat design)
- Active press feedback: opacity 0.7

**FAB** (Floating Action Button):
- Size: 56x56
- Border radius: 28 (circular)
- Background: #25D366
- Icon: White Feather "plus" or "send"
- Position: bottom: tabBarHeight + 20, right: 20
- Drop shadow:
  - shadowOffset: { width: 0, height: 2 }
  - shadowOpacity: 0.10
  - shadowRadius: 2

**Input Fields**:
- Background: White
- Border: 1px solid #E9EDEF
- Border radius: 20px (chat input) / 8px (forms)
- Padding: 10px 16px
- Focus state: border color #25D366

**Touchable Feedback**:
- All touchables: opacity 0.7 on press
- Buttons: scale 0.98 on press
- Swipe actions: translate X animation

### Assets
**Required Custom Assets**:
1. **Bot avatar** - Geometric robot icon in WhatsApp green palette (circular, 120x120)
2. **Empty state illustrations** (simple line art):
   - Empty conversations
   - No responses configured
   - No logs yet

**DO NOT USE**:
- Emojis in UI elements
- Stock photos
- Complex illustrations

### Accessibility
- Minimum touch target: 44x44
- Color contrast ratio: 4.5:1 for text
- All icons paired with labels in settings
- Support for system font scaling
- VoiceOver/TalkBack labels on all interactive elements
- Message bubbles should have semantic labels ("Mensagem enviada às 14:30")