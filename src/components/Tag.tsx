import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface TagProps {
  label: string;
}

export const Tag = ({ label }: TagProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#1d4ed8',
    marginRight: 6,
    marginBottom: 6,
  },
  text: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});
