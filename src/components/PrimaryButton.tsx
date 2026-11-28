import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { PressableScale } from './PressableScale';

interface PrimaryButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly accessibilityHint?: string;
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  accessibilityHint,
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={styles.button}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={colors.inverse} size="small" />
        ) : (
          <Text style={styles.label}>{label}</Text>
        )}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 58,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  content: {
    minHeight: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: colors.inverse,
    fontSize: typography.body,
    fontWeight: '700',
    letterSpacing: 0.8,
    textAlign: 'center',
  },
});
