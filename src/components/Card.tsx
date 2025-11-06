import React, { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

interface CardProps extends PropsWithChildren {
  bordered?: boolean;
}

export const Card = ({ children, bordered = false }: CardProps) => {
  return <View style={[styles.container, bordered && styles.bordered]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#f8fafc',
    marginBottom: 12,
  },
  bordered: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
});
