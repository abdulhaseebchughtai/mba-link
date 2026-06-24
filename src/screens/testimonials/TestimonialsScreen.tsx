import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppHeader, AppButton } from '../../components/core';
import { MobileTestimonialCard } from '../../components/mobile/MobileTestimonialCard';
import { MobileSectionHeader } from '../../components/mobile/MobileSectionHeader';
import { ChoiceChip } from '../../components/demo/ChoiceChip';
import {
  TESTIMONIALS,
  TESTIMONIAL_CATEGORIES,
  getTestimonialsByCategory,
} from '../../constants/testimonialsContent';
import { RootStackParamList } from '../../navigation/types';
import { TestimonialCategory } from '../../types';
import { colors, spacing, typography } from '../../design';

type Filter = TestimonialCategory | 'all';

export function TestimonialsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Testimonials'>>();
  const initialFilter = route.params?.category ?? 'all';
  const [filter, setFilter] = useState<Filter>(initialFilter);

  const items = useMemo(() => {
    if (filter === 'all') return TESTIMONIALS;
    return getTestimonialsByCategory(filter);
  }, [filter]);

  const goDemo = () => {
    navigation.goBack();
    navigation.navigate('Main', { screen: 'ScheduleDemo' });
  };

  return (
    <ScreenContainer nestedScrollEnabled>
      <AppHeader
        title="Testimonials"
        subtitle="Real world results"
        showBack
        onBack={() => navigation.goBack()}
      />

      <Text style={styles.intro}>
        MBA helps schools get the most from PowerSchool. We'd love to hear your story —{' '}
        <Text style={styles.link} onPress={goDemo}>
          tell us about it!
        </Text>
      </Text>

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filterRow}
      >
        <ChoiceChip label="All" selected={filter === 'all'} onPress={() => setFilter('all')} horizontal />
        {TESTIMONIAL_CATEGORIES.map((cat) => (
          <ChoiceChip
            key={cat.id}
            label={cat.label}
            selected={filter === cat.id}
            onPress={() => setFilter(cat.id)}
            horizontal
          />
        ))}
      </ScrollView>

      {(filter === 'plugin' || filter === 'all') && items.length > 0 ? (
        <MobileSectionHeader title="Stories" subtitle={`${items.length} testimonial${items.length === 1 ? '' : 's'}`} />
      ) : null}

      {items.map((item) => (
        <MobileTestimonialCard key={item.id} testimonial={item} />
      ))}

      <AppButton title="Share your testimonial" onPress={goDemo} fullWidth style={styles.shareBtn} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  intro: { ...typography.bodySm, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing.md },
  link: { color: colors.secondary, fontWeight: '600' },
  filters: { marginBottom: spacing.lg, flexGrow: 0, maxHeight: 52 },
  filterRow: { flexDirection: 'row', paddingRight: spacing.md, alignItems: 'center' },
  shareBtn: { marginTop: spacing.md, marginBottom: spacing.lg },
});
