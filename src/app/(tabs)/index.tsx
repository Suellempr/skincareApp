import { Feather } from '@expo/vector-icons';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '../../components/Card';
import { ProgressCard } from '../../components/ProgressCard';
import { RoutineCard } from '../../components/RoutineCard';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { TipCard } from '../../components/TipCard';
import { colors } from '../../constants/colors';
import { spacing, typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { tips } from '../../data/tips';
import { useDailyProgress } from '../../hooks/useDailyProgress';
import { useRoutine } from '../../hooks/useRoutine';
import { formatLongDate, getGreeting } from '../../utils/date';
import { activeSchedule, upcoming } from '../../utils/reminders';
import { tipOfDay } from '../../utils/tips';

export default function HomeScreen() {
  const router = useRouter();
  const { data, now, today, error } = useAppData();
  const { routines, tasks } = useRoutine();
  const progress = useDailyProgress();

  const done = new Set(data.completions[today] ?? []);
  const tip = tipOfDay(tips, now);
  const reminders = data.preferences.notificationsEnabled
    ? upcoming(activeSchedule(data), format(now, 'HH:mm'))
    : [];
  const name = data.preferences.name.trim();

  return (
    <Screen>
      <ScreenHeader
        title={name ? `${getGreeting(now)}, ${name}!` : `${getGreeting(now)}!`}
        subtitle={formatLongDate(now)}
      />
      {error ? (
        <Card>
          <Text style={typography.body} accessibilityRole="alert">{error}</Text>
        </Card>
      ) : null}
      {tip ? (
        <TipCard
          tip={tip}
          eyebrow="Dica do dia"
          onPress={() => router.push({ pathname: '/dica/[id]', params: { id: tip.id } })}
        />
      ) : null}
      <ProgressCard completed={progress.completed} total={progress.total} />

      {routines
        .filter((r) => r.period !== 'custom' || tasks.some((t) => t.routineId === r.id))
        .map((r) => {
          const items = tasks.filter((t) => t.routineId === r.id);
          const count = items.filter((t) => done.has(t.id)).length;
          return (
            <RoutineCard key={r.id} title={r.name} period={r.period} onPress={() => router.push('/rotina')}>
              <Text style={typography.body}>
                {items.length ? items.map((t) => t.title).join(' · ') : 'Nenhuma atividade'}
              </Text>
              <Text style={typography.caption}>
                {count} de {items.length} concluídos
              </Text>
            </RoutineCard>
          );
        })}

      <Card onPress={() => router.push('/perfil')} accessibilityLabel="Próximos lembretes">
        <Text style={typography.heading}>Próximos lembretes</Text>
        {reminders.length === 0 ? (
          <Text style={typography.caption}>Nenhum lembrete ativo. Toque para configurar.</Text>
        ) : (
          reminders.map((r) => (
            <Text key={r.id} style={typography.body}>
              {r.time} · {r.title}
            </Text>
          ))
        )}
      </Card>

      <Card onPress={() => router.push('/calendario')} accessibilityLabel="Abrir calendário">
        <View style={styles.row}>
          <Feather name="calendar" size={20} color={colors.rose} />
          <Text style={[typography.heading, styles.grow]}>Meu calendário</Text>
          <Feather name="chevron-right" size={20} color={colors.brown} />
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  grow: { flex: 1 },
});
