import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { TechItem } from '../data/items';

interface ItemCardProps {
  item: TechItem;
  isDarkMode: boolean;
}

export function ItemCard({ item, isDarkMode }: ItemCardProps) {
  return (
    <View
      testID={`item-card-${item.id}`}
      style={[
        styles.card,
        isDarkMode ? styles.cardDark : styles.cardLight,
      ]}
    >
      <View style={styles.headerRow}>
        <Text
          style={[
            styles.title,
            isDarkMode ? styles.titleDark : styles.titleLight,
          ]}
        >
          {item.title}
        </Text>
        <View
          style={[
            styles.badge,
            isDarkMode ? styles.badgeDark : styles.badgeLight,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              isDarkMode ? styles.badgeTextDark : styles.badgeTextLight,
            ]}
          >
            {item.category}
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.description,
          isDarkMode ? styles.descriptionDark : styles.descriptionLight,
        ]}
      >
        {item.description}
      </Text>

      <Text
        style={[
          styles.level,
          isDarkMode ? styles.levelDark : styles.levelLight,
        ]}
      >
        Nivel: {item.level}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
  },
  cardDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
  },
  titleLight: {
    color: '#0F172A',
  },
  titleDark: {
    color: '#F8FAFC',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeLight: {
    backgroundColor: '#DBEAFE',
  },
  badgeDark: {
    backgroundColor: '#1D4ED8',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  badgeTextLight: {
    color: '#1E40AF',
  },
  badgeTextDark: {
    color: '#EFF6FF',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  descriptionLight: {
    color: '#475569',
  },
  descriptionDark: {
    color: '#CBD5E1',
  },
  level: {
    fontSize: 12,
    fontWeight: '600',
  },
  levelLight: {
    color: '#64748B',
  },
  levelDark: {
    color: '#94A3B8',
  },
});
