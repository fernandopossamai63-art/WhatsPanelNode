import React, { useState } from "react";
import { View, TextInput, StyleSheet, Pressable, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useBotData } from "@/hooks/useBotData";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function EditResponseScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { templates, addTemplate, updateTemplate } = useBotData();
  
  const params = route.params as { mode: "add" | "edit"; templateId?: string };
  const existingTemplate = params?.templateId 
    ? templates.find((t) => t.id === params.templateId)
    : null;

  const [trigger, setTrigger] = useState(existingTemplate?.trigger || "");
  const [response, setResponse] = useState(existingTemplate?.response || "");
  const [selectedType, setSelectedType] = useState<"Texto" | "Botões" | "Lista">(
    existingTemplate?.type || "Texto"
  );

  const handleSave = () => {
    if (trigger.trim() && response.trim()) {
      if (params?.mode === "edit" && params.templateId) {
        updateTemplate(params.templateId, { trigger, response, type: selectedType });
      } else {
        addTemplate({
          id: Date.now().toString(),
          trigger,
          response,
          type: selectedType,
          enabled: true,
        });
      }
      navigation.goBack();
    }
  };

  const types: Array<"Texto" | "Botões" | "Lista"> = ["Texto", "Botões", "Lista"];

  return (
    <ScrollView 
      style={{ flex: 1 }}
      contentContainerStyle={[styles.container, { 
        paddingTop: Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
      }]}
    >
      <View style={styles.section}>
        <ThemedText style={styles.label}>Palavra-chave</ThemedText>
        <TextInput
          style={[styles.input, { 
            backgroundColor: theme.backgroundDefault,
            color: theme.text,
            borderColor: theme.divider,
          }]}
          placeholder="Ex: oi, horário, cardápio"
          placeholderTextColor={theme.textSecondary}
          value={trigger}
          onChangeText={setTrigger}
        />
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.label}>Tipo de Resposta</ThemedText>
        <View style={styles.typeContainer}>
          {types.map((type) => (
            <Pressable
              key={type}
              style={[
                styles.typeButton,
                {
                  backgroundColor: selectedType === type ? theme.primary : theme.backgroundDefault,
                  borderColor: selectedType === type ? theme.primary : theme.divider,
                },
              ]}
              onPress={() => setSelectedType(type)}
            >
              <ThemedText 
                style={[
                  styles.typeText,
                  { color: selectedType === type ? "#FFFFFF" : theme.text },
                ]}
              >
                {type}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.label}>Mensagem de Resposta</ThemedText>
        <TextInput
          style={[styles.textArea, { 
            backgroundColor: theme.backgroundDefault,
            color: theme.text,
            borderColor: theme.divider,
          }]}
          placeholder="Digite a mensagem que será enviada automaticamente"
          placeholderTextColor={theme.textSecondary}
          value={response}
          onChangeText={setResponse}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[styles.button, styles.cancelButton, { borderColor: theme.divider }]}
          onPress={() => navigation.goBack()}
        >
          <ThemedText style={{ color: theme.textSecondary }}>Cancelar</ThemedText>
        </Pressable>
        <Pressable
          style={[styles.button, styles.saveButton, { backgroundColor: theme.primary }]}
          onPress={handleSave}
        >
          <ThemedText style={{ color: "#FFFFFF", fontWeight: "600" }}>Salvar</ThemedText>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  input: {
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    padding: Spacing.md,
    fontSize: 16,
  },
  textArea: {
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    padding: Spacing.md,
    fontSize: 16,
    minHeight: 120,
  },
  typeContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  typeButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    alignItems: "center",
  },
  typeText: {
    fontSize: 14,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  button: {
    flex: 1,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  saveButton: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
