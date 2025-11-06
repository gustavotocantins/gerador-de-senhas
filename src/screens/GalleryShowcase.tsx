import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';
import { Tag } from '@components/Tag';

export const GalleryShowcase = () => {
  const { gallery } = useAppData();

  return (
    <Section
      title="Galeria de cortes"
      description="Inspire clientes com fotos recentes, mostrando o estilo e qualidade da barbearia."
    >
      {gallery.map((item) => (
        <Card key={item.id} bordered>
          <Image source={{ uri: item.imageUrl }} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
          {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
          <View style={styles.tagsRow}>
            {item.tags?.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
        </Card>
      ))}
    </Section>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    color: '#475569',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
});
