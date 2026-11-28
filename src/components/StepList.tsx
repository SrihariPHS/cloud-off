import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

export function StepList({ steps }: { steps: readonly string[] }) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={step} style={styles.step}>
          <View style={styles.number}>
            <Text style={styles.numberText}>{index + 1}</Text>
          </View>
          <Text style={styles.text}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  number: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.text,
  },
  numberText: {
    color: colors.inverse,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  text: {
    flex: 1,
    color: colors.text,
    fontSize: typography.body,
    lineHeight: 24,
    paddingTop: 2,
  },
});
