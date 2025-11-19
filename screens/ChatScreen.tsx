import React, { useState } from "react";
import { View, FlatList, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { MessageBubble } from "@/components/MessageBubble";
import { useBotData } from "@/hooks/useBotData";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
  const route = useRoute();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { messages, addMessage } = useBotData();
  const [inputText, setInputText] = useState("");
  
  const params = route.params as { conversationId: string };
  const conversationMessages = messages[params?.conversationId || "1"] || [];

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: inputText,
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        isSent: true,
        status: "sent" as const,
      };
      addMessage(params?.conversationId || "1", newMessage);
      setInputText("");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={100}
    >
      <View style={{ flex: 1, backgroundColor: theme.backgroundRoot }}>
        <FlatList
          data={[...conversationMessages].reverse()}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MessageBubble
              text={item.text}
              timestamp={item.timestamp}
              isSent={item.isSent}
              status={item.status}
            />
          )}
          inverted
          contentContainerStyle={{ paddingTop: Spacing.md }}
        />

        <View style={[styles.inputContainer, { 
          backgroundColor: theme.backgroundDefault,
          paddingBottom: insets.bottom + Spacing.sm,
        }]}>
          <Pressable style={styles.attachButton}>
            <Feather name="paperclip" size={24} color={theme.textSecondary} />
          </Pressable>
          <View style={[styles.inputWrapper, { 
            backgroundColor: theme.backgroundRoot,
            borderColor: theme.divider,
          }]}>
            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="Mensagem"
              placeholderTextColor={theme.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={1000}
            />
          </View>
          <Pressable 
            style={[styles.sendButton, { backgroundColor: theme.primary }]}
            onPress={handleSend}
          >
            <Feather name="send" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
  },
  attachButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  inputWrapper: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    maxHeight: 100,
  },
  input: {
    fontSize: 16,
    minHeight: 24,
    maxHeight: 80,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
