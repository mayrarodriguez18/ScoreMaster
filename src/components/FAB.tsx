import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';

interface Props {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
}

export const FAB = ({ label, onPress, style }: Props) => {
  return (
    <Pressable 
      style={({ pressed }) => [styles.fab, style, pressed && { opacity: 0.7 }]} 
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fab: {
    backgroundColor: '#2196F3',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  text: { color: 'white', fontSize: 20, fontWeight: 'bold' },
});