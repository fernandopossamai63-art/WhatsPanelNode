import React from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface LogCardProps {
  contact: string;
  message: string;
  timestamp: string;
  direction: "sent" | "received";
  status?: "success" | "error";
}

export function LogCard({ contact, message, timestamp, direction, status = "success" }: LogCardProps) {
  const { theme } = useTheme();

  const getStatusColor = () => {
    if (status === "error") return theme.error;
    return direction === "sent" ? theme.success : theme.info;
  };

  const getDirectionIcon = () => {
    return direction === "sent" ? "arrow-up" : "arrow-down";
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <View style={[styles.indicator, { backgroundColor: getStatusColor() }]}>
        <Feather name={getDirectionIcon()} size={14} color="#FFFFFF" />
      </View>
      
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.contact}>{contact}</ThemedText>
          <ThemedText style={[styles.timestamp, { color: theme.textSecondary }]}>
            {timestamp}
          </ThemedText>
        </View>
        
        <ThemedText 
          style={[styles.message, { color: theme.textSecondary }]} 
          numberOfLines={2}
        >
          {message}
        </ThemedText>
        
        <View style={styles.footer}>
          <View style={styles.statusBadge}>
            <ThemedText style={[styles.statusText, { color: getStatusColor() }]}>
              {direction === "sent" ? "Enviado" : "Recebido"}
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: Spacing.lg,
    marginHorizontal: Spacing.sm,
    marginVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  indicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  contact: {
    fontSize: 16,
    fontWeight: "600",
  },
  timestamp: {
    fontSize: 12,
  },
  message: {
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
  },
  statusBadge: {
    paddingVertical: Spacing.xs,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
