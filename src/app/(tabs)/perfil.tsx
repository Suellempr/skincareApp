import Constants from 'expo-constants';
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Chip } from '../../components/Chip';
import { Field } from '../../components/Field';
import { ReminderCard } from '../../components/ReminderCard';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SwitchRow } from '../../components/SwitchRow';
import { spacing, typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { notificationsSupported } from '../../services/notifications';
import type { Reminder, ReminderKind } from '../../types/Reminder';
import { confirm } from '../../utils/confirm';
import { activeSchedule, MAX_ACTIVE_REMINDERS } from '../../utils/reminders';

export default function ProfileScreen() {
  const { data, update, enableNotifications, resetAll } = useAppData();
  const { preferences, reminders } = data;
  const [message, setMessage] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newKind, setNewKind] = useState<ReminderKind>('bodyHydration');
  const [version, setVersion] = useState(0); // recria os campos após apagar os dados

  const change = (id: string, patch: Partial<Reminder>) =>
    update('reminders', (list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  async function turnOn(): Promise<boolean> {
    const ok = await enableNotifications();
    setMessage(
      ok
        ? ''
        : notificationsSupported
          ? 'Permissão negada. Libere as notificações nos ajustes do aparelho.'
          : 'Notificações não funcionam na versão web.',
    );
    return ok;
  }

  async function toggleReminder(id: string, enabled: boolean) {
    if (enabled) {
      if (activeSchedule(data).length >= MAX_ACTIVE_REMINDERS) {
        return setMessage(`Limite de ${MAX_ACTIVE_REMINDERS} lembretes ativos.`);
      }
      if (!(await turnOn())) return;
    }
    change(id, { enabled });
  }

  function addReminder() {
    const title = newKind === 'bodyHydration' ? newTitle.trim() || 'Hidratar o corpo' : newTitle.trim();
    if (!title) return setMessage('Dê um nome ao lembrete.');
    // Nasce desligado: a pessoa ajusta o horário e depois ativa.
    update('reminders', (list) => [
      ...list,
      { id: `r-${Date.now()}`, kind: newKind, title, time: '10:00', enabled: false },
    ]);
    setNewTitle('');
    setMessage('Lembrete criado. Ajuste o horário e ative.');
  }

  const taskReminders = data.tasks.filter((t) => t.remind && !t.archivedAt);

  return (
    <Screen>
      <ScreenHeader title="Perfil" subtitle="Preferências e lembretes" />

      <Card>
        <Text style={typography.heading}>Preferências</Text>
        <Field
          key={version}
          label="Como você quer ser chamada(o)?"
          defaultValue={preferences.name}
          onChangeText={(name) => update('preferences', (p) => ({ ...p, name }))}
          maxLength={30}
        />
        <SwitchRow
          label="Notificações"
          value={preferences.notificationsEnabled}
          onChange={(on) => {
            if (on) void turnOn();
            else update('preferences', (p) => ({ ...p, notificationsEnabled: false }));
          }}
        />
        <SwitchRow
          label="Som nas notificações"
          value={preferences.notificationSound}
          onChange={(notificationSound) => update('preferences', (p) => ({ ...p, notificationSound }))}
        />
        {message ? <Text style={typography.caption} accessibilityLiveRegion="polite">{message}</Text> : null}
        {message.startsWith('Permissão') ? (
          <Button label="Abrir ajustes" variant="secondary" onPress={() => void Linking.openSettings()} />
        ) : null}
      </Card>

      <Text style={typography.heading}>Lembretes diários</Text>
      {!preferences.notificationsEnabled ? (
        <Text style={typography.caption}>Com as notificações desligadas, nenhum aviso é enviado.</Text>
      ) : null}
      {reminders.map((r) => (
        <ReminderCard
          key={`${r.id}-${version}`}
          reminder={r}
          onToggle={(on) => void toggleReminder(r.id, on)}
          onChangeTime={(time) => change(r.id, { time })}
          onRemove={
            r.kind === 'custom' || r.kind === 'bodyHydration'
              ? () => update('reminders', (list) => list.filter((i) => i.id !== r.id))
              : undefined
          }
        />
      ))}
      {taskReminders.length > 0 ? (
        <Card>
          <Text style={typography.heading}>Das atividades</Text>
          {taskReminders.map((t) => (
            <Text key={t.id} style={typography.body}>
              {t.time} · {t.title}
            </Text>
          ))}
          <Text style={typography.caption}>Altere em Minha rotina.</Text>
        </Card>
      ) : null}

      <Card>
        <Text style={typography.heading}>Novo lembrete</Text>
        <View style={styles.chips}>
          <Chip label="Hidratação corporal" selected={newKind === 'bodyHydration'} onPress={() => setNewKind('bodyHydration')} />
          <Chip label="Personalizado" selected={newKind === 'custom'} onPress={() => setNewKind('custom')} />
        </View>
        <Field label="Nome do lembrete" value={newTitle} onChangeText={setNewTitle} maxLength={40} />
        <Button label="Adicionar lembrete" onPress={addReminder} />
      </Card>

      <Card>
        <Text style={typography.heading}>Sobre o app</Text>
        <Text style={typography.body}>Skincare & Autocuidado, versão {Constants.expoConfig?.version ?? '1.0.0'}</Text>
        <Text style={typography.caption}>
          Seus dados ficam somente neste aparelho. O conteúdo é educativo e não substitui um dermatologista.
        </Text>
      </Card>

      <Button
        label="Apagar todos os dados"
        variant="secondary"
        onPress={() =>
          confirm('Apagar tudo?', 'Rotinas, histórico, diário e preferências serão removidos.', () => {
            void resetAll().then(() => {
              setVersion((v) => v + 1);
              setMessage('Dados apagados.');
            });
          })
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
