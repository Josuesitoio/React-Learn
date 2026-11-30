import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  isDarkMode: boolean;
}

export function SearchBar({
  value,
  onChangeText,
  onClear,
  isDarkMode,
}: SearchBarProps) {
  return (
    <View
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
      ]}
    >
      <TextInput
        testID="search-input"
        value={value}
        onChangeText={onChangeText}
        placeholder="Buscar por título, categoría o descripción..."
        placeholderTextColor={isDarkMode ? '#94A3B8' : '#64748B'}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Buscar en la lista"
        style={[styles.input, isDarkMode ? styles.inputDark : styles.inputLight]}
      />
      {value.length > 0 && (
        <Pressable
          testID="clear-search-button"
          onPress={onClear}
          accessibilityRole="button"
          accessibilityLabel="Limpiar búsqueda"
          style={({ pressed }) => [
            styles.clearButton,
            isDarkMode ? styles.clearButtonDark : styles.clearButtonLight,
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.clearText,
              isDarkMode ? styles.clearTextDark : styles.clearTextLight,
            ]}
          >
            Limpiar
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 8,
  },
  containerLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
  },
  containerDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  inputLight: {
    color: '#0F172A',
  },
  inputDark: {
    color: '#F8FAFC',
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  clearButtonLight: {
    backgroundColor: '#E2E8F0',
  },
  clearButtonDark: {
    backgroundColor: '#334155',
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
  },
  clearTextLight: {
    color: '#1E293B',
  },
  clearTextDark: {
    color: '#F1F5F9',
  },
  pressed: {
    opacity: 0.7,
  },
});
