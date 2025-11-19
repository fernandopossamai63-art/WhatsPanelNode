import React from "react";
import { FlatList, View, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ResponseTemplateCard } from "@/components/ResponseTemplateCard";
import { EmptyState } from "@/components/EmptyState";
import { useBotData } from "@/hooks/useBotData";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import type { ResponsesStackParamList } from "@/navigation/types";

type NavigationProp = NativeStackNavigationProp<ResponsesStackParamList>;

export default function ResponsesScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { templates, updateTemplate, deleteTemplate } = useBotData();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <View style={{ flex: 1 }}>
      <Pressable 
        style={[styles.addButton, { 
          backgroundColor: theme.primary,
          top: headerHeight + Spacing.sm,
        }]}
        onPress={() => navigation.navigate("EditResponse", { mode: "add" })}
      >
        <Feather name="plus" size={20} color="#FFFFFF" />
      </Pressable>

      <FlatList
        data={templates}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ResponseTemplateCard
            trigger={item.trigger}
            response={item.response}
            type={item.type}
            enabled={item.enabled}
            onToggle={(value) => updateTemplate(item.id, { enabled: value })}
            onEdit={() => navigation.navigate("EditResponse", { mode: "edit", templateId: item.id })}
            onDelete={() => deleteTemplate(item.id)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          { 
            paddingTop: headerHeight + Spacing["5xl"],
            paddingBottom: tabBarHeight + Spacing.xl,
          },
          templates.length === 0 && styles.emptyContent,
        ]}
        ListEmptyComponent={
          <EmptyState
            image={require("@/assets/images/empty-responses.png")}
            title="Configure respostas automáticas"
            description="Adicione respostas que serão enviadas automaticamente quando palavras-chave forem detectadas"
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
  addButton: {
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
