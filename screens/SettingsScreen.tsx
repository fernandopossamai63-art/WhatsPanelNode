import React, { useState } from "react";
import { ScrollView, View, StyleSheet, Switch, Image, Pressable, useColorScheme } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useBotData } from "@/hooks/useBotData";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const { botStatus, updateBotStatus } = useBotData();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const [displayName, setDisplayName] = useState("Operador Bot");
  const colorScheme = useColorScheme();

  const SettingRow = ({ 
    icon, 
    title, 
    value, 
    onPress, 
    showArrow = true 
  }: { 
    icon: keyof typeof Feather.glyphMap; 
    title: string; 
    value?: string | React.ReactNode; 
    onPress?: () => void;
    showArrow?: boolean;
  }) => (
    <Pressable
      style={[styles.settingRow, { backgroundColor: theme.backgroundDefault }]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
          <Feather name={icon} size={20} color={theme.primary} />
        </View>
        <ThemedText style={styles.settingTitle}>{title}</ThemedText>
      </View>
      <View style={styles.settingRight}>
        {typeof value === "string" ? (
          <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
            {value}
          </ThemedText>
        ) : (
          value
        )}
        {showArrow && onPress ? (
          <Feather name="chevron-right" size={20} color={theme.textSecondary} />
        ) : null}
      </View>
    </Pressable>
  );

  return (
    <ScrollView 
      style={{ flex: 1 }}
      contentContainerStyle={[styles.container, { 
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
      }]}
    >
      <View style={[styles.profileSection, { backgroundColor: theme.backgroundDefault }]}>
        <Image 
          source={require("@/assets/images/bot-avatar.png")}
          style={styles.avatar}
        />
        <ThemedText style={styles.displayName}>{displayName}</ThemedText>
        <Pressable style={[styles.editButton, { borderColor: theme.primary }]}>
          <Feather name="edit-2" size={16} color={theme.primary} />
          <ThemedText style={[styles.editText, { color: theme.primary }]}>Editar Perfil</ThemedText>
        </Pressable>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Bot
        </ThemedText>
        <View style={styles.settingGroup}>
          <SettingRow
            icon="power"
            title="Status do Bot"
            value={
              <Switch
                value={botStatus.isActive}
                onValueChange={(value) => updateBotStatus({ isActive: value })}
                trackColor={{ false: theme.backgroundTertiary, true: theme.primary }}
                thumbColor="#FFFFFF"
              />
            }
            showArrow={false}
          />
          <View style={[styles.divider, { backgroundColor: theme.divider }]} />
          <SettingRow
            icon="clock"
            title="Horário de Funcionamento"
            value="9h - 18h"
            onPress={() => {}}
          />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Respostas
        </ThemedText>
        <View style={styles.settingGroup}>
          <SettingRow
            icon="message-circle"
            title="Respostas Automáticas"
            value={
              <Switch
                value={botStatus.autoReply}
                onValueChange={(value) => updateBotStatus({ autoReply: value })}
                trackColor={{ false: theme.backgroundTertiary, true: theme.primary }}
                thumbColor="#FFFFFF"
              />
            }
            showArrow={false}
          />
          <View style={[styles.divider, { backgroundColor: theme.divider }]} />
          <SettingRow
            icon="zap"
            title="Delay entre Mensagens"
            value={`${botStatus.messageDelay}s`}
            onPress={() => {}}
          />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Aparência
        </ThemedText>
        <View style={styles.settingGroup}>
          <SettingRow
            icon="moon"
            title="Tema"
            value={colorScheme === "dark" ? "Escuro" : "Claro"}
            onPress={() => {}}
          />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Sobre
        </ThemedText>
        <View style={styles.settingGroup}>
          <SettingRow
            icon="info"
            title="Versão do App"
            value="1.0.0"
            showArrow={false}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  profileSection: {
    alignItems: "center",
    padding: Spacing.xl,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: Spacing.md,
  },
  displayName: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
  },
  editText: {
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  settingGroup: {
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    fontSize: 16,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  settingValue: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginLeft: Spacing["5xl"] + Spacing.md,
  },
});
