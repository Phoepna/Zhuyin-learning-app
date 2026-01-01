import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import type { ZhuyinCombination as ZhuyinCombinationType } from '@/types/zhuyin';
import AudioButton from '@/components/common/AudioButton';

interface ZhuyinCombinationProps {
  combination: ZhuyinCombinationType;
  showBreakdown?: boolean;
  showPinyin?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const TONE_MARKS = ['ˉ', 'ˊ', 'ˇ', 'ˋ', '˙'];

export default function ZhuyinCombination({
  combination,
  showBreakdown = false,
  showPinyin = true,
  size = 'medium',
}: ZhuyinCombinationProps) {
  const fontSize = size === 'large' ? 72 : size === 'medium' ? 48 : 32;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.mainDisplay}>
          <Text style={[styles.syllable, { fontSize }]}>{combination.syllable}</Text>
          <AudioButton
            text={combination.syllable}
            size={size === 'large' ? 32 : size === 'medium' ? 24 : 20}
          />
        </View>

        {showPinyin && (
          <Text style={styles.pinyin}>{combination.pinyin}{combination.tone}</Text>
        )}

        {showBreakdown && (
          <View style={styles.breakdown}>
            <Text style={styles.breakdownTitle}>Breakdown:</Text>
            <View style={styles.components}>
              {combination.initial && (
                <View style={styles.component}>
                  <Text style={styles.componentLabel}>Initial</Text>
                  <Text style={styles.componentSymbol}>{combination.initial}</Text>
                </View>
              )}
              {combination.medial && (
                <View style={styles.component}>
                  <Text style={styles.componentLabel}>Medial</Text>
                  <Text style={styles.componentSymbol}>{combination.medial}</Text>
                </View>
              )}
              {combination.final && (
                <View style={styles.component}>
                  <Text style={styles.componentLabel}>Final</Text>
                  <Text style={styles.componentSymbol}>{combination.final}</Text>
                </View>
              )}
              <View style={styles.component}>
                <Text style={styles.componentLabel}>Tone</Text>
                <Text style={styles.componentSymbol}>
                  {combination.tone} {TONE_MARKS[combination.tone - 1]}
                </Text>
              </View>
            </View>
          </View>
        )}

        {combination.exampleWords && combination.exampleWords.length > 0 && (
          <View style={styles.examples}>
            <Text style={styles.examplesTitle}>Example words:</Text>
            <Text style={styles.examplesText}>
              {combination.exampleWords.join(', ')}
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 8,
    elevation: 2,
  },
  mainDisplay: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginVertical: 16,
  },
  syllable: {
    fontWeight: 'bold',
    color: '#333',
  },
  pinyin: {
    fontSize: 20,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  breakdown: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  components: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 12,
  },
  component: {
    alignItems: 'center',
    minWidth: 60,
  },
  componentLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  componentSymbol: {
    fontSize: 28,
    fontWeight: '600',
    color: '#6200ee',
  },
  examples: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  examplesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  examplesText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});
