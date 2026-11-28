import { StyleSheet, Switch, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInRight,
  FadeOutLeft,
  useReducedMotion,
} from 'react-native-reanimated';
import { CATEGORIES } from '../domain/catalog';
import type { ServiceStatus } from '../domain/progress';
import type { ServiceDefinition } from '../domain/types';
import { destinationButtonLabel } from '../lib/service-navigation';
import { colors, radius, spacing, typography } from '../theme';
import { PrimaryButton } from './PrimaryButton';
import { ProgressBar } from './ProgressBar';
import { SafetyNote } from './SafetyNote';
import { SecondaryButton } from './SecondaryButton';
import { StatusBadge } from './StatusBadge';
import { StepList } from './StepList';
import { TextButton } from './TextButton';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const STEP_ENTER = FadeInRight.duration(220).easing(EASE_OUT);
const STEP_EXIT = FadeOutLeft.duration(140).easing(EASE_OUT);
const STEP_ENTER_REDUCED = FadeIn.duration(100);

interface FlowStepProps {
  readonly service: ServiceDefinition;
  readonly status: ServiceStatus;
  readonly position: number;
  readonly total: number;
  readonly busy: boolean;
  readonly error: string | null;
  readonly onOpen: () => void;
  readonly onConfirm: () => void;
  readonly onNext: () => void;
  readonly onSkip: () => void;
  readonly onMasterChange: (enabled: boolean) => void;
  readonly onRefresh: () => void;
}

export function FlowStep({
  service,
  status,
  position,
  total,
  busy,
  error,
  onOpen,
  onConfirm,
  onNext,
  onSkip,
  onMasterChange,
  onRefresh,
}: FlowStepProps) {
  const reducedMotion = useReducedMotion();
  const isMaster = service.control.kind === 'androidMasterSync';
  const openLabel = isMaster
    ? status.kind === 'manualRequired'
      ? 'OPEN SETTINGS'
      : null
    : service.control.kind === 'manual'
      ? destinationButtonLabel(service.control.destination)
      : null;
  const showMasterSwitch =
    isMaster &&
    (status.kind === 'on' || (status.kind === 'off' && status.verification === 'os'));
  const confirmationLabel =
    service.control.kind === 'manual'
      ? service.control.confirmationLabel
      : "I'VE TURNED AUTO-SYNC OFF";

  return (
    <Animated.View
      style={styles.container}
      entering={reducedMotion ? STEP_ENTER_REDUCED : STEP_ENTER}
      exiting={reducedMotion ? undefined : STEP_EXIT}
    >
      <View style={styles.progressHeader}>
        <Text style={styles.eyebrow}>
          {position + 1} OF {total}
        </Text>
        <Text style={styles.category}>{CATEGORIES[service.category].title}</Text>
      </View>
      <ProgressBar
        value={(position + 1) / total}
        label={`Cloud shutdown progress: step ${position + 1} of ${total}`}
      />

      <View style={styles.heading}>
        <Text style={styles.title} accessibilityRole="header">
          {service.title}
        </Text>
        <Text style={styles.summary}>{service.summary}</Text>
        <StatusBadge status={status} />
      </View>

      {showMasterSwitch ? (
        <View style={styles.masterCard}>
          <View style={styles.masterText}>
            <Text style={styles.masterTitle}>Android auto-sync</Text>
            <Text style={styles.masterDescription}>
              {status.kind === 'on'
                ? 'Account auto-sync is currently on.'
                : 'Account auto-sync is currently off.'}
            </Text>
          </View>
          <Switch
            accessibilityLabel="Android auto-sync"
            value={status.kind === 'on'}
            disabled={busy}
            onValueChange={onMasterChange}
            trackColor={{ false: colors.surfaceMuted, true: colors.text }}
            thumbColor={colors.inverse}
          />
        </View>
      ) : null}

      <StepList steps={service.steps} />

      {service.note ? <SafetyNote>{service.note}</SafetyNote> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        {openLabel ? (
          <SecondaryButton
            label={openLabel}
            onPress={onOpen}
            disabled={busy}
            accessibilityHint="Returns to this step so you can confirm the change."
          />
        ) : null}

        {isMaster && status.kind === 'off' ? (
          <PrimaryButton label="CONTINUE" onPress={onNext} disabled={busy} />
        ) : isMaster && status.kind === 'manualRequired' ? (
          <PrimaryButton
            label={confirmationLabel}
            onPress={onConfirm}
            disabled={busy}
          />
        ) : !isMaster ? (
          <PrimaryButton
            label={confirmationLabel}
            onPress={onConfirm}
            disabled={busy}
            accessibilityHint="Records your confirmation. CLOUD OFF cannot independently verify this app setting."
          />
        ) : null}

        {isMaster && (status.kind === 'on' || status.kind === 'off') ? (
          <TextButton label="REFRESH VERIFIED STATUS" onPress={onRefresh} />
        ) : null}

        <TextButton label="SKIP FOR NOW" onPress={onSkip} disabled={busy} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xxl,
    paddingBottom: spacing.huge,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  category: {
    color: colors.muted,
    fontSize: typography.caption,
  },
  heading: {
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  summary: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
  masterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  masterText: {
    flex: 1,
    gap: spacing.xs,
  },
  masterTitle: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  masterDescription: {
    color: colors.muted,
    fontSize: typography.small,
    lineHeight: 20,
  },
  error: {
    color: colors.warning,
    fontSize: typography.small,
    lineHeight: 21,
  },
  actions: {
    gap: spacing.md,
  },
});
