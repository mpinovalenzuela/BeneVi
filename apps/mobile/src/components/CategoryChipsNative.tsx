import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { CategoryResponse } from '@benevi/shared-types';

interface CategoryChipsNativeProps {
  categories: CategoryResponse[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
}

export const CategoryChipsNative: React.FC<CategoryChipsNativeProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          onPress={() => onSelectCategory('')}
          style={[styles.chip, selectedCategoryId === '' && styles.chipActive]}
        >
          <Text style={[styles.chipText, selectedCategoryId === '' && styles.chipTextActive]}>
            Todas
          </Text>
        </TouchableOpacity>

        {categories.map((cat) => {
          const isSelected = selectedCategoryId === cat.id;
          const catColor = cat.color || '#6366f1';

          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => onSelectCategory(isSelected ? '' : cat.id)}
              style={[
                styles.chip,
                isSelected && { backgroundColor: `${catColor}30`, borderColor: catColor },
              ]}
            >
              <View style={[styles.colorDot, { backgroundColor: catColor }]} />
              <Text style={[styles.chipText, isSelected && { color: '#ffffff', fontWeight: '800' }]}>
                {cat.nombre}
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
    paddingVertical: 6,
  },
  scrollContent: {
    paddingHorizontal: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#6366f1',
  },
  colorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#cbd5e1',
  },
  chipTextActive: {
    color: '#ffffff',
    fontWeight: '800',
  },
});
