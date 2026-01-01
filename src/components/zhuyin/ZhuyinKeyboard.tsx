import React, { useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import { isValidCombination } from '@/utils/zhuyinUtils';

interface ZhuyinKeyboardProps {
  selectedInitial?: string;
  selectedMedial?: string;
  selectedFinal?: string;
  selectedTone?: number;
  onSelectInitial: (symbol: string | undefined) => void;
  onSelectMedial: (symbol: string | undefined) => void;
  onSelectFinal: (symbol: string | undefined) => void;
  onSelectTone: (tone: number | undefined) => void;
}

const TONES = [
  { value: 1, label: '1st (ˉ)', symbol: 'ˉ' },
  { value: 2, label: '2nd (ˊ)', symbol: 'ˊ' },
  { value: 3, label: '3rd (ˇ)', symbol: 'ˇ' },
  { value: 4, label: '4th (ˋ)', symbol: 'ˋ' },
  { value: 5, label: 'Neutral', symbol: '˙' },
];

export default function ZhuyinKeyboard({
  selectedInitial,
  selectedMedial,
  selectedFinal,
  selectedTone,
  onSelectInitial,
  onSelectMedial,
  onSelectFinal,
  onSelectTone,
}: ZhuyinKeyboardProps) {
  const medials = ZHUYIN_FINALS.filter(char => char.type === 'medial');
  const finals = ZHUYIN_FINALS.filter(char => char.type === 'final');

  // Filter valid initials based on current medial and final selections
  const validInitials = useMemo(() => {
    if (!selectedMedial && !selectedFinal) {
      // No restrictions if nothing is selected
      return ZHUYIN_INITIALS.map(char => char.symbol);
    }

    return ZHUYIN_INITIALS.filter(char =>
      isValidCombination(char.symbol, selectedMedial, selectedFinal)
    ).map(char => char.symbol);
  }, [selectedMedial, selectedFinal]);

  // Filter valid medials based on current initial and final selections
  const validMedials = useMemo(() => {
    if (!selectedInitial && !selectedFinal) {
      // No restrictions if nothing is selected
      return medials.map(char => char.symbol);
    }

    return medials.filter(char =>
      isValidCombination(selectedInitial, char.symbol, selectedFinal)
    ).map(char => char.symbol);
  }, [selectedInitial, selectedFinal, medials]);

  // Filter valid finals based on current initial and medial selections
  const validFinals = useMemo(() => {
    if (!selectedInitial && !selectedMedial) {
      // No restrictions if nothing is selected
      return finals.map(char => char.symbol);
    }

    return finals.filter(char =>
      isValidCombination(selectedInitial, selectedMedial, char.symbol)
    ).map(char => char.symbol);
  }, [selectedInitial, selectedMedial, finals]);

  // Auto-clear invalid selections
  useEffect(() => {
    if (selectedInitial && !validInitials.includes(selectedInitial)) {
      onSelectInitial(undefined);
    }
  }, [selectedInitial, validInitials, onSelectInitial]);

  useEffect(() => {
    if (selectedMedial && !validMedials.includes(selectedMedial)) {
      onSelectMedial(undefined);
    }
  }, [selectedMedial, validMedials, onSelectMedial]);

  useEffect(() => {
    if (selectedFinal && !validFinals.includes(selectedFinal)) {
      onSelectFinal(undefined);
    }
  }, [selectedFinal, validFinals, onSelectFinal]);

  const renderButton = (
    symbol: string,
    isSelected: boolean,
    onPress: () => void,
    isValid: boolean = true,
    romanization?: string
  ) => {
    // Don't render invalid buttons - hide them completely
    if (!isValid) return null;

    return (
      <TouchableOpacity
        key={symbol}
        style={[styles.button, isSelected && styles.selectedButton]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, isSelected && styles.selectedButtonText]}>
          {symbol}
        </Text>
        {romanization && (
          <Text style={[styles.romanization, isSelected && styles.selectedRomanization]}>
            {romanization}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderToneButton = (
    tone: number,
    label: string,
    symbol: string,
    isSelected: boolean,
    onPress: () => void
  ) => (
    <TouchableOpacity
      key={tone}
      style={[styles.toneButton, isSelected && styles.selectedButton]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.toneNumber, isSelected && styles.selectedButtonText]}>
        {tone}
      </Text>
      <Text style={[styles.toneSymbol, isSelected && styles.selectedButtonText]}>
        {symbol || '∅'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Initials Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Initials (聲母) - Optional</Text>
          {selectedInitial && (
            <TouchableOpacity
              onPress={() => onSelectInitial(undefined)}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.buttonGrid}>
          {ZHUYIN_INITIALS.map((char) =>
            renderButton(
              char.symbol,
              selectedInitial === char.symbol,
              () =>
                onSelectInitial(
                  selectedInitial === char.symbol ? undefined : char.symbol
                ),
              validInitials.includes(char.symbol),
              char.romanization
            )
          )}
        </View>
      </View>

      {/* Medials Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Medials (介音) - Optional</Text>
          {selectedMedial && (
            <TouchableOpacity
              onPress={() => onSelectMedial(undefined)}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.buttonGrid}>
          {medials.map((char) =>
            renderButton(
              char.symbol,
              selectedMedial === char.symbol,
              () =>
                onSelectMedial(
                  selectedMedial === char.symbol ? undefined : char.symbol
                ),
              validMedials.includes(char.symbol),
              char.romanization
            )
          )}
        </View>
      </View>

      {/* Finals Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Finals (韻母) - Optional</Text>
          {selectedFinal && (
            <TouchableOpacity
              onPress={() => onSelectFinal(undefined)}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.buttonGrid}>
          {finals.map((char) =>
            renderButton(
              char.symbol,
              selectedFinal === char.symbol,
              () =>
                onSelectFinal(
                  selectedFinal === char.symbol ? undefined : char.symbol
                ),
              validFinals.includes(char.symbol),
              char.romanization
            )
          )}
        </View>
      </View>

      {/* Tones Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tones (聲調) - Required</Text>
          {selectedTone && (
            <TouchableOpacity
              onPress={() => onSelectTone(undefined)}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.toneGrid}>
          {TONES.map((tone) =>
            renderToneButton(
              tone.value,
              tone.label,
              tone.symbol,
              selectedTone === tone.value,
              () =>
                onSelectTone(
                  selectedTone === tone.value ? undefined : tone.value
                )
            )
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#6200ee',
    fontWeight: '500',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    gap: 8,
  },
  button: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 1,
  },
  selectedButton: {
    backgroundColor: '#6200ee',
    borderColor: '#6200ee',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#333',
  },
  selectedButtonText: {
    color: '#fff',
  },
  romanization: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
    fontWeight: '500',
  },
  selectedRomanization: {
    color: '#fff',
  },
  buttonLabel: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  toneGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    gap: 8,
  },
  toneButton: {
    flex: 1,
    minWidth: 100,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 1,
  },
  toneNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  toneSymbol: {
    fontSize: 20,
    color: '#666',
    marginTop: 4,
  },
});
