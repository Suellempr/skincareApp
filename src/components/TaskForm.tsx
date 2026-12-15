import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { spacing, typography } from '../constants/theme';
import { useAppData } from '../context/AppDataContext';
import type { TaskInput } from '../hooks/useRoutine';
import { activeSchedule, MAX_ACTIVE_REMINDERS } from '../utils/reminders';
import { isValidTime, maskTime, normalizeTime } from '../utils/time';
import { Button } from './Button';
import { Field } from './Field';
import { SwitchRow } from './SwitchRow';

interface TaskFormProps {
  initial?: TaskInput;
  onSave: (input: TaskInput) => void;
  onCancel: () => void;
}

export function TaskForm({ initial, onSave, onCancel }: TaskFormProps) {
  const { data, enableNotifications } = useAppData();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [time, setTime] = useState(initial?.time ?? '');
  const [remind, setRemind] = useState(initial?.remind ?? false);
  const [message, setMessage] = useState('');

  async function save() {
    const name = title.trim();
    const hour = normalizeTime(time);
    if (!name) return setMessage('Dê um nome à atividade.');
    if (hour && !isValidTime(hour)) return setMessage('Use um horário entre 00:00 e 23:59.');
    if (remind && !hour) return setMessage('Informe o horário do lembrete.');
    if (remind && !initial?.remind && activeSchedule(data).length >= MAX_ACTIVE_REMINDERS) {
      return setMessage(`Limite de ${MAX_ACTIVE_REMINDERS} lembretes ativos.`);
    }
    if (remind && !(await enableNotifications())) {
      return setMessage('Sem permissão para notificar. Desative o lembrete ou libere nos ajustes.');
    }
    onSave({ title: name, time: hour || undefined, remind });
  }

  return (
    <View style={styles.form}>
      <Field label="Atividade" value={title} onChangeText={setTitle} maxLength={60} />
      <Field
        label="Horário (opcional, ex.: 07:30)"
        value={time}
        onChangeText={(text) => setTime(maskTime(text))}
        keyboardType="number-pad"
        maxLength={5}
      />
      <SwitchRow label="Lembrar todos os dias" value={remind} onChange={setRemind} />
      {message ? <Text style={typography.caption} accessibilityLiveRegion="polite">{message}</Text> : null}
      <View style={styles.actions}>
        <Button label="Salvar" onPress={() => void save()} />
        <Button label="Cancelar" variant="secondary" onPress={onCancel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
