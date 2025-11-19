import React from "react";
import { View, StyleSheet, Pressable, Switch } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface ResponseTemplateCardProps {
  trigger: string;
  response: string;
  type: "Texto" | "Botões" | "Lista";
  enabled: boolean;
  onToggle: (value: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ResponseTemplateCard({
  trigger,
  response,
  type,
  enabled,
  onToggle,
  onEdit,
  onDelete,
}: ResponseTemplateCardProps) {
  const { theme } = useTheme();

  const getTypeColor = () => {
    switch (type) {
      case "Texto":
        return theme.info;
      case "Botões":
        return theme.warning;
      case "Lista":
        return theme.accent;
      default:
        return theme.textSecondary;
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        pressed && styles.pressed,
      ]}
      onPress={onEdit}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.triggerContainer}>
            <Feather name="hash" size={16} color={theme.primary} />
            <ThemedText style={styles.trigger}>{trigger}</ThemedText>
          </View>
          <View style={[styles.typeBadge, { backgroundColor: getTypeColor() }]}>
            <ThemedText style={styles.typeText}>{type}</ThemedText>
          </View>
        </View>
        
        <ThemedText 
          style={[styles.response, { color: theme.textSecondary }]} 
          numberOfLines={2}
        >
          {response}
        </ThemedText>
        
        <View style={styles.footer}>
          <View style={styles.actions}>
            <Pressable 
              style={styles.actionButton}
              onPress={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              <Feather name="edit-2" size={18} color={theme.primary} />
            </Pressable>
            <Pressable 
              style={styles.actionButton}
              onPress={(e) => {
                e.stopPropagation();
                onDelete();
              }}
            >
              <Feather name="trash-2" size={18} color={theme.error} />
            </Pressable>
          </View>
          <Switch
            value={enabled}
            onValueChange={onToggle}
            trackColor={{ false: theme.backgroundTertiary, true: theme.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    marginHorizontal: Spacing.sm,
    marginVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    gap: Spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  triggerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    flex: 1,
  },
  trigger: {
    fontSize: 16,
    fontWeight: "600",
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  typeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  response: {
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  actionButton: {
    padding: Spacing.xs,
  },
});
