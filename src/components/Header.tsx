import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { colors, radius, spacing, typography } from '../theme';
import { PressableScale } from './PressableScale';

interface HeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly showBack?: boolean;
  readonly rightLabel?: string;
  readonly onRightPress?: () => void;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  rightLabel,
  onRightPress,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {showBack ? (
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={12}
            onPress={() => router.back()}
            style={styles.backButton}
            scale={0.94}
          >
            <Feather name="arrow-left" size={22} color={colors.text} />
          </PressableScale>
        ) : null}
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.side}>
        {rightLabel && onRightPress ? (
          <PressableScale
            accessibilityRole="button"
            hitSlop={12}
            onPress={onRightPress}
            style={styles.rightButton}
            scale={0.96}
          >
            <Text style={styles.rightLabel}>{rightLabel}</Text>
          </PressableScale>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  side: {
    width: 72,
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.muted,
    fontSize: typography.caption,
    textAlign: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  rightButton: {
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  rightLabel: {
    color: colors.text,
    fontSize: typography.small,
    fontWeight: '600',
  },
});
