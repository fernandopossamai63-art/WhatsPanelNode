import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LogsScreen from "@/screens/LogsScreen";
import { getCommonScreenOptions } from "./screenOptions";
import { useTheme } from "@/hooks/useTheme";

const Stack = createNativeStackNavigator();

export default function LogsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={{ ...getCommonScreenOptions({ theme, isDark }) }}>
      <Stack.Screen 
        name="LogsList" 
        component={LogsScreen}
        options={{ title: "Logs de Atividade" }}
      />
    </Stack.Navigator>
  );
}
