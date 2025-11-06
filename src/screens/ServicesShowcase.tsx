import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const ServicesShowcase = () => {
  const { services } = useAppData();

  return (
    <Section
      title="Serviços e preços"
      description="Atualize o cardápio da barbearia e apresente detalhes para os clientes escolherem o melhor serviço."
    >
      {services.map((service) => (
        <Card key={service.id} bordered>
          <View style={styles.serviceHeader}>
            <Text style={styles.serviceTitle}>{service.name}</Text>
            <Text style={styles.servicePrice}>R$ {service.price.toFixed(2)}</Text>
          </View>
          <Text style={styles.serviceMeta}>{service.duration} minutos de duração</Text>
          {service.description ? <Text style={styles.serviceDescription}>{service.description}</Text> : null}
        </Card>
      ))}
    </Section>
  );
};

const styles = StyleSheet.create({
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16a34a',
  },
  serviceMeta: {
    marginTop: 8,
    fontSize: 13,
    color: '#475569',
  },
  serviceDescription: {
    marginTop: 10,
    fontSize: 14,
    color: '#0f172a',
    lineHeight: 20,
  },
});
