import { Tabs } from 'expo-router';
import { colors } from '@/theme/colors';
import { fontFamilies } from '@/theme/typography';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg.secondary,
          borderTopColor: colors.border.subtle,
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 20,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.accent.red,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarLabelStyle: {
          fontFamily: fontFamilies.sans.medium,
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarLabel: 'Home' }}
      />
      <Tabs.Screen
        name="train"
        options={{ title: 'Train', tabBarLabel: 'Train' }}
      />
      <Tabs.Screen
        name="compete"
        options={{ title: 'Compete', tabBarLabel: 'Compete' }}
      />
      <Tabs.Screen
        name="learn"
        options={{ title: 'Learn', tabBarLabel: 'Learn' }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarLabel: 'Profile' }}
      />
    </Tabs>
  );
}
