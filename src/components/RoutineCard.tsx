import { Feather } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { spacing, typography } from '../constants/theme';
import type { RoutinePeriod } from '../types/Routine';
import { Card } from './Card';
import type { IconName } from './EmptyState';

const icons: Record<RoutinePeriod, IconName> = { morning: 'sun', night: 'moon', custom: 'star' };

interface RoutineCardProps {
  title: string;
  period: RoutinePeriod;
  children: ReactNode;
  onPress?: () => void;
  /** Botões ao lado do título */
  actions?: ReactNode;
}

export function RoutineCard({ title, period, children, onPress, actions }: RoutineCardProps) {
  return (
    <Card onPress={onPress} accessibilityLabel={title}>
      <View style={styles.header}>
        <Feather name={icons[period]} size={20} color={colors.rose} />
        <Text style={[typography.heading, styles.title]}>{title}</Text>
        {actions}
      </View>
      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1 },
});
