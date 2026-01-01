import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Card, ProgressBar } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import type { ZhuyinCharacter } from '@/types/zhuyin';
import AudioButton from '@/components/common/AudioButton';
import { useProgressStore } from '@/store/useProgressStore';
import type { LearnStackParamList } from '@/types/navigation';

type QuizRouteProp = RouteProp<LearnStackParamList, 'CharacterQuiz'>;

type QuestionType = 'romanization_to_symbol' | 'symbol_to_romanization' | 'audio_to_symbol';

interface QuizQuestion {
  type: QuestionType;
  character: ZhuyinCharacter;
  options: string[];
  correctAnswer: string;
}

const QUESTIONS_PER_QUIZ = 10;

export default function CharacterQuizScreen() {
  const route = useRoute<QuizRouteProp>();
  const navigation = useNavigation();
  const { updateCharacterProgress } = useProgressStore();

  const allCharacters = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS];
  const quizCharacters = route.params?.characterIds
    ? allCharacters.filter((char) => route.params.characterIds?.includes(char.id))
    : allCharacters;

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    generateQuiz();
  }, []);

  const generateQuiz = () => {
    const newQuestions: QuizQuestion[] = [];
    const questionTypes: QuestionType[] = [
      'romanization_to_symbol',
      'symbol_to_romanization',
      'audio_to_symbol',
    ];

    for (let i = 0; i < QUESTIONS_PER_QUIZ; i++) {
      const character = quizCharacters[Math.floor(Math.random() * quizCharacters.length)];
      const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];

      const question = generateQuestion(character, questionType);
      newQuestions.push(question);
    }

    setQuestions(newQuestions);
  };

  const isSimilarRomanization = (a: string, b: string): boolean => {
    // Check for visually similar romanizations
    const similarPairs = [
      ['h', 'n'],
      ['b', 'd'],
      ['p', 'q'],
      ['l', 'i'],
      ['m', 'n'],
      ['c', 'o'],
      ['sh', 'ch'],
      ['zh', 'ch'],
    ];

    return similarPairs.some(([x, y]) =>
      (a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))
    );
  };

  const generateQuestion = (character: ZhuyinCharacter, type: QuestionType): QuizQuestion => {
    let wrongOptions: ZhuyinCharacter[] = [];

    if (type === 'symbol_to_romanization') {
      // For romanization questions, avoid similar-looking letters
      const candidates = allCharacters
        .filter((c) => c.id !== character.id && c.type === character.type)
        .filter((c) => !isSimilarRomanization(c.romanization, character.romanization))
        .sort(() => Math.random() - 0.5);

      // Pick wrong options that are also not similar to each other
      const selected: ZhuyinCharacter[] = [];
      for (const candidate of candidates) {
        if (selected.length >= 3) break;
        if (!selected.some((s) => isSimilarRomanization(s.romanization, candidate.romanization))) {
          selected.push(candidate);
        }
      }
      wrongOptions = selected;

      // Fallback if we don't have enough distinct options
      if (wrongOptions.length < 3) {
        wrongOptions = allCharacters
          .filter((c) => c.id !== character.id && c.type === character.type)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);
      }
    } else {
      // For other question types, use regular random selection
      wrongOptions = allCharacters
        .filter((c) => c.id !== character.id && c.type === character.type)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    }

    switch (type) {
      case 'romanization_to_symbol':
        return {
          type,
          character,
          options: shuffleArray([
            character.symbol,
            ...wrongOptions.map((c) => c.symbol),
          ]),
          correctAnswer: character.symbol,
        };

      case 'symbol_to_romanization':
        return {
          type,
          character,
          options: shuffleArray([
            character.romanization,
            ...wrongOptions.map((c) => c.romanization),
          ]),
          correctAnswer: character.romanization,
        };

      case 'audio_to_symbol':
        return {
          type,
          character,
          options: shuffleArray([
            character.symbol,
            ...wrongOptions.map((c) => c.symbol),
          ]),
          correctAnswer: character.symbol,
        };

      default:
        return generateQuestion(character, 'romanization_to_symbol');
    }
  };

  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    if (isCorrect) {
      setScore(score + 1);
    }

    // Update progress
    updateCharacterProgress(currentQuestion.character.id, {
      totalAttempts: 1,
      correctCount: isCorrect ? 1 : 0,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setQuizComplete(false);
    generateQuiz();
  };

  const handleFinish = () => {
    navigation.goBack();
  };

  const handleLeaveQuiz = () => {
    Alert.alert(
      'Leave Quiz?',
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
            navigation.goBack();
          },
        },
      ]
    );
  };

  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text>Loading quiz...</Text>
      </View>
    );
  }

  if (quizComplete) {
    const percentage = Math.round((score / QUESTIONS_PER_QUIZ) * 100);
    return (
      <View style={styles.container}>
        <Card style={styles.resultCard}>
          <Card.Title title="Quiz Complete!" />
          <Card.Content>
            <Text style={styles.scoreText}>
              Your Score: {score} / {QUESTIONS_PER_QUIZ}
            </Text>
            <Text style={styles.percentageText}>{percentage}%</Text>

            {percentage >= 80 && (
              <Text style={styles.messageText}>Excellent work! 🎉</Text>
            )}
            {percentage >= 60 && percentage < 80 && (
              <Text style={styles.messageText}>Good job! Keep practicing! 👍</Text>
            )}
            {percentage < 60 && (
              <Text style={styles.messageText}>Keep practicing to improve! 💪</Text>
            )}
          </Card.Content>
          <Card.Actions>
            <Button onPress={handleRetry}>Try Again</Button>
            <Button mode="contained" onPress={handleFinish}>
              Finish
            </Button>
          </Card.Actions>
        </Card>
      </View>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = (currentQuestionIndex + 1) / QUESTIONS_PER_QUIZ;

  const getQuestionText = () => {
    switch (currentQuestion.type) {
      case 'romanization_to_symbol':
        return `Which character sounds like "${currentQuestion.character.romanization}"?`;
      case 'symbol_to_romanization':
        return `What is the romanization of "${currentQuestion.character.symbol}"?`;
      case 'audio_to_symbol':
        return 'Which character makes this sound?';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={handleLeaveQuiz} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#6200ee" />
          </TouchableOpacity>
          <Text style={styles.questionCounter}>
            Question {currentQuestionIndex + 1} of {QUESTIONS_PER_QUIZ}
          </Text>
          <Text style={styles.score}>Score: {score}</Text>
        </View>
        <ProgressBar progress={progress} color="#6200ee" style={styles.progressBar} />
      </View>

      <ScrollView style={styles.content}>
        <Card style={styles.questionCard}>
          <Card.Content>
            <Text style={styles.questionText}>{getQuestionText()}</Text>

            {currentQuestion.type === 'audio_to_symbol' && (
              <View style={styles.audioContainer}>
                <AudioButton
                  text={currentQuestion.character.symbol}
                  size={48}
                  color="#6200ee"
                />
                <Text style={styles.audioHint}>Tap to listen</Text>
              </View>
            )}

            {currentQuestion.type === 'symbol_to_romanization' && (
              <Text style={styles.characterDisplay}>{currentQuestion.character.symbol}</Text>
            )}

            <View style={styles.optionsContainer}>
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === currentQuestion.correctAnswer;
                const showCorrect = isAnswered && isCorrect;
                const showIncorrect = isAnswered && isSelected && !isCorrect;

                return (
                  <Button
                    key={index}
                    mode={isSelected ? 'contained' : 'outlined'}
                    onPress={() => handleAnswerSelect(option)}
                    disabled={isAnswered}
                    style={[
                      styles.optionButton,
                      showCorrect && styles.correctButton,
                      showIncorrect && styles.incorrectButton,
                    ]}
                    labelStyle={styles.optionLabel}
                  >
                    {option}
                  </Button>
                );
              })}
            </View>

            {isAnswered && (
              <View style={styles.feedback}>
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <Text style={styles.correctText}>Correct! ✓</Text>
                ) : (
                  <Text style={styles.incorrectText}>
                    Incorrect. The answer is: {currentQuestion.correctAnswer}
                  </Text>
                )}
              </View>
            )}
          </Card.Content>
        </Card>

        {isAnswered && (
          <Button
            mode="contained"
            onPress={handleNext}
            style={styles.nextButton}
          >
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    elevation: 2,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backButton: {
    padding: 4,
  },
  questionCounter: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  score: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  content: {
    flex: 1,
  },
  questionCard: {
    margin: 16,
    elevation: 2,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  audioContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  audioHint: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  characterDisplay: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 56,
  },
  optionLabel: {
    fontSize: 20,
    fontWeight: '600',
  },
  correctButton: {
    backgroundColor: '#4caf50',
  },
  incorrectButton: {
    backgroundColor: '#f44336',
  },
  feedback: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  correctText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4caf50',
    textAlign: 'center',
  },
  incorrectText: {
    fontSize: 16,
    color: '#f44336',
    textAlign: 'center',
  },
  nextButton: {
    margin: 16,
  },
  resultCard: {
    margin: 16,
    elevation: 2,
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 16,
  },
  percentageText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6200ee',
    textAlign: 'center',
    marginBottom: 16,
  },
  messageText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
});
