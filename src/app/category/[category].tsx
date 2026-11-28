import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Header } from '../../components/Header';
import { SafetyNote } from '../../components/SafetyNote';
import { Screen } from '../../components/Screen';
import { ServiceRow } from '../../components/ServiceRow';
import { CATEGORIES, isCategoryId } from '../../domain/catalog';
import { useCloudOff } from '../../state/CloudOffProvider';
import { colors, spacing, typography } from '../../theme';

export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { services, getStatus } = useCloudOff();
  const categoryId = typeof category === 'string' && isCategoryId(category) ? category : null;

  if (!categoryId) {
    return (
      <Screen>
        <Header title="CLOUD OFF" showBack />
        <View style={styles.empty}>
          <Text style={styles.title}>Category not found.</Text>
        </View>
      </Screen>
    );
  }

  const definition = CATEGORIES[categoryId];
  const categoryServices = services.filter((service) => service.category === categoryId);

  return (
    <Screen>
      <Header title="CLOUD OFF" showBack />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">
            {definition.title}
          </Text>
          <Text style={styles.description}>{definition.description}</Text>
        </View>

        <SafetyNote>
          Only services relevant to this device are shown. A manual confirmation is
          not the same as independent OS verification.
        </SafetyNote>

        <View style={styles.services}>
          {categoryServices.map((service) => (
            <ServiceRow
              key={service.id.value}
              service={service}
              status={getStatus(service)}
              onPress={() =>
                router.push({
                  pathname: '/service/[id]',
                  params: { id: service.id.value },
                })
              }
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.huge,
    gap: spacing.xxl,
  },
  heading: {
    gap: spacing.md,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  description: {
    color: colors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  services: {
    gap: spacing.md,
  },
});
