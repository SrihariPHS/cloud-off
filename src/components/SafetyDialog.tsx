import { Modal, Platform, StyleSheet, Text, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { colors, radius, spacing, typography } from '../theme';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface SafetyDialogProps {
  readonly visible: boolean;
  readonly onCancel: () => void;
  readonly onContinue: () => void;
}

export function SafetyDialog({ visible, onCancel, onContinue }: SafetyDialogProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Modal
      visible={visible}
      transparent
      animationType={reducedMotion ? 'fade' : 'slide'}
      onRequestClose={onCancel}
      accessibilityViewIsModal
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog} accessibilityViewIsModal>
          {Platform.OS === 'ios' ? <View style={styles.grabber} /> : null}
          <Text style={styles.eyebrow}>BEFORE YOU CONTINUE</Text>
          <Text style={styles.title} accessibilityRole="header">
            Keep a backup first.
          </Text>
          <Text style={styles.body}>
            Turning off backups can put your data at risk. If this phone is lost,
            damaged or replaced, you may not be able to restore it.
          </Text>
          <Text style={styles.body}>
            Disabling sync does not delete copies already stored in the cloud.
            CLOUD OFF never deletes cloud data.
          </Text>
          <View style={styles.actions}>
            <PrimaryButton
              label="I UNDERSTAND"
              onPress={onContinue}
              accessibilityHint="Continuing does not delete cloud data."
            />
            <SecondaryButton label="KEEP A BACKUP FIRST" onPress={onCancel} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  dialog: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xxl,
    gap: spacing.lg,
  },
  grabber: {
    width: 36,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: -spacing.sm,
    marginBottom: spacing.xs,
  },
  eyebrow: {
    color: colors.muted,
    fontSize: typography.caption,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  body: {
    color: colors.text,
    fontSize: typography.body,
    lineHeight: 24,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
});
