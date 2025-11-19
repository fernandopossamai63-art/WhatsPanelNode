import React from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface MessageBubbleProps {
  text: string;
  timestamp: string;
  isSent: boolean;
  status?: "sent" | "delivered" | "read";
}

export function MessageBubble({ text, timestamp, isSent, status = "read" }: MessageBubbleProps) {
  const { theme, isDark } = useTheme();
  
  const bubbleColor = isSent 
    ? (isDark ? theme.messageSent : "#DCF8C6")
    : theme.messageReceived;
  
  const textColor = isSent && !isDark ? "#000000" : theme.text;

  return (
    <View style={[styles.container, isSent ? styles.sentContainer : styles.receivedContainer]}>
      <View style={[styles.bubble, { backgroundColor: bubbleColor }]}>
        <ThemedText style={[styles.text, { color: textColor }]}>{text}</ThemedText>
        <View style={styles.footer}>
          <ThemedText style={[styles.timestamp, { color: textColor, opacity: 0.6 }]}>
            {timestamp}
          </ThemedText>
          {isSent ? (
            <View style={styles.statusIcon}>
              <Feather 
                name={status === "read" ? "check-circle" : "check"} 
                size={14} 
                color={status === "read" ? theme.primary : textColor}
                style={{ opacity: 0.6 }}
              />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.lg,
  },
  sentContainer: {
    alignItems: "flex-end",
  },
  receivedContainer: {
    alignItems: "flex-start",
  },
  bubble: {
    maxWidth: "80%",
    padding: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 1,
  },
  text: {
    fontSize: 16,
    lineHeight: 22.4,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
    gap: Spacing.xs,
  },
  timestamp: {
    fontSize: 12,
  },
  statusIcon: {
    marginLeft: Spacing.xs,
  },
});
