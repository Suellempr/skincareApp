import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Chip } from '../../components/Chip';
import { EmptyState } from '../../components/EmptyState';
import { Field } from '../../components/Field';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { spacing, typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import type { DiaryEntry, SensationLevel, SkinCondition } from '../../types/Diary';
import { confirm } from '../../utils/confirm';
import { formatLongDate, fromDateKey } from '../../utils/date';

const conditions: Record<SkinCondition, string> = {
  great: 'Ótima',
  good: 'Boa',
  regular: 'Regular',
  sensitive: 'Sensível',
};
const levels = ['Nenhuma', 'Leve', 'Moderada', 'Intensa'];
const levelValues: SensationLevel[] = [0, 1, 2, 3];

function Options<T extends string | number>(props: {
  label: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.group}>
      <Text style={typography.caption}>{props.label}</Text>
      <View style={styles.chips}>
        {props.options.map(([value, text]) => (
          <Chip key={value} label={text} selected={props.value === value} onPress={() => props.onChange(value)} />
        ))}
      </View>
    </View>
  );
}

/** Formulário de um dia. O `key` no pai reinicia os campos ao trocar de data. */
function EntryForm({ date, entry }: { date: string; entry?: DiaryEntry }) {
  const { update } = useAppData();
  const [condition, setCondition] = useState<SkinCondition>(entry?.condition ?? 'good');
  const [dryness, setDryness] = useState<SensationLevel>(entry?.dryness ?? 0);
  const [oiliness, setOiliness] = useState<SensationLevel>(entry?.oiliness ?? 0);
  const [notes, setNotes] = useState(entry?.notes ?? '');
  const [products, setProducts] = useState(entry?.products.join(', ') ?? '');
  const levelOptions = levelValues.map((v): [SensationLevel, string] => [v, levels[v] ?? '']);

  function save() {
    const next: DiaryEntry = {
      date,
      condition,
      dryness,
      oiliness,
      notes: notes.trim(),
      products: products.split(',').map((p) => p.trim()).filter(Boolean),
    };
    update('diary', (diary) => ({ ...diary, [date]: next }));
  }

  return (
    <Card>
      <Text style={typography.heading}>{formatLongDate(fromDateKey(date))}</Text>
      <Options
        label="Como está a pele?"
        options={Object.entries(conditions) as [SkinCondition, string][]}
        value={condition}
        onChange={setCondition}
      />
      <Options label="Ressecamento" options={levelOptions} value={dryness} onChange={setDryness} />
      <Options label="Oleosidade" options={levelOptions} value={oiliness} onChange={setOiliness} />
      <Field label="Produtos utilizados (separe por vírgula)" value={products} onChangeText={setProducts} />
      <Field label="Observações" value={notes} onChangeText={setNotes} multiline maxLength={600} />
      <Button label={entry ? 'Atualizar registro' : 'Salvar registro'} onPress={save} />
      {entry ? <Text style={typography.caption} accessibilityLiveRegion="polite">Registro deste dia salvo.</Text> : null}
    </Card>
  );
}

export default function DiaryScreen() {
  const { data, today, update } = useAppData();
  const [picked, setPicked] = useState<string | null>(null);
  const date = picked ?? today;
  const history = Object.values(data.diary).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Screen>
      <ScreenHeader title="Diário da pele" subtitle="Um registro por dia, sem fotos" />
      <EntryForm key={`${date}-${data.diary[date] ? 'saved' : 'new'}`} date={date} entry={data.diary[date]} />
      {picked ? <Button label="Voltar para hoje" variant="secondary" onPress={() => setPicked(null)} /> : null}

      <Text style={typography.heading}>Registros anteriores</Text>
      {history.length === 0 ? (
        <EmptyState icon="edit-3" title="Nenhum registro ainda" message="Salve o primeiro acima." />
      ) : null}
      {history.map((entry) => (
        <Card key={entry.date}>
          <Text style={typography.heading}>{formatLongDate(fromDateKey(entry.date))}</Text>
          <Text style={typography.body}>
            Pele {conditions[entry.condition].toLowerCase()} · ressecamento{' '}
            {levels[entry.dryness]?.toLowerCase()} · oleosidade {levels[entry.oiliness]?.toLowerCase()}
          </Text>
          {entry.products.length > 0 ? (
            <Text style={typography.caption}>Produtos: {entry.products.join(', ')}</Text>
          ) : null}
          {entry.notes ? <Text style={typography.caption}>{entry.notes}</Text> : null}
          <View style={styles.chips}>
            <Button label="Editar" variant="secondary" onPress={() => setPicked(entry.date)} />
            <Button
              label="Excluir"
              variant="secondary"
              onPress={() =>
                confirm('Excluir registro?', formatLongDate(fromDateKey(entry.date)), () => {
                  update('diary', (diary) => {
                    const next = { ...diary };
                    delete next[entry.date];
                    return next;
                  });
                  setPicked(null);
                })
              }
            />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
