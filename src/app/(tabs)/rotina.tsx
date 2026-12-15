import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import { IconButton } from '../../components/IconButton';
import { RoutineCard } from '../../components/RoutineCard';
import { RoutineItem } from '../../components/RoutineItem';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { TaskForm } from '../../components/TaskForm';
import { spacing, typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { useRoutine } from '../../hooks/useRoutine';
import { confirm } from '../../utils/confirm';

/** Qual formulário está aberto: um por vez. */
type Editing =
  | { type: 'newTask'; routineId: string }
  | { type: 'task'; id: string }
  | { type: 'routine'; id?: string }
  | null;

export default function RoutineScreen() {
  const { data, today } = useAppData();
  const routine = useRoutine();
  const [editing, setEditing] = useState<Editing>(null);
  const [name, setName] = useState('');
  const done = new Set(data.completions[today] ?? []);
  const close = () => setEditing(null);

  function saveRoutine() {
    const value = name.trim();
    if (!value || editing?.type !== 'routine') return;
    if (editing.id) routine.renameRoutine(editing.id, value);
    else routine.addRoutine(value);
    close();
  }

  const routineForm = (
    <View style={styles.form}>
      <Field label="Nome da rotina" value={name} onChangeText={setName} maxLength={40} />
      <View style={styles.actions}>
        <Button label="Salvar" onPress={saveRoutine} />
        <Button label="Cancelar" variant="secondary" onPress={close} />
      </View>
    </View>
  );

  return (
    <Screen>
      <ScreenHeader title="Minha rotina" subtitle="Toque para marcar os cuidados de hoje" />

      {routine.routines.map((r) => {
        const tasks = routine.tasks.filter((t) => t.routineId === r.id);
        return (
          <RoutineCard
            key={r.id}
            title={r.name}
            period={r.period}
            actions={
              r.period === 'custom' ? (
                <>
                  <IconButton
                    icon="edit-2"
                    label={`Renomear ${r.name}`}
                    onPress={() => {
                      setName(r.name);
                      setEditing({ type: 'routine', id: r.id });
                    }}
                  />
                  <IconButton
                    icon="trash-2"
                    label={`Excluir rotina ${r.name}`}
                    onPress={() =>
                      confirm('Excluir rotina?', 'O histórico é mantido.', () => routine.removeRoutine(r.id))
                    }
                  />
                </>
              ) : undefined
            }
          >
            {editing?.type === 'routine' && editing.id === r.id ? routineForm : null}
            {tasks.length === 0 ? <Text style={typography.caption}>Nenhuma atividade ainda.</Text> : null}
            {tasks.map((task) =>
              editing?.type === 'task' && editing.id === task.id ? (
                <TaskForm
                  key={task.id}
                  initial={task}
                  onCancel={close}
                  onSave={(input) => {
                    routine.editTask(task.id, input);
                    close();
                  }}
                />
              ) : (
                <RoutineItem
                  key={task.id}
                  task={task}
                  done={done.has(task.id)}
                  onToggle={() => routine.toggleTask(task.id, today)}
                  onEdit={() => setEditing({ type: 'task', id: task.id })}
                  onRemove={() =>
                    confirm('Excluir atividade?', task.title, () => routine.removeTask(task.id))
                  }
                />
              ),
            )}
            {editing?.type === 'newTask' && editing.routineId === r.id ? (
              <TaskForm
                onCancel={close}
                onSave={(input) => {
                  routine.addTask(r.id, input);
                  close();
                }}
              />
            ) : (
              <Button
                variant="secondary"
                label="Adicionar atividade"
                onPress={() => setEditing({ type: 'newTask', routineId: r.id })}
              />
            )}
          </RoutineCard>
        );
      })}

      {editing?.type === 'routine' && !editing.id ? (
        <Card>{routineForm}</Card>
      ) : (
        <Button
          label="Criar rotina personalizada"
          onPress={() => {
            setName('');
            setEditing({ type: 'routine' });
          }}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
