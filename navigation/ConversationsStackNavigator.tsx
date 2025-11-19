import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ConversationsScreen from "@/screens/ConversationsScreen";
import ChatScreen from "@/screens/ChatScreen";
import { getCommonScreenOptions } from "./screenOptions";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";

const Stack = createNativeStackNavigator();

export default function ConversationsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={{ ...getCommonScreenOptions({ theme, isDark }) }}>
      <Stack.Screen 
        name="ConversationsList" 
        component={ConversationsScreen}
        options={{
          headerTitle: () => <HeaderTitle title="WhatsApp Bot" />
        }}
      />
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{ headerTransparent: false }}
      />
    </Stack.Navigator>
  );
}
