import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { EmptyState } from './src/components/EmptyState';
import { ItemCard } from './src/components/ItemCard';
import { SearchBar } from './src/components/SearchBar';
import { TECH_ITEMS, type TechItem } from './src/data/items';

function ListSeparator() {
  return <View style={styles.separator} />;
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent isDarkMode={isDarkMode} />
    </SafeAreaProvider>
  );
}

interface AppContentProps {
  isDarkMode: boolean;
}

function AppContent({ isDarkMode }: AppContentProps) {
  const safeAreaInsets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (!normalizedQuery) {
      return TECH_ITEMS;
    }

    return TECH_ITEMS.filter(
      item =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const renderItem = ({ item }: { item: TechItem }) => (
    <ItemCard item={item} isDarkMode={isDarkMode} />
  );

  return (
    <View
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
        {
          paddingTop: safeAreaInsets.top + 16,
          paddingBottom: safeAreaInsets.bottom,
          paddingLeft: safeAreaInsets.left + 16,
          paddingRight: safeAreaInsets.right + 16,
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            isDarkMode ? styles.headingDark : styles.headingLight,
          ]}
        >
          Conceptos de React
        </Text>
        <Text
          style={[
            styles.subheading,
            isDarkMode ? styles.subheadingDark : styles.subheadingLight,
          ]}
        >
          Escribe en el buscador para actualizar el estado y filtrar la lista.
        </Text>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={handleClearSearch}
        isDarkMode={isDarkMode}
      />

      <View style={styles.statusRow}>
        <Text
          testID="results-count"
          style={[
            styles.statusText,
            isDarkMode ? styles.statusTextDark : styles.statusTextLight,
          ]}
        >
          Mostrando {filteredItems.length} de {TECH_ITEMS.length} elementos
        </Text>

        {normalizedQuery.length > 0 && (
          <View
            testID="active-filter-badge"
            style={[
              styles.activeFilterPill,
              isDarkMode
                ? styles.activeFilterPillDark
                : styles.activeFilterPillLight,
            ]}
          >
            <Text
              style={[
                styles.activeFilterText,
                isDarkMode
                  ? styles.activeFilterTextDark
                  : styles.activeFilterTextLight,
              ]}
            >
              Filtro: "{searchQuery.trim()}"
            </Text>
          </View>
        )}
      </View>

      <FlatList
        testID="items-list"
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={ListSeparator}
        ListEmptyComponent={
          <EmptyState
            query={searchQuery.trim()}
            onReset={handleClearSearch}
            isDarkMode={isDarkMode}
          />
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#F1F5F9',
  },
  containerDark: {
    backgroundColor: '#0F172A',
  },
  header: {
    marginBottom: 16,
    gap: 4,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
  },
  headingLight: {
    color: '#0F172A',
  },
  headingDark: {
    color: '#F8FAFC',
  },
  subheading: {
    fontSize: 14,
    lineHeight: 20,
  },
  subheadingLight: {
    color: '#475569',
  },
  subheadingDark: {
    color: '#94A3B8',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 12,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  statusTextLight: {
    color: '#475569',
  },
  statusTextDark: {
    color: '#CBD5E1',
  },
  activeFilterPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  activeFilterPillLight: {
    backgroundColor: '#DCFCE7',
  },
  activeFilterPillDark: {
    backgroundColor: '#14532D',
  },
  activeFilterText: {
    fontSize: 12,
    fontWeight: '600',
  },
  activeFilterTextLight: {
    color: '#166534',
  },
  activeFilterTextDark: {
    color: '#DCFCE7',
  },
  listContent: {
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
});

export default App;
