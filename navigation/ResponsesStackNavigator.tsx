import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ResponsesScreen from "@/screens/ResponsesScreen";
import EditResponseScreen from "@/screens/EditResponseScreen";
import { getCommonScreenOptions } from "./screenOptions";
import { useTheme } from "@/hooks/useTheme";

const Stack = createNativeStackNavigator();

export default function ResponsesStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={{ ...getCommonScreenOptions({ theme, isDark }) }}>
      <Stack.Screen 
        name="ResponsesList" 
        component={ResponsesScreen}
        options={{ title: "Respostas Automáticas" }}
      />
      <Stack.Screen 
        name="EditResponse" 
        component={EditResponseScreen}
        options={{ 
          headerTransparent: false,
          presentation: "modal",
          title: "Editar Resposta"
        }}
      />
    </Stack.Navigator>
  );
}
