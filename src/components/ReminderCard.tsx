import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { spacing, typography } from '../constants/theme';
import type { Reminder } from '../types/Reminder';
import { isValidTime, maskTime, normalizeTime } from '../utils/time';
import { Card } from './Card';
import { Field } from './Field';
import { IconButton } from './IconButton';
import { SwitchRow } from './SwitchRow';

interface ReminderCardProps {
  reminder: Reminder;
  onToggle: (enabled: boolean) => void;
  onChangeTime: (time: string) => void;
  onRemove?: () => void;
}

export function ReminderCard({ reminder, onToggle, onChangeTime, onRemove }: ReminderCardProps) {
  const [time, setTime] = useState(reminder.time);
  const value = normalizeTime(time);

  function change(text: string) {
    const masked = maskTime(text);
    setTime(masked);
    // Salva assim que o horário fica completo (HH:mm)
    if (masked.length === 5 && isValidTime(masked)) onChangeTime(masked);
  }

  return (
    <Card>
      <View style={styles.row}>
        <View style={styles.grow}>
          <SwitchRow label={reminder.title} value={reminder.enabled} onChange={onToggle} />
        </View>
        {onRemove ? <IconButton icon="trash-2" label={`Excluir ${reminder.title}`} onPress={onRemove} /> : null}
      </View>
      <Field
        label={`Horário de ${reminder.title}`}
        value={time}
        onChangeText={change}
        onBlur={() => {
          if (isValidTime(value)) {
            setTime(value);
            onChangeTime(value);
          } else setTime(reminder.time);
        }}
        keyboardType="number-pad"
        maxLength={5}
      />
      {time.length === 5 && !isValidTime(time) ? (
        <Text style={typography.caption}>Use um horário entre 00:00 e 23:59.</Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  grow: { flex: 1 },
});
