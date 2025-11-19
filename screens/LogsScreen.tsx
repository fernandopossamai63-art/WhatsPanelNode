import React from "react";
import { FlatList, View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LogCard } from "@/components/LogCard";
import { EmptyState } from "@/components/EmptyState";
import { useBotData } from "@/hooks/useBotData";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

export default function LogsScreen() {
  const { theme } = useTheme();
  const { logs, clearLogs } = useBotData();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <View style={{ flex: 1 }}>
      {logs.length > 0 ? (
        <Pressable 
          style={[styles.clearButton, { 
            backgroundColor: theme.error,
            top: headerHeight + Spacing.sm,
          }]}
          onPress={clearLogs}
        >
          <Feather name="trash-2" size={20} color="#FFFFFF" />
        </Pressable>
      ) : null}

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <LogCard
            contact={item.contact}
            message={item.message}
            timestamp={item.timestamp}
            direction={item.direction}
            status={item.status}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          { 
            paddingTop: logs.length > 0 ? headerHeight + Spacing["5xl"] : Spacing.sm,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
          logs.length === 0 && styles.emptyContent,
        ]}
        ListEmptyComponent={
          <EmptyState
            image={require("@/assets/images/empty-logs.png")}
            title="Nenhuma atividade registrada"
            description="O histórico de mensagens enviadas e recebidas aparecerá aqui"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingTop: Spacing.sm,
  },
  emptyContent: {
    flex: 1,
  },
  clearButton: {
    position: "absolute",
    right: Spacing.xl,
    zIndex: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 4,
  },
});
