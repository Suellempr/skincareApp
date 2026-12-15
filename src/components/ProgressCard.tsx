import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { radius, typography } from '../constants/theme';
import { Card } from './Card';

interface ProgressCardProps {
  completed: number;
  total: number;
}

export function ProgressCard({ completed, total }: ProgressCardProps) {
  const ratio = total > 0 ? completed / total : 0;
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(progress, {
      toValue: ratio,
      duration: 400,
      useNativeDriver: false, // largura não é suportada pelo driver nativo
    }).start();
  }, [progress, ratio]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <Card>
      <Text style={typography.heading}>Progresso de hoje</Text>
      <View
        style={styles.track}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: total, now: completed }}
      >
        <Animated.View style={[styles.fill, { width }]} />
      </View>
      <Text style={typography.caption}>
        {completed} de {total} cuidados realizados
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  track: { height: 10, borderRadius: radius.pill, backgroundColor: colors.beige, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.rose },
});
