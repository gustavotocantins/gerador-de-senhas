import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const InventoryControl = () => {
  const { inventory, updateInventoryItem } = useAppData();
  const [editedValues, setEditedValues] = useState<Record<string, string>>({});

  const onUpdate = (itemId: string) => {
    const value = Number(editedValues[itemId]);
    if (Number.isNaN(value)) {
      return;
    }
    updateInventoryItem(itemId, value);
    setEditedValues((prev) => ({ ...prev, [itemId]: '' }));
  };

  return (
    <Section
      title="Gestão de estoque"
      description="Acompanhe a reposição de produtos, quantidades mínimas e mantenha o estoque sempre em dia."
    >
      <Card bordered>
        <FlatList
          data={inventory}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDetails}>
                  {item.quantity} {item.unit} • mínimo {item.minimum} {item.unit}
                </Text>
                <Text style={styles.itemUpdated}>Atualizado em {item.lastUpdated}</Text>
              </View>
              <View style={styles.itemActions}>
                <TextInput
                  placeholder="Nova quantidade"
                  keyboardType="number-pad"
                  value={editedValues[item.id] ?? ''}
                  onChangeText={(text) => setEditedValues((prev) => ({ ...prev, [item.id]: text }))}
                  style={styles.input}
                />
                <Pressable style={styles.button} onPress={() => onUpdate(item.id)}>
                  <Text style={styles.buttonText}>Atualizar</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </Card>
    </Section>
  );
};

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  itemInfo: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
  },
  itemDetails: {
    marginTop: 4,
    color: '#475569',
  },
  itemUpdated: {
    marginTop: 4,
    fontSize: 12,
    color: '#94a3b8',
  },
  itemActions: {
    width: 140,
    gap: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#0f172a',
  },
  button: {
    backgroundColor: '#1e3a8a',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
