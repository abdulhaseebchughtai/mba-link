import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { ScreenContainer, AppHeader, AppCard } from '../../components/core';
import {
  MobileAnniversaryCard,
  MobileSectionHeader,
  MobileServiceRow,
  MobileExpertCTA,
} from '../../components/mobile';
import { MainTabParamList, RootStackParamList } from '../../navigation/types';
import { spacing } from '../../design';

type ServicesNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Services'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function ServicesScreen() {
  const navigation = useNavigation<ServicesNav>();
  const goDemo = () => navigation.navigate('ScheduleDemo');

  return (
    <ScreenContainer>
      <AppHeader
        title="Services"
        subtitle="Customizations, training, and admin support"
      />

      <MobileAnniversaryCard />

      <MobileSectionHeader
        title="Professional services"
        subtitle="Power your school with PowerSchool expertise."
      />

      <AppCard padding="none" style={styles.listCard} elevated>
        <MobileServiceRow
          icon="construct-outline"
          title="Customizations"
          description="Tailored projects built for your district's unique workflows and requirements."
          onPress={goDemo}
        />
        <MobileServiceRow
          icon="school-outline"
          title="Professional development"
          description="Hands-on training for administrators, teachers, and IT teams."
          onPress={goDemo}
        />
        <MobileServiceRow
          icon="headset-outline"
          title="Admin support"
          description="Support plans, reporting, personalized training, and more."
          onPress={goDemo}
          isLast
        />
      </AppCard>

      <MobileExpertCTA onSchedule={goDemo} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  listCard: { marginBottom: spacing.md },
});
