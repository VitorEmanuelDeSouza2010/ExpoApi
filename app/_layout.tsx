import { Stack } from 'expo-router';
import { StackScreen } from 'react-native-screens';

export default function RootLayout() {

  return (
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name='list' options={{ headerShown: false}} />
        <Stack.Screen
          name="modal/[id]"
          options={{
            presentation: "modal",
          }}
        />
      </Stack>
  );
}
