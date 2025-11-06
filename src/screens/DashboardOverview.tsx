import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Card } from '@components/Card';
import { Section } from '@components/Section';

export const DashboardOverview = () => {
  const { metrics, appointments, services, professionals } = useAppData();

  return (
    <Section
      title="Painel geral"
      description="Acompanhe os indicadores principais da barbearia em tempo real."
    >
      <View style={styles.metricsRow}>
        <MetricCard label="Clientes" value={metrics.totalClients.toString()} accent="#2563eb" />
        <MetricCard label="Atendimentos hoje" value={metrics.todayAppointments.toString()} accent="#10b981" />
        <MetricCard
          label="Faturamento mensal"
          value={`R$ ${metrics.monthlyRevenue.toFixed(2)}`}
          accent="#f97316"
        />
        <MetricCard label="Programa fidelidade" value={metrics.loyaltyMembers.toString()} accent="#a855f7" />
      </View>

      <Card bordered>
        <Text style={styles.cardTitle}>Próximos agendamentos</Text>
        {appointments.slice(0, 5).map((appointment) => {
          const service = services.find((svc) => svc.id === appointment.serviceId);
          const professional = professionals.find((pro) => pro.id === appointment.professionalId);
          return (
            <View key={appointment.id} style={styles.listItem}>
              <View>
                <Text style={styles.listPrimary}>{service?.name ?? 'Serviço'}</Text>
                <Text style={styles.listSecondary}>
                  {professional?.name} • {appointment.date} às {appointment.time}
                </Text>
              </View>
              <StatusPill status={appointment.status} />
            </View>
          );
        })}
      </Card>
    </Section>
  );
};

const MetricCard = ({ label, value, accent }: { label: string; value: string; accent: string }) => (
  <View style={[styles.metricCard, { borderBottomColor: accent }]}> 
    <Text style={styles.metricLabel}>{label}</Text>
    <Text style={styles.metricValue}>{value}</Text>
  </View>
);

const StatusPill = ({ status }: { status: 'confirmed' | 'pending' | 'cancelled' }) => {
  const backgroundColor =
    status === 'confirmed' ? '#dcfce7' : status === 'pending' ? '#fef9c3' : '#fee2e2';
  const color = status === 'confirmed' ? '#16a34a' : status === 'pending' ? '#b45309' : '#b91c1c';

  return (
    <View style={[styles.statusPill, { backgroundColor }]}> 
      <Text style={[styles.statusText, { color }]}>{status === 'confirmed' ? 'Confirmado' : status === 'pending' ? 'Pendente' : 'Cancelado'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  metricCard: {
    flexGrow: 1,
    minWidth: 140,
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 12,
    borderBottomWidth: 3,
  },
  metricLabel: {
    color: '#cbd5f5',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metricValue: {
    marginTop: 8,
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  listPrimary: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '600',
  },
  listSecondary: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
