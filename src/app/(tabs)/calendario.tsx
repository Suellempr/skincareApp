import { subDays } from 'date-fns';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Calendar } from '../../components/Calendar';
import { Card } from '../../components/Card';
import { RoutineItem } from '../../components/RoutineItem';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { useRoutine } from '../../hooks/useRoutine';
import { formatLongDate, fromDateKey, toDateKey } from '../../utils/date';
import { activeTasksOn, currentStreak, dayStatus, daysWithCareInMonth, progressOn } from '../../utils/routine';

export default function CalendarScreen() {
  const { data, today, now } = useAppData();
  const { toggleTask } = useRoutine();
  const [month, setMonth] = useState(now);
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked ?? today;

  const tasks = activeTasksOn(data.tasks, selected);
  const done = new Set(data.completions[selected] ?? []);
  const future = selected > today;
  const streak = currentStreak(data.completions, now);
  const monthDays = daysWithCareInMonth(data.completions, month);

  const history = Array.from({ length: 14 }, (_, i) => toDateKey(subDays(now, i)))
    .map((key) => ({ key, ...progressOn(data.tasks, data.completions, key) }))
    .filter((d) => d.completed > 0);

  return (
    <Screen>
      <ScreenHeader title="Calendário" subtitle="Sua constância no autocuidado" />
      <Calendar
        month={month}
        selected={selected}
        today={today}
        statusOf={(key) => dayStatus(data.tasks, data.completions, key)}
        onSelect={setPicked}
        onChangeMonth={setMonth}
      />
      <Card>
        <Text style={typography.heading}>Constância</Text>
        <Text style={typography.body}>Dias seguidos com cuidados: {streak}</Text>
        <Text style={typography.body}>Dias com cuidados no mês exibido: {monthDays}</Text>
      </Card>
      <Card>
        <Text style={typography.heading}>{formatLongDate(fromDateKey(selected))}</Text>
        {future ? <Text style={typography.caption}>Esse dia ainda não chegou.</Text> : null}
        {tasks.length === 0 ? <Text style={typography.caption}>Nenhuma atividade nesta data.</Text> : null}
        {/* agrupado por rotina: "Limpeza facial" existe de manhã e à noite */}
        {data.routines.map((routine) => {
          const items = tasks.filter((t) => t.routineId === routine.id);
          if (items.length === 0) return null;
          return (
            <View key={routine.id}>
              <Text style={typography.caption}>{routine.name}</Text>
              {items.map((task) => (
                <RoutineItem
                  key={task.id}
                  task={task}
                  done={done.has(task.id)}
                  onToggle={future ? undefined : () => toggleTask(task.id, selected)}
                />
              ))}
            </View>
          );
        })}
      </Card>
      <Card>
        <Text style={typography.heading}>Últimos 14 dias</Text>
        {history.length === 0 ? <Text style={typography.caption}>Ainda sem cuidados registrados.</Text> : null}
        {history.map((d) => (
          <Text key={d.key} style={typography.body}>
            {formatLongDate(fromDateKey(d.key))}: {d.completed} de {d.total}
          </Text>
        ))}
      </Card>
    </Screen>
  );
}
