import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { spacing, typography } from '../constants/theme';
import type { RoutineTask } from '../types/Routine';
import { IconButton } from './IconButton';

interface RoutineItemProps {
  task: RoutineTask;
  done: boolean;
  onToggle?: () => void;
  onEdit?: () => void;
  onRemove?: () => void;
}

export function RoutineItem({ task, done, onToggle, onEdit, onRemove }: RoutineItemProps) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        disabled={!onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done, disabled: !onToggle }}
        aria-checked={done}
        accessibilityLabel={task.title}
        style={styles.main}
      >
        <Feather name={done ? 'check-circle' : 'circle'} size={22} color={done ? colors.rose : colors.brown} />
        <View style={styles.texts}>
          <Text style={[typography.body, done && styles.done]}>{task.title}</Text>
          {task.time ? (
            <Text style={typography.caption}>
              {task.time}
              {task.remind ? ' · com lembrete' : ''}
            </Text>
          ) : null}
        </View>
      </Pressable>
      {onEdit ? <IconButton icon="edit-2" label={`Editar ${task.title}`} onPress={onEdit} /> : null}
      {onRemove ? <IconButton icon="trash-2" label={`Excluir ${task.title}`} onPress={onRemove} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 44 },
  texts: { flex: 1 },
  done: { textDecorationLine: 'line-through', color: colors.brown },
});
