import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';

import type { IconName } from '../../components/EmptyState';
import { colors } from '../../constants/colors';

/** A ordem desta lista é a ordem das abas. `name` é o nome do arquivo. */
const tabs: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Início', icon: 'home' },
  { name: 'rotina', title: 'Rotina', icon: 'check-circle' },
  { name: 'calendario', title: 'Calendário', icon: 'calendar' },
  { name: 'dicas', title: 'Dicas', icon: 'book-open' },
  { name: 'diario', title: 'Diário', icon: 'edit-3' },
  { name: 'perfil', title: 'Perfil', icon: 'user' },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.brown,
        tabBarActiveBackgroundColor: colors.cream,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.beige },
        tabBarItemStyle: { paddingHorizontal: 0 }, // cabe "Calendário" em telas estreitas
        tabBarLabelStyle: { fontSize: 9.5 },
        tabBarAllowFontScaling: false,
      }}
    >
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <Feather name={icon} size={22} color={focused ? colors.rose : colors.brown} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
