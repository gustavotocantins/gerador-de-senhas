import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

const confirmationChannels = [
  { id: 'notification', label: 'Notificação push' },
  { id: 'sms', label: 'SMS' },
  { id: 'whatsapp', label: 'WhatsApp' },
] as const;

export const ScheduleManagement = () => {
  const { clients, professionals, services, appointments, scheduleAppointment, cancelAppointment } =
    useAppData();
  const [form, setForm] = useState({
    clientId: clients[0]?.id ?? '',
    professionalId: professionals[0]?.id ?? '',
    serviceId: services[0]?.id ?? '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    confirmationChannel: 'notification' as (typeof confirmationChannels)[number]['id'],
  });

  const availableSlots = useMemo(() => {
    const selectedProfessional = professionals.find((pro) => pro.id === form.professionalId);
    if (!selectedProfessional) {
      return [];
    }
    const startHour = Number(selectedProfessional.availability.startTime.split(':')[0]);
    const endHour = Number(selectedProfessional.availability.endTime.split(':')[0]);
    const slots: string[] = [];
    for (let hour = startHour; hour < endHour; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
  }, [form.professionalId, professionals]);

  const onSchedule = () => {
    if (!form.clientId || !form.professionalId || !form.serviceId) {
      return;
    }
    scheduleAppointment({
      clientId: form.clientId,
      professionalId: form.professionalId,
      serviceId: form.serviceId,
      date: form.date,
      time: form.time,
      confirmationChannel: form.confirmationChannel,
      status: 'confirmed',
    });
  };

  return (
    <Section
      title="Agendamento online"
      description="Faça reservas com seleção de barbeiro, serviço e horário disponível, com confirmação automática."
    >
      <Card bordered>
        <Text style={styles.cardTitle}>Novo agendamento</Text>
        <View style={styles.formRow}>
          <Text style={styles.inputLabel}>Cliente</Text>
          <View style={styles.optionGrid}>
            {clients.map((client) => (
              <Pressable
                key={client.id}
                style={[styles.optionButton, form.clientId === client.id && styles.optionButtonActive]}
                onPress={() => setForm((prev) => ({ ...prev, clientId: client.id }))}
              >
                <Text style={[styles.optionText, form.clientId === client.id && styles.optionTextActive]}>
                  {client.name}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.inputLabel}>Profissional</Text>
          <View style={styles.optionGrid}>
            {professionals.map((professional) => (
              <Pressable
                key={professional.id}
                style={[
                  styles.optionButton,
                  form.professionalId === professional.id && styles.optionButtonActive,
                ]}
                onPress={() => setForm((prev) => ({ ...prev, professionalId: professional.id }))}
              >
                <Text
                  style={[styles.optionText, form.professionalId === professional.id && styles.optionTextActive]}
                >
                  {professional.name}
                </Text>
                <Text style={styles.optionSubtitle}>{professional.specialties.join(' • ')}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.inputLabel}>Serviço</Text>
          <View style={styles.optionGrid}>
            {services.map((service) => (
              <Pressable
                key={service.id}
                style={[styles.optionButton, form.serviceId === service.id && styles.optionButtonActive]}
                onPress={() => setForm((prev) => ({ ...prev, serviceId: service.id }))}
              >
                <Text style={[styles.optionText, form.serviceId === service.id && styles.optionTextActive]}>
                  {service.name}
                </Text>
                <Text style={styles.optionSubtitle}>
                  {service.duration} min • R$ {service.price.toFixed(2)}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.inputLabel}>Data</Text>
          <TextInput
            style={styles.input}
            value={form.date}
            onChangeText={(date) => setForm((prev) => ({ ...prev, date }))}
            placeholder="AAAA-MM-DD"
          />

          <Text style={styles.inputLabel}>Horário disponível</Text>
          <View style={styles.slotGrid}>
            {availableSlots.map((slot) => (
              <Pressable
                key={slot}
                style={[styles.slotButton, form.time === slot && styles.slotButtonActive]}
                onPress={() => setForm((prev) => ({ ...prev, time: slot }))}
              >
                <Text style={[styles.slotText, form.time === slot && styles.slotTextActive]}>{slot}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.inputLabel}>Confirmação automática</Text>
          <View style={styles.optionGrid}>
            {confirmationChannels.map((channel) => (
              <Pressable
                key={channel.id}
                style={[styles.optionButton, form.confirmationChannel === channel.id && styles.optionButtonActive]}
                onPress={() => setForm((prev) => ({ ...prev, confirmationChannel: channel.id }))}
              >
                <Text
                  style={[
                    styles.optionText,
                    form.confirmationChannel === channel.id && styles.optionTextActive,
                  ]}
                >
                  {channel.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.submitButton} onPress={onSchedule}>
            <Text style={styles.submitText}>Confirmar agendamento</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Agenda completa</Text>
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const client = clients.find((cli) => cli.id === item.clientId);
            const professional = professionals.find((pro) => pro.id === item.professionalId);
            const service = services.find((svc) => svc.id === item.serviceId);
            return (
              <View style={styles.scheduleItem}>
                <View>
                  <Text style={styles.scheduleTitle}>{service?.name ?? 'Serviço'}</Text>
                  <Text style={styles.scheduleSubtitle}>
                    {item.date} às {item.time} • {professional?.name ?? 'Profissional'}
                  </Text>
                  <Text style={styles.scheduleSubtitle}>Cliente: {client?.name ?? 'N/A'}</Text>
                </View>
                <Pressable onPress={() => cancelAppointment(item.id)}>
                  <Text style={styles.cancelText}>Cancelar</Text>
                </Pressable>
              </View>
            );
          }}
        />
      </Card>
    </Section>
  );
};

const styles = StyleSheet.create({
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  formRow: {
    gap: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    color: '#475569',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  optionButtonActive: {
    backgroundColor: '#1d4ed8',
  },
  optionText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  optionTextActive: {
    color: '#ffffff',
  },
  optionSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: '#e0ecff',
  },
  input: {
    backgroundColor: '#f8fafc',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  slotButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#e2e8f0',
  },
  slotButtonActive: {
    backgroundColor: '#0f172a',
  },
  slotText: {
    color: '#0f172a',
    fontWeight: '600',
  },
  slotTextActive: {
    color: '#f8fafc',
  },
  submitButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  scheduleItem: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#cbd5f5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  scheduleSubtitle: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  cancelText: {
    color: '#ef4444',
    fontWeight: '600',
  },
});
