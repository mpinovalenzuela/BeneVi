import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { generateDateStripOptions, getPresetDateString, DatePresetKey } from '@benevi/shared-types';

interface DateStripNativeProps {
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
}

export const DateStripNative: React.FC<DateStripNativeProps> = ({ selectedDate, onSelectDate }) => {
  const dateOptions = generateDateStripOptions(14);

  const handlePreset = (presetKey: DatePresetKey) => {
    const targetDate = getPresetDateString(presetKey);
    onSelectDate(targetDate);
  };

  const isFindeSelected = selectedDate === getPresetDateString('finde');

  return (
    <View style={styles.container}>
      {/* Quick Presets */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsContainer}>
        <TouchableOpacity
          onPress={() => handlePreset('hoy')}
          style={[
            styles.presetChip,
            selectedDate === getPresetDateString('hoy') && styles.presetChipActive,
          ]}
        >
          <Text style={[styles.presetText, selectedDate === getPresetDateString('hoy') && styles.presetTextActive]}>
            Hoy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handlePreset('manana')}
          style={[
            styles.presetChip,
            selectedDate === getPresetDateString('manana') && styles.presetChipActive,
          ]}
        >
          <Text style={[styles.presetText, selectedDate === getPresetDateString('manana') && styles.presetTextActive]}>
            Mañana
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handlePreset('finde')}
          style={[
            styles.presetChip,
            styles.presetFinde,
            isFindeSelected && styles.presetFindeActive,
          ]}
        >
          <Text style={[styles.presetText, isFindeSelected ? styles.presetTextFindeActive : styles.presetTextFinde]}>
            ✨ Este Fin de Semana
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Date Strip Days */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stripContainer}>
        {dateOptions.map((opt) => {
          const isSelected = selectedDate === opt.dateString;
          return (
            <TouchableOpacity
              key={opt.dateString}
              onPress={() => onSelectDate(opt.dateString)}
              style={[styles.dayCard, isSelected && styles.dayCardActive]}
            >
              <Text style={[styles.dayName, isSelected && styles.dayNameActive]}>{opt.dayName}</Text>
              <Text style={[styles.dayNumber, isSelected && styles.dayNumberActive]}>{opt.dayNumber}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  presetsContainer: {
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  presetChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    marginRight: 8,
  },
  presetChipActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#6366f1',
  },
  presetText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94a3b8',
  },
  presetTextActive: {
    color: '#ffffff',
  },
  presetFinde: {
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  presetFindeActive: {
    backgroundColor: '#f59e0b',
    borderColor: '#fbbf24',
  },
  presetTextFinde: {
    color: '#fbbf24',
  },
  presetTextFindeActive: {
    color: '#0f172a',
    fontWeight: '800',
  },
  stripContainer: {
    paddingHorizontal: 12,
  },
  dayCard: {
    width: 58,
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderWidth: 1,
    borderColor: '#1e293b',
    alignItems: 'center',
    justify: 'center',
    marginRight: 8,
  },
  dayCardActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#818cf8',
  },
  dayName: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  dayNameActive: {
    color: '#c7d2fe',
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#f8fafc',
    marginTop: 2,
  },
  dayNumberActive: {
    color: '#ffffff',
  },
});
