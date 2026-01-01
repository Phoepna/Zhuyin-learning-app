import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Card, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import MatchingPairs from '@/components/quiz/MatchingPairs';
import { BASIC_WORDS } from '@/data/zhuyin/words';
import type { ChineseWord } from '@/types/zhuyin';
import { useQuizStore } from '@/store/useQuizStore';

type DifficultyLevel = 'easy' | 'medium' | 'hard';

interface LevelConfig {
  pairs: number;
  description: string;
  filterFn: (word: ChineseWord) => boolean;
}

const DIFFICULTY_CONFIGS: Record<DifficultyLevel, LevelConfig> = {
  easy: {
    pairs: 3,
    description: 'Very basic words, easy to distinguish',
    filterFn: (word) => word.difficulty === 1 && word.hskLevel === 1,
  },
  medium: {
    pairs: 4,
    description: 'Similar sounds, requires focus',
    filterFn: (word) => word.difficulty <= 2,
  },
  hard: {
    pairs: 6,
    description: 'Challenging! Tone differences',
    filterFn: (word) => word.difficulty <= 3,
  },
};

export default function WordMatchingGameScreen() {
  const navigation = useNavigation();
  const addQuizResult = useQuizStore((state) => state.addQuizResult);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [gameWords, setGameWords] = useState<ChineseWord[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Generate game words when difficulty changes
  useEffect(() => {
    if (!gameStarted) {
      generateGameWords();
    }
  }, [difficulty]);

  const generateGameWords = () => {
    const config = DIFFICULTY_CONFIGS[difficulty];
    const availableWords = BASIC_WORDS.filter(config.filterFn);

    // Shuffle all available words
    const shuffledWords = availableWords.sort(() => Math.random() - 0.5);

    // Select words ensuring no duplicate Zhuyin pronunciations
    const selectedWords: ChineseWord[] = [];
    const usedZhuyin = new Set<string>();

    for (const word of shuffledWords) {
      // Skip if we already have a word with this Zhuyin pronunciation
      if (usedZhuyin.has(word.zhuyin)) {
        continue;
      }

      selectedWords.push(word);
      usedZhuyin.add(word.zhuyin);

      // Stop when we have enough pairs
      if (selectedWords.length === config.pairs) {
        break;
      }
    }

    setGameWords(selectedWords);
  };

  const handleStartGame = () => {
    setGameStarted(true);
    setGameComplete(false);
    setFinalScore(0);
  };

  const handleGameComplete = (score: number) => {
    setFinalScore(score);
    setGameComplete(true);

    // Save quiz result
    const pairsCount = DIFFICULTY_CONFIGS[difficulty].pairs;
    addQuizResult({
      quizType: 'word-matching',
      score,
      totalQuestions: pairsCount,
      correctAnswers: Math.round((score / 100) * pairsCount),
      difficulty,
    });
  };

  const handlePlayAgain = () => {
    setGameStarted(false);
    setGameComplete(false);
    setFinalScore(0);
    generateGameWords();
  };

  const handleChangeDifficulty = () => {
    setGameStarted(false);
    setGameComplete(false);
    setFinalScore(0);
  };

  const handleLeaveGame = () => {
    Alert.alert(
      'Leave Game?',
      'Your progress will be lost. Are you sure you want to leave?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: () => {
            setGameStarted(false);
            setGameComplete(false);
            setFinalScore(0);
          },
        },
      ]
    );
  };

  // Game complete screen
  if (gameComplete) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.centerContent}>
          <Card style={styles.resultCard}>
            <Card.Title title="Game Complete! 🎉" />
            <Card.Content>
              <Text style={styles.scoreText}>Score: {finalScore}%</Text>

              {finalScore >= 90 && (
                <Text style={styles.messageText}>Perfect! Outstanding work! 🌟</Text>
              )}
              {finalScore >= 70 && finalScore < 90 && (
                <Text style={styles.messageText}>Great job! Keep it up! 👍</Text>
              )}
              {finalScore < 70 && (
                <Text style={styles.messageText}>Good effort! Practice makes perfect! 💪</Text>
              )}

              <Text style={styles.difficultyInfo}>
                Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </Text>
            </Card.Content>
            <Card.Actions style={styles.cardActions}>
              <Button onPress={handleChangeDifficulty}>Change Difficulty</Button>
              <Button mode="contained" onPress={handlePlayAgain}>
                Play Again
              </Button>
            </Card.Actions>
          </Card>
        </ScrollView>
      </View>
    );
  }

  // Game in progress
  if (gameStarted) {
    return (
      <View style={styles.container}>
        <View style={styles.gameHeader}>
          <TouchableOpacity onPress={handleLeaveGame} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.gameTitle}>
              Match Chinese ↔ Zhuyin
            </Text>
            <Text style={styles.gameDifficulty}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level
            </Text>
          </View>
          <View style={styles.headerSpacer} />
        </View>
        <MatchingPairs words={gameWords} onComplete={handleGameComplete} />
      </View>
    );
  }

  // Start screen with difficulty selection
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          <Card.Title title="Word Matching Game" />
          <Card.Content>
            <Text style={styles.description}>
              Match Chinese characters with their Zhuyin pronunciation. Tap pairs to match them!
            </Text>

            <Text style={styles.sectionTitle}>Select Difficulty:</Text>
            <SegmentedButtons
              value={difficulty}
              onValueChange={(value) => setDifficulty(value as DifficultyLevel)}
              buttons={[
                {
                  value: 'easy',
                  label: 'Easy',
                  icon: 'emoticon-happy',
                },
                {
                  value: 'medium',
                  label: 'Medium',
                  icon: 'emoticon-neutral',
                },
                {
                  value: 'hard',
                  label: 'Hard',
                  icon: 'emoticon-cool',
                },
              ]}
              style={styles.segmentedButtons}
            />

            <Card style={styles.infoCard}>
              <Card.Content>
                <Text style={styles.infoTitle}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Mode
                </Text>
                <Text style={styles.infoText}>
                  • {DIFFICULTY_CONFIGS[difficulty].pairs} pairs to match
                </Text>
                <Text style={styles.infoText}>
                  • {DIFFICULTY_CONFIGS[difficulty].description}
                </Text>
              </Card.Content>
            </Card>
          </Card.Content>
          <Card.Actions>
            <Button
              mode="contained"
              onPress={handleStartGame}
              style={styles.startButton}
              icon="play"
            >
              Start Game
            </Button>
          </Card.Actions>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="How to Play" />
          <Card.Content>
            <Text style={styles.helpText}>
              1. Tap a Chinese character card{'\n'}
              2. Tap its matching Zhuyin card{'\n'}
              3. Correct matches turn green ✓{'\n'}
              4. Wrong matches turn red ✗{'\n'}
              5. Match all pairs to complete!
            </Text>
          </Card.Content>
          <Card.Actions>
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('WordList')}
              icon="book-open-variant"
            >
              Browse All Words
            </Button>
          </Card.Actions>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  segmentedButtons: {
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#e3f2fd',
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginVertical: 2,
  },
  startButton: {
    paddingVertical: 6,
    flex: 1,
  },
  helpText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 24,
  },
  gameHeader: {
    backgroundColor: '#6200ee',
    padding: 16,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 4,
    width: 40,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  gameTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  gameDifficulty: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.9,
  },
  resultCard: {
    elevation: 4,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6200ee',
    textAlign: 'center',
    marginVertical: 16,
  },
  messageText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  difficultyInfo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  cardActions: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});
