import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import { Category } from '../types';

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
}

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'All Signal', value: 'all' },
  { label: 'Antigravity', value: 'antigravity' },
  { label: 'Claude', value: 'claude' },
  { label: 'Codex / o1', value: 'codex' },
  { label: 'Quiet Releases', value: 'quiet-releases' },
  { label: 'Viral Audits', value: 'viral-audit' },
  { label: 'Reddit Hypes', value: 'reddit-hypes' },
  { label: 'Skills', value: 'skills' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.value;
          return (
            <TouchableOpacity
              key={cat.value}
              onPress={() => onSelectCategory(cat.value)}
              style={[
                styles.chip,
                isSelected && styles.chipSelected,
              ]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 44,
    backgroundColor: '#09090b',
    borderBottomWidth: 1,
    borderBottomColor: '#18181b',
  },
  scrollContent: {
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
  },
  chipSelected: {
    backgroundColor: '#fafafa',
    borderColor: '#fafafa',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#a1a1aa',
  },
  chipTextSelected: {
    color: '#09090b',
  },
});
