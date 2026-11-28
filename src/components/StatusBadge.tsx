import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  FadeIn,
  LinearTransition,
  useReducedMotion,
} from 'react-native-reanimated';
import { presentStatus } from '../domain/status';
import type { ServiceStatus } from '../domain/progress';
import { colors, radius, spacing, typography } from '../theme';

const STATUS_LAYOUT = LinearTransition.duration(160);

export function StatusBadge({ status }: { status: ServiceStatus }) {
  const presentation = presentStatus(status);
  const reducedMotion = useReducedMotion();
  const icon =
    status.kind === 'off'
      ? 'check-circle'
      : status.kind === 'on'
        ? 'alert-circle'
        : 'minus-circle';
  const key = `${status.kind}-${status.kind === 'off' ? status.verification : ''}`;

  return (
    <Animated.View
      key={key}
      entering={FadeIn.duration(reducedMotion ? 80 : 140)}
      layout={STATUS_LAYOUT}
      style={[styles.badge, styles[presentation.tone]]}
      accessibilityLabel={`Status: ${presentation.label}`}
    >
      <Feather
        name={icon}
        size={13}
        color={
          presentation.tone === 'success'
            ? colors.success
            : presentation.tone === 'warning'
              ? colors.warning
              : colors.muted
        }
      />
      <Text style={[styles.label, styles[`${presentation.tone}Text`]]}>
        {presentation.label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderWidth: StyleSheet.hairlineWidth,
  },
  neutral: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
  },
  success: {
    backgroundColor: colors.successBackground,
    borderColor: colors.successBackground,
  },
  warning: {
    backgroundColor: colors.warningBackground,
    borderColor: colors.warningBackground,
  },
  label: {
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 0.35,
  },
  neutralText: {
    color: colors.muted,
  },
  successText: {
    color: colors.success,
  },
  warningText: {
    color: colors.warning,
  },
});
