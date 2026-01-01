import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Card, ProgressBar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { COMMON_COMBINATIONS } from '@/data/zhuyin/combinations';
import type { ZhuyinCombination } from '@/types/zhuyin';
import AudioButton from '@/components/common/AudioButton';
import ZhuyinCombinationComponent from '@/components/zhuyin/ZhuyinCombination';

type QuestionType = 'pinyin_to_syllable' | 'audio_to_syllable' | 'identify_tone';

interface QuizQuestion {
  type: QuestionType;
  combination: ZhuyinCombination;
  options: string[];
  correctAnswer: string;
}

const QUESTIONS_PER_QUIZ = 10;

export default function CombinationQuizScreen() {
  const navigation = useNavigation();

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
      'pinyin_to_syllable',
      'audio_to_syllable',
      'identify_tone',
    ];

    for (let i = 0; i < QUESTIONS_PER_QUIZ; i++) {
      const combination = COMMON_COMBINATIONS[Math.floor(Math.random() * COMMON_COMBINATIONS.length)];
      const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];

      const question = generateQuestion(combination, questionType);
      newQuestions.push(question);
    }

    setQuestions(newQuestions);
  };

  const generateQuestion = (combination: ZhuyinCombination, type: QuestionType): QuizQuestion => {
    switch (type) {
      case 'pinyin_to_syllable':
        // For pinyin questions, pick wrong options with same tone but different syllable
        const sameToneDifferentSyllable = COMMON_COMBINATIONS
          .filter((c) => c.id !== combination.id && c.tone === combination.tone)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);

        // Fallback if not enough same-tone options
        if (sameToneDifferentSyllable.length < 3) {
          const additional = COMMON_COMBINATIONS
            .filter((c) => c.id !== combination.id && !sameToneDifferentSyllable.includes(c))
            .sort(() => Math.random() - 0.5)
            .slice(0, 3 - sameToneDifferentSyllable.length);
          sameToneDifferentSyllable.push(...additional);
        }

        return {
          type,
          combination,
          options: shuffleArray([
            combination.syllable,
            ...sameToneDifferentSyllable.map((c) => c.syllable),
          ]),
          correctAnswer: combination.syllable,
        };

      case 'audio_to_syllable':
        // For audio questions, pick options with similar sounds
        const wrongOptions = COMMON_COMBINATIONS
          .filter((c) => c.id !== combination.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);

        return {
          type,
          combination,
          options: shuffleArray([
            combination.syllable,
            ...wrongOptions.map((c) => c.syllable),
          ]),
          correctAnswer: combination.syllable,
        };

      case 'identify_tone':
        // Generate options with same base syllable but different tones
        const baseSyllable = combination.syllable.replace(/[ˉˊˇˋ˙]/g, '');
        const sameSyllableDifferentTones = COMMON_COMBINATIONS.filter(
          (c) => c.syllable.replace(/[ˉˊˇˋ˙]/g, '') === baseSyllable && c.id !== combination.id
        );

        if (sameSyllableDifferentTones.length >= 3) {
          return {
            type,
            combination,
            options: shuffleArray([
              combination.tone.toString(),
              ...sameSyllableDifferentTones.slice(0, 3).map((c) => c.tone.toString()),
            ]),
            correctAnswer: combination.tone.toString(),
          };
        } else {
          // Fallback to tone numbers if not enough variations
          const allTones = ['1', '2', '3', '4', '5'];
          const otherTones = allTones.filter((t) => t !== combination.tone.toString());
          return {
            type,
            combination,
            options: shuffleArray([
              combination.tone.toString(),
              ...shuffleArray(otherTones).slice(0, 3),
            ]),
            correctAnswer: combination.tone.toString(),
          };
        }

      default:
        return generateQuestion(combination, 'pinyin_to_syllable');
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

    // TODO: Update combination progress in store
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
      case 'pinyin_to_syllable':
        return `Select the Zhuyin for "${currentQuestion.combination.pinyin}" (tone ${currentQuestion.combination.tone}):`;
      case 'audio_to_syllable':
        return 'Listen and select the correct Zhuyin syllable:';
      case 'identify_tone':
        return 'What tone (1-5) does this syllable have?';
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

            {currentQuestion.type === 'audio_to_syllable' && (
              <View style={styles.audioContainer}>
                <AudioButton
                  text={currentQuestion.combination.syllable}
                  size={48}
                  color="#6200ee"
                />
                <Text style={styles.audioHint}>Tap to listen</Text>
              </View>
            )}

            {currentQuestion.type === 'pinyin_to_syllable' && (
              <Text style={styles.pinyinDisplay}>{currentQuestion.combination.pinyin}</Text>
            )}

            {currentQuestion.type === 'identify_tone' && (
              <View style={styles.syllableDisplay}>
                <ZhuyinCombinationComponent
                  combination={currentQuestion.combination}
                  size="large"
                  showBreakdown={false}
                  showPinyin={false}
                />
              </View>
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
                  <View>
                    <Text style={styles.incorrectText}>
                      Incorrect. The answer is: {currentQuestion.correctAnswer}
                    </Text>
                    {currentQuestion.type !== 'identify_tone' && (
                      <View style={styles.correctAnswerDisplay}>
                        <ZhuyinCombinationComponent
                          combination={currentQuestion.combination}
                          size="medium"
                          showBreakdown={true}
                        />
                      </View>
                    )}
                  </View>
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
  pinyinDisplay: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 24,
  },
  syllableDisplay: {
    alignItems: 'center',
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
    marginBottom: 12,
  },
  correctAnswerDisplay: {
    alignItems: 'center',
    marginTop: 12,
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
