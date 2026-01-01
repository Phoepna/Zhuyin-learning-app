import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';
import type { ZhuyinCharacter as ZhuyinCharacterType } from '@/types/zhuyin';
import AudioButton from '@/components/common/AudioButton';

interface ZhuyinCharacterProps {
  character: ZhuyinCharacterType;
  onPress?: () => void;
  showDetails?: boolean;
  masteryLevel?: number;
}

export default function ZhuyinCharacter({
  character,
  onPress,
  showDetails = false,
  masteryLevel,
}: ZhuyinCharacterProps) {
  const getMasteryColor = (level?: number) => {
    if (level === undefined) return '#e0e0e0';
    if (level >= 5) return '#4caf50'; // Mastered - green
    if (level >= 3) return '#ff9800'; // Learning - orange
    if (level >= 1) return '#2196f3'; // Started - blue
    return '#e0e0e0'; // New - gray
  };

  const content = (
    <Card style={[styles.card, { borderLeftColor: getMasteryColor(masteryLevel), borderLeftWidth: 4 }]}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text style={styles.symbol}>{character.symbol}</Text>
          <AudioButton text={character.symbol} size={20} />
        </View>

        {showDetails && (
          <>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Romanization:</Text>
              <Text style={styles.value}>{character.romanization}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Type:</Text>
              <Text style={styles.value}>{character.type}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Category:</Text>
              <Text style={styles.value}>{character.category}</Text>
            </View>
            <Text style={styles.description}>{character.description}</Text>
          </>
        )}

        {!showDetails && (
          <Text style={styles.romanization}>{character.romanization}</Text>
        )}

        {masteryLevel !== undefined && (
          <View style={styles.masteryContainer}>
            <View style={styles.masteryDots}>
              {[...Array(5)].map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.masteryDot,
                    index < masteryLevel && { backgroundColor: getMasteryColor(masteryLevel) },
                  ]}
                />
              ))}
            </View>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 4,
    marginHorizontal: 8,
    elevation: 2,
  },
  cardContent: {
    paddingVertical: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  symbol: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
  },
  romanization: {
    fontSize: 18,
    color: '#666',
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 110,
  },
  value: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  masteryContainer: {
    marginTop: 8,
    alignItems: 'center',
  },
  masteryDots: {
    flexDirection: 'row',
    gap: 6,
  },
  masteryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
});
