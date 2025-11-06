import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const ClientManagement = () => {
  const { clients, services, professionals, addClient } = useAppData();
  const [form, setForm] = useState({ name: '', phone: '', email: '', photoUrl: '', notes: '' });
  const [selectedClient, setSelectedClient] = useState<string | null>(clients[0]?.id ?? null);

  const selectedData = useMemo(() => clients.find((client) => client.id === selectedClient), [
    clients,
    selectedClient,
  ]);

  const onSubmit = () => {
    if (!form.name.trim()) {
      return;
    }
    addClient({
      name: form.name,
      phone: form.phone,
      email: form.email,
      photoUrl: form.photoUrl,
      notes: form.notes,
    });
    setForm({ name: '', phone: '', email: '', photoUrl: '', notes: '' });
  };

  return (
    <Section
      title="Gestão de clientes"
      description="Cadastre novos clientes, visualize histórico e preferências para personalizar o atendimento."
    >
      <Card bordered>
        <Text style={styles.cardTitle}>Cadastrar cliente</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Nome completo"
            value={form.name}
            onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Telefone"
            value={form.phone}
            onChangeText={(text) => setForm((prev) => ({ ...prev, phone: text }))}
            style={styles.input}
            keyboardType="phone-pad"
          />
          <TextInput
            placeholder="Email"
            value={form.email}
            onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
            style={styles.input}
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Link da foto"
            value={form.photoUrl}
            onChangeText={(text) => setForm((prev) => ({ ...prev, photoUrl: text }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Observações e preferências"
            value={form.notes}
            onChangeText={(text) => setForm((prev) => ({ ...prev, notes: text }))}
            style={[styles.input, styles.inputMultiline]}
            multiline
            numberOfLines={3}
          />
          <Pressable style={styles.submitButton} onPress={onSubmit}>
            <Text style={styles.submitText}>Salvar cliente</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Clientes ativos</Text>
        <FlatList
          data={clients}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalList}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedClient(item.id)}
              style={[styles.clientCard, selectedClient === item.id && styles.clientCardActive]}
            >
              {item.photoUrl ? <Image source={{ uri: item.photoUrl }} style={styles.avatar} /> : null}
              <Text style={styles.clientName}>{item.name}</Text>
              <Text style={styles.clientSecondary}>{item.phone}</Text>
              <Text style={styles.clientSecondary}>{item.email}</Text>
              <Text style={[styles.clientSecondary, styles.clientPoints]}>
                Pontos: {item.loyaltyPoints}
              </Text>
            </Pressable>
          )}
        />
      </Card>

      {selectedData ? (
        <Card bordered>
          <Text style={styles.cardTitle}>Histórico e preferências</Text>
          <Text style={styles.sectionLabel}>Observações</Text>
          <Text style={styles.sectionValue}>
            {selectedData.notes?.trim() ? selectedData.notes : 'Sem observações registradas.'}
          </Text>

          <Text style={[styles.sectionLabel, styles.sectionSpacing]}>Últimos atendimentos</Text>
          {selectedData.visitHistory.length === 0 ? (
            <Text style={styles.sectionValue}>Nenhum atendimento realizado até o momento.</Text>
          ) : (
            selectedData.visitHistory.map((visit) => {
              const service = services.find((svc) => svc.id === visit.serviceId);
              const professional = professionals.find((pro) => pro.id === visit.professionalId);
              return (
                <View key={visit.id} style={styles.visitItem}>
                  <Text style={styles.visitTitle}>{service?.name ?? 'Serviço'}</Text>
                  <Text style={styles.visitSubtitle}>
                    {visit.date} • {professional?.name ?? 'Profissional'}
                  </Text>
                  {visit.notes ? <Text style={styles.visitNotes}>{visit.notes}</Text> : null}
                </View>
              );
            })
          )}
        </Card>
      ) : null}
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
    gap: 12,
  },
  input: {
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  inputMultiline: {
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  horizontalList: {
    marginHorizontal: -12,
  },
  clientCard: {
    width: 180,
    marginHorizontal: 12,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 16,
  },
  clientCardActive: {
    borderWidth: 2,
    borderColor: '#38bdf8',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 999,
    marginBottom: 12,
  },
  clientName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  clientSecondary: {
    color: '#cbd5f5',
    marginTop: 4,
    fontSize: 13,
  },
  clientPoints: {
    marginTop: 12,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 13,
    textTransform: 'uppercase',
    color: '#64748b',
    letterSpacing: 1,
  },
  sectionValue: {
    marginTop: 6,
    color: '#0f172a',
    fontSize: 15,
    lineHeight: 22,
  },
  sectionSpacing: {
    marginTop: 16,
  },
  visitItem: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
  },
  visitTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  visitSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#475569',
  },
  visitNotes: {
    marginTop: 6,
    fontSize: 13,
    color: '#1d4ed8',
  },
});
