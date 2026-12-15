import { addMonths, eachDayOfInterval, endOfMonth, format, getDay, startOfMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import { formatLongDate, toDateKey } from '../utils/date';
import type { DayStatus } from '../utils/routine';
import { Card } from './Card';
import { IconButton } from './IconButton';

interface CalendarProps {
  month: Date;
  selected: string;
  today: string;
  statusOf: (dateKey: string) => DayStatus;
  onSelect: (dateKey: string) => void;
  onChangeMonth: (month: Date) => void;
}

const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const statusLabel: Record<DayStatus, string> = {
  none: '',
  partial: ', alguns cuidados feitos',
  full: ', todos os cuidados feitos',
};

export function Calendar({ month, selected, today, statusOf, onSelect, onChangeMonth }: CalendarProps) {
  const first = startOfMonth(month);
  const days = eachDayOfInterval({ start: first, end: endOfMonth(month) });

  return (
    <Card>
      <View style={styles.header}>
        <IconButton icon="chevron-left" label="Mês anterior" onPress={() => onChangeMonth(addMonths(first, -1))} />
        <Text style={[typography.heading, styles.month]}>
          {format(month, "MMMM 'de' yyyy", { locale: ptBR })}
        </Text>
        <IconButton icon="chevron-right" label="Próximo mês" onPress={() => onChangeMonth(addMonths(first, 1))} />
      </View>
      <View style={styles.grid}>
        {weekDays.map((d, i) => (
          <Text key={i} style={[typography.caption, styles.cell, styles.weekDay]}>
            {d}
          </Text>
        ))}
        {/* espaços até o dia da semana em que o mês começa */}
        {Array.from({ length: getDay(first) }, (_, i) => (
          <View key={`empty-${i}`} style={styles.cell} />
        ))}
        {days.map((day) => {
          const key = toDateKey(day);
          const status = statusOf(key);
          return (
            <Pressable
              key={key}
              style={styles.cell}
              onPress={() => onSelect(key)}
              accessibilityRole="button"
              accessibilityState={{ selected: key === selected }}
              accessibilityLabel={`${formatLongDate(day)}${statusLabel[status]}`}
            >
              <View style={[styles.day, key === today && styles.today, key === selected && styles.selected]}>
                <Text style={styles.number}>{day.getDate()}</Text>
                <View
                  style={[
                    styles.dot,
                    status === 'partial' && styles.partial,
                    status === 'full' && styles.full,
                  ]}
                />
              </View>
            </Pressable>
          );
        })}
      </View>
      <Text style={typography.caption}>Ponto vazado: parte da rotina · ponto cheio: rotina completa</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center' },
  month: { flex: 1, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, height: 46, alignItems: 'center', justifyContent: 'center' },
  weekDay: { textAlign: 'center', height: 24 },
  day: { width: 40, height: 42, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', gap: 2 },
  today: { borderWidth: 1, borderColor: colors.rose },
  selected: { backgroundColor: colors.beige },
  number: { color: colors.text, fontSize: 15 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  partial: { borderWidth: 1, borderColor: colors.rose },
  full: { backgroundColor: colors.rose },
});
