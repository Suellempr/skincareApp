import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { spacing, typography } from '../constants/theme';
import { categoryLabels } from '../data/tips';
import type { Tip } from '../types/Tip';
import { Card } from './Card';

interface TipCardProps {
  tip: Tip;
  onPress: () => void;
  favorite?: boolean;
  /** Texto acima do título; por padrão, a categoria */
  eyebrow?: string;
}

export function TipCard({ tip, onPress, favorite, eyebrow }: TipCardProps) {
  return (
    <Card onPress={onPress} accessibilityLabel={`${tip.title}. ${tip.description}`}>
      <View style={styles.row}>
        <Text style={[typography.caption, styles.grow]}>{eyebrow ?? categoryLabels[tip.category]}</Text>
        {favorite ? <Feather name="heart" size={16} color={colors.rose} /> : null}
      </View>
      <Text style={typography.heading}>{tip.title}</Text>
      <Text style={typography.body}>{tip.description}</Text>
      <Text style={typography.caption}>{tip.readingMinutes} min de leitura</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  grow: { flex: 1 },
});
