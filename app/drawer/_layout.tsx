import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerType: 'front',
          drawerStyle: {
            backgroundColor: '#fff',
            width: 250,
          },
        }}
      >
        {/* Your tabs become the main content */}
        <Drawer.Screen name="home" options={{ title: 'Home' }} />
        <Drawer.Screen name="explore" options={{ title: 'Explore Q/A Sets' }} />
        {/* <Drawer.Screen name="src/signin" options={{ title: 'Sign In' }} /> */}
      </Drawer>
    </GestureHandlerRootView>
  );
}
