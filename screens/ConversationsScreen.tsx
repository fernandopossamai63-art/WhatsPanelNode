import React, { useState } from "react";
import { FlatList, TextInput, View, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ConversationCard } from "@/components/ConversationCard";
import { EmptyState } from "@/components/EmptyState";
import { FAB } from "@/components/FAB";
import { useBotData } from "@/hooks/useBotData";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import type { ConversationsStackParamList } from "@/navigation/types";

type NavigationProp = NativeStackNavigationProp<ConversationsStackParamList>;

export default function ConversationsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { conversations } = useBotData();
  const [searchQuery, setSearchQuery] = useState("");
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.searchContainer, { 
        paddingTop: headerHeight + Spacing.md, 
        backgroundColor: theme.backgroundRoot,
      }]}>
        <View style={[styles.searchBar, { 
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.divider,
        }]}>
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Buscar conversas..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Pressable style={styles.filterButton}>
          <Feather name="filter" size={20} color={theme.text} />
        </Pressable>
      </View>

      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationCard
            name={item.name}
            lastMessage={item.lastMessage}
            timestamp={item.timestamp}
            unreadCount={item.unreadCount}
            onPress={() => navigation.navigate("Chat", { conversationId: item.id, name: item.name })}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          filteredConversations.length === 0 && styles.emptyContent,
          { paddingBottom: tabBarHeight + Spacing.xl },
        ]}
        ListEmptyComponent={
          <EmptyState
            image={require("@/assets/images/empty-conversations.png")}
            title="Nenhuma conversa ainda"
            description="As conversas aparecerão aqui quando você receber mensagens"
          />
        }
      />

      <FAB onPress={() => {}} icon="send" />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    gap: Spacing.sm,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  filterButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
  emptyContent: {
    flex: 1,
  },
});
