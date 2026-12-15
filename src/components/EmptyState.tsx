import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { radius, spacing, typography } from '../constants/theme';
import { Card } from './Card';

export type IconName = ComponentProps<typeof Feather>['name'];

interface EmptyStateProps {
  icon: IconName;
  title: string;
  message: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <Card>
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Feather name={icon} size={22} color={colors.brown} />
        </View>
        <Text style={[typography.heading, styles.center]}>{title}</Text>
        <Text style={[typography.caption, styles.center]}>{message}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.beige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { textAlign: 'center' },
});
