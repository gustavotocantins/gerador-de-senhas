import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const AvailabilityBoard = () => {
  const { professionals, availabilityView, toggleAvailabilityView, updateAvailability } = useAppData();

  return (
    <Section
      title="Painel dos barbeiros"
      description="Controle agenda diária, semanal ou mensal e ajuste disponibilidade com facilidade."
    >
      <View style={styles.toggleRow}>
        {['daily', 'weekly', 'monthly'].map((view) => (
          <Pressable
            key={view}
            style={[styles.toggleButton, availabilityView === view && styles.toggleButtonActive]}
            onPress={() => toggleAvailabilityView(view as typeof availabilityView)}
          >
            <Text
              style={[styles.toggleText, availabilityView === view && styles.toggleTextActive]}
            >
              {view === 'daily' ? 'Diária' : view === 'weekly' ? 'Semanal' : 'Mensal'}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {professionals.map((professional) => (
          <Card key={professional.id} bordered>
            <Text style={styles.professionalName}>{professional.name}</Text>
            <Text style={styles.professionalMeta}>{professional.specialties.join(' • ')}</Text>
            <Text style={styles.sectionLabel}>Dias de trabalho</Text>
            <Text style={styles.sectionValue}>{professional.availability.workingDays.join(', ')}</Text>
            <Text style={styles.sectionLabel}>Horário</Text>
            <View style={styles.timeRow}>
              <TextInput
                value={professional.availability.startTime}
                onChangeText={(startTime) =>
                  updateAvailability(professional.id, { startTime })
                }
                style={styles.timeInput}
              />
              <Text style={styles.timeSeparator}>até</Text>
              <TextInput
                value={professional.availability.endTime}
                onChangeText={(endTime) => updateAvailability(professional.id, { endTime })}
                style={styles.timeInput}
              />
            </View>
            <Text style={styles.sectionLabel}>Horários bloqueados</Text>
            {professional.availability.blockedSlots.length === 0 ? (
              <Text style={styles.sectionValue}>Nenhum bloqueio cadastrado.</Text>
            ) : (
              professional.availability.blockedSlots.map((slot) => (
                <Text key={slot} style={styles.blockedSlot}>
                  {slot}
                </Text>
              ))
            )}
          </Card>
        ))}
      </ScrollView>
    </Section>
  );
};

const styles = StyleSheet.create({
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: '#e2e8f0',
  },
  toggleButtonActive: {
    backgroundColor: '#1d4ed8',
  },
  toggleText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#ffffff',
  },
  horizontalScroll: {
    marginHorizontal: -4,
  },
  professionalName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  professionalMeta: {
    marginTop: 4,
    fontSize: 13,
    color: '#475569',
  },
  sectionLabel: {
    marginTop: 12,
    fontSize: 12,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionValue: {
    marginTop: 4,
    fontSize: 14,
    color: '#0f172a',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  timeInput: {
    width: 70,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    fontSize: 14,
    color: '#0f172a',
  },
  timeSeparator: {
    color: '#475569',
    fontWeight: '600',
  },
  blockedSlot: {
    marginTop: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    fontWeight: '600',
  },
});
