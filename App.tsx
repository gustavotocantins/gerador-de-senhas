import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { AppDataProvider } from '@context/AppDataContext';
import { DashboardOverview } from '@screens/DashboardOverview';
import { ClientManagement } from '@screens/ClientManagement';
import { ScheduleManagement } from '@screens/ScheduleManagement';
import { ServicesShowcase } from '@screens/ServicesShowcase';
import { GalleryShowcase } from '@screens/GalleryShowcase';
import { LocationSection } from '@screens/LocationSection';
import { AvailabilityBoard } from '@screens/AvailabilityBoard';
import { FinancialDashboard } from '@screens/FinancialDashboard';
import { InventoryControl } from '@screens/InventoryControl';
import { LoyaltyAndSubscriptions } from '@screens/LoyaltyAndSubscriptions';

const AppContent = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>Barbershop Manager</Text>
        <Text style={styles.subtitle}>
          Plataforma completa para controle de clientes, agenda, finanças e fidelização da sua barbearia.
        </Text>
        <DashboardOverview />
        <ScheduleManagement />
        <ClientManagement />
        <ServicesShowcase />
        <GalleryShowcase />
        <LocationSection />
        <AvailabilityBoard />
        <FinancialDashboard />
        <InventoryControl />
        <LoyaltyAndSubscriptions />
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2024 Barber Pro Tecnologia • Feito com Expo</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <AppDataProvider>
      <AppContent />
    </AppDataProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 24,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    color: '#94a3b8',
  },
});
