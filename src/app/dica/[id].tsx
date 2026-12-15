import { useLocalSearchParams } from 'expo-router';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../constants/colors';
import { radius, spacing, typography } from '../../constants/theme';
import { useAppData } from '../../context/AppDataContext';
import { categoryLabels, tips } from '../../data/tips';

export default function TipDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, update } = useAppData();
  const tip = tips.find((t) => t.id === id);

  if (!tip) {
    return (
      <Screen>
        <EmptyState icon="book-open" title="Dica não encontrada" message="Volte e escolha outra." />
      </Screen>
    );
  }

  const favorite = data.favorites.includes(tip.id);
  const source = tip.source;

  return (
    <Screen>
      <ScreenHeader
        title={tip.title}
        subtitle={`${categoryLabels[tip.category]} · ${tip.readingMinutes} min de leitura`}
      />
      <Card>
        {tip.content.map((paragraph) => (
          <Text key={paragraph} style={typography.body}>
            {paragraph}
          </Text>
        ))}
      </Card>
      {tip.needsProfessionalAdvice ? (
        <View style={styles.notice}>
          <Text style={typography.body}>
            Este cuidado depende de cada pele. Procure orientação de um dermatologista.
          </Text>
        </View>
      ) : null}
      <Button
        label={favorite ? 'Remover dos favoritos' : 'Favoritar'}
        onPress={() =>
          update('favorites', (list) =>
            list.includes(tip.id) ? list.filter((f) => f !== tip.id) : [...list, tip.id],
          )
        }
      />
      {source ? (
        <Button
          variant="secondary"
          label={`Fonte: ${source.name}`}
          onPress={() => void Linking.openURL(source.url)}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  notice: { backgroundColor: colors.beige, borderRadius: radius.sm, padding: spacing.md },
});
