import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  query: string;
  onReset: () => void;
  isDarkMode: boolean;
}

export function EmptyState({ query, onReset, isDarkMode }: EmptyStateProps) {
  return (
    <View
      testID="empty-state"
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
      ]}
    >
      <Text
        style={[
          styles.title,
          isDarkMode ? styles.titleDark : styles.titleLight,
        ]}
      >
        Sin coincidencias
      </Text>
      <Text
        style={[
          styles.message,
          isDarkMode ? styles.messageDark : styles.messageLight,
        ]}
      >
        No encontramos elementos que coincidan con "{query}".
      </Text>
      <Pressable
        testID="reset-search-button"
        onPress={onReset}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Ver toda la lista</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    padding: 24,
    marginTop: 12,
    gap: 10,
  },
  containerLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
  },
  containerDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  titleLight: {
    color: '#0F172A',
  },
  titleDark: {
    color: '#F8FAFC',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  messageLight: {
    color: '#475569',
  },
  messageDark: {
    color: '#CBD5E1',
  },
  button: {
    marginTop: 4,
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
