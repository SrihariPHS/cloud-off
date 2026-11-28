import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import type { ServiceStatus } from '../domain/progress';
import type { ServiceDefinition } from '../domain/types';
import { colors, radius, spacing, typography } from '../theme';
import { PressableScale } from './PressableScale';
import { StatusBadge } from './StatusBadge';

interface ServiceRowProps {
  readonly service: ServiceDefinition;
  readonly status: ServiceStatus;
  readonly onPress: () => void;
}

export function ServiceRow({ service, status, onPress }: ServiceRowProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${service.title}. ${status.kind}`}
      onPress={onPress}
      style={styles.row}
      scale={0.985}
    >
      <View style={styles.textContainer}>
        <Text style={styles.title}>{service.title}</Text>
        <Text style={styles.summary}>{service.summary}</Text>
        <StatusBadge status={status} />
      </View>
      <Feather name="chevron-right" size={20} color={colors.muted} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  textContainer: {
    flex: 1,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  summary: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 20,
  },
});
