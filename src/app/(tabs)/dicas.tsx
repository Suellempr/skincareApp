import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Chip } from '../../components/Chip';
import { EmptyState } from '../../components/EmptyState';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { TipCard } from '../../components/TipCard';
import { spacing } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { categoryLabels, tips } from '../../data/tips';
import type { TipCategory } from '../../types/Tip';

type Filter = 'all' | 'favorites' | TipCategory;

const filters: [Filter, string][] = [
  ['all', 'Todas'],
  ['favorites', 'Favoritas'],
  ...(Object.entries(categoryLabels) as [TipCategory, string][]),
];

export default function TipsScreen() {
  const router = useRouter();
  const { data } = useAppData();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = tips.filter((tip) => {
    if (filter === 'all') return true;
    if (filter === 'favorites') return data.favorites.includes(tip.id);
    return tip.category === filter;
  });

  return (
    <Screen>
      <ScreenHeader title="Dicas" subtitle="Conteúdo educativo, não substitui consulta" />
      <View style={styles.chips}>
        {filters.map(([value, label]) => (
          <Chip key={value} label={label} selected={filter === value} onPress={() => setFilter(value)} />
        ))}
      </View>
      {visible.map((tip) => (
        <TipCard
          key={tip.id}
          tip={tip}
          favorite={data.favorites.includes(tip.id)}
          onPress={() => router.push({ pathname: '/dica/[id]', params: { id: tip.id } })}
        />
      ))}
      {visible.length === 0 ? (
        <EmptyState icon="heart" title="Nada por aqui" message="Abra uma dica e toque em Favoritar." />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
