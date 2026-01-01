import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import type { ChineseWord } from '@/types/zhuyin';
import { audioService } from '@/services/audio/AudioService';

interface CardData {
  id: string;
  content: string;
  type: 'chinese' | 'zhuyin';
  wordId: string;
  matched: boolean;
  english?: string; // English translation for Chinese cards
}

interface MatchingPairsProps {
  words: ChineseWord[];
  onComplete: (score: number) => void;
}

export default function MatchingPairs({ words, onComplete }: MatchingPairsProps) {
  const [chineseCards, setChineseCards] = useState<CardData[]>([]);
  const [zhuyinCards, setZhuyinCards] = useState<CardData[]>([]);
  const [selectedCards, setSelectedCards] = useState<CardData[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Set<string>>(new Set());
  const [isChecking, setIsChecking] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // Initialize cards - keep Chinese and Zhuyin separate
  useEffect(() => {
    const chinese: CardData[] = words.map((word) => ({
      id: `${word.id}-chinese`,
      content: word.traditional,
      type: 'chinese' as const,
      wordId: word.id,
      matched: false,
      english: word.english, // Include English translation
    }));

    const zhuyin: CardData[] = words.map((word) => ({
      id: `${word.id}-zhuyin`,
      content: word.zhuyin,
      type: 'zhuyin' as const,
      wordId: word.id,
      matched: false,
    }));

    // Shuffle each side independently
    setChineseCards(chinese.sort(() => Math.random() - 0.5));
    setZhuyinCards(zhuyin.sort(() => Math.random() - 0.5));
  }, [words]);

  // Check for completion
  useEffect(() => {
    if (matchedPairs.size === words.length && matchedPairs.size > 0) {
      // Calculate score based on attempts (fewer attempts = higher score)
      const perfectAttempts = words.length;
      const score = Math.max(0, Math.round(((perfectAttempts / attempts) * 100)));
      setTimeout(() => onComplete(score), 500);
    }
  }, [matchedPairs, words.length, attempts, onComplete]);

  const handleCardPress = async (card: CardData) => {
    // Ignore if already matched or checking or card already selected
    if (card.matched || isChecking || selectedCards.some((c) => c.id === card.id)) {
      return;
    }

    const newSelected = [...selectedCards, card];
    setSelectedCards(newSelected);

    // If two cards are selected, check for match
    if (newSelected.length === 2) {
      setIsChecking(true);
      setAttempts(attempts + 1);

      const [first, second] = newSelected;
      const isMatch =
        first.wordId === second.wordId &&
        first.type !== second.type;

      if (isMatch) {
        // Correct match!
        setMatchedPairs((prev) => new Set(prev).add(first.wordId));

        // Update both card arrays to show matched state
        setChineseCards((prevCards) =>
          prevCards.map((c) =>
            c.wordId === first.wordId ? { ...c, matched: true } : c
          )
        );
        setZhuyinCards((prevCards) =>
          prevCards.map((c) =>
            c.wordId === first.wordId ? { ...c, matched: true } : c
          )
        );

        // Play audio for the matched word
        const matchedWord = words.find((w) => w.id === first.wordId);
        if (matchedWord) {
          try {
            await audioService.speak(matchedWord.traditional);
          } catch (error) {
            console.error('Error playing audio:', error);
          }
        }

        // Clear selection immediately
        setSelectedCards([]);
        setIsChecking(false);
      } else {
        // Wrong match - show feedback then clear
        setTimeout(() => {
          setSelectedCards([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  const isSelected = (card: CardData) => selectedCards.some((c) => c.id === card.id);
  const isWrongSelection = () => {
    if (selectedCards.length === 2) {
      const [first, second] = selectedCards;
      return first.wordId !== second.wordId || first.type === second.type;
    }
    return false;
  };

  const renderCard = (card: CardData) => {
    const selected = isSelected(card);
    const wrongMatch = selected && isWrongSelection();

    return (
      <TouchableOpacity
        key={card.id}
        onPress={() => handleCardPress(card)}
        disabled={card.matched || isChecking}
        activeOpacity={0.7}
        style={styles.cardWrapper}
      >
        <Card
          style={[
            styles.card,
            card.matched && styles.matchedCard,
            selected && styles.selectedCard,
            wrongMatch && styles.wrongCard,
          ]}
        >
          <Card.Content style={styles.cardContent}>
            {card.matched ? (
              <Text style={styles.matchedText}>✓</Text>
            ) : card.type === 'zhuyin' ? (
              <View style={styles.zhuyinContainer}>
                {card.content.split(' ').map((syllable, index) => (
                  <Text key={index} style={styles.zhuyinText}>
                    {syllable}
                  </Text>
                ))}
              </View>
            ) : (
              <View style={styles.chineseContainer}>
                <Text style={styles.cardText}>
                  {card.content}
                </Text>
                {card.english && (
                  <Text style={styles.englishText}>
                    {card.english}
                  </Text>
                )}
              </View>
            )}
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.stats}>
        <Text style={styles.statsText}>Matches: {matchedPairs.size}/{words.length}</Text>
        <Text style={styles.statsText}>Attempts: {attempts}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.columnsContainer}>
          {/* Chinese Column (Left) */}
          <View style={styles.column}>
            {chineseCards.map((card) => renderCard(card))}
          </View>

          {/* Zhuyin Column (Right) */}
          <View style={styles.column}>
            {zhuyinCards.map((card) => renderCard(card))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  statsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 8,
  },
  columnsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  column: {
    flex: 1,
    paddingHorizontal: 4,
  },
  cardWrapper: {
    aspectRatio: 1,
    marginVertical: 4,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 3,
  },
  selectedCard: {
    backgroundColor: '#e3f2fd',
    borderWidth: 2,
    borderColor: '#2196f3',
  },
  matchedCard: {
    backgroundColor: '#c8e6c9',
    borderWidth: 2,
    borderColor: '#4caf50',
  },
  wrongCard: {
    backgroundColor: '#ffcdd2',
    borderWidth: 2,
    borderColor: '#f44336',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 0,
  },
  cardText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  chineseContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  englishText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  zhuyinContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  zhuyinText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    lineHeight: 36,
  },
  matchedText: {
    fontSize: 48,
    color: '#4caf50',
  },
});
