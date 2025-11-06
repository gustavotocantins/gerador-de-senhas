import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

const BARBERSHOP_ADDRESS = {
  label: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
  lat: -23.5632107,
  lng: -46.6542502,
};

export const LocationSection = () => {
  const openMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${BARBERSHOP_ADDRESS.lat},${BARBERSHOP_ADDRESS.lng}`;
    Linking.openURL(url);
  };

  return (
    <Section
      title="Localização e rota"
      description="Compartilhe o endereço da barbearia e facilite a navegação dos clientes."
    >
      <Card bordered>
        <Text style={styles.label}>Endereço</Text>
        <Text style={styles.address}>{BARBERSHOP_ADDRESS.label}</Text>
        <Text style={styles.label}>Horário de funcionamento</Text>
        <Text style={styles.value}>Seg a Sex 09h às 21h • Sábado 09h às 18h</Text>
        <Text style={styles.label}>Contato rápido</Text>
        <Text style={styles.value}>Telefone: (11) 3333-4444 • WhatsApp: (11) 98888-7777</Text>
        <Pressable style={styles.button} onPress={openMaps}>
          <Text style={styles.buttonText}>Traçar rota no Google Maps</Text>
        </Pressable>
      </Card>
    </Section>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 8,
  },
  address: {
    marginTop: 6,
    fontSize: 15,
    color: '#0f172a',
    lineHeight: 22,
  },
  value: {
    marginTop: 6,
    fontSize: 14,
    color: '#1f2937',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
