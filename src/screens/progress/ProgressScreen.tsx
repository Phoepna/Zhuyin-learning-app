import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ProgressBar, Chip, List, Divider } from 'react-native-paper';
import { useProgressStore } from '@/store/useProgressStore';
import { useQuizStore } from '@/store/useQuizStore';
import { ALL_ZHUYIN_CHARACTERS } from '@/data/zhuyin/characters';

export default function ProgressScreen() {
  const characters = useProgressStore((state) => state.characters);
  const getQuizStats = useQuizStore((state) => state.getQuizStats);
  const getRecentResults = useQuizStore((state) => state.getRecentResults);
  const bestScores = useQuizStore((state) => state.bestScores);

  // Calculate character mastery statistics
  const characterStats = useMemo(() => {
    const totalCharacters = ALL_ZHUYIN_CHARACTERS.length;
    let mastered = 0;
    let learning = 0;
    let notStarted = 0;

    ALL_ZHUYIN_CHARACTERS.forEach((char) => {
      const progress = characters[char.id];
      if (!progress || progress.masteryLevel === 0) {
        notStarted++;
      } else if (progress.masteryLevel >= 4) {
        mastered++;
      } else {
        learning++;
      }
    });

    return {
      total: totalCharacters,
      mastered,
      learning,
      notStarted,
      masteryPercentage: (mastered / totalCharacters) * 100,
    };
  }, [characters]);

  // Get quiz statistics
  const allQuizStats = getQuizStats();
  const characterQuizStats = getQuizStats('character');
  const combinationQuizStats = getQuizStats('combination');
  const wordMatchingQuizStats = getQuizStats('word-matching');

  // Get recent quiz results
  const recentResults = getRecentResults(5);

  // Format date
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // Get quiz type label
  const getQuizTypeLabel = (type: string) => {
    switch (type) {
      case 'character':
        return 'Character Recognition';
      case 'combination':
        return 'Combination Practice';
      case 'word-matching':
        return 'Word Matching';
      default:
        return type;
    }
  };

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#4caf50';
    if (score >= 70) return '#ff9800';
    return '#f44336';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Overall Progress Card */}
        <Card style={styles.card}>
          <Card.Title title="Overall Progress" titleStyle={styles.cardTitle} />
          <Card.Content>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Quizzes Taken</Text>
              <Text style={styles.statValue}>{allQuizStats.totalQuizzesTaken}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Average Score</Text>
              <Text style={[styles.statValue, { color: getScoreColor(allQuizStats.averageScore) }]}>
                {allQuizStats.averageScore}%
              </Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Best Overall Score</Text>
              <Text style={[styles.statValue, { color: getScoreColor(allQuizStats.bestScore) }]}>
                {allQuizStats.bestScore}%
              </Text>
            </View>
            <Divider style={styles.divider} />
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Questions</Text>
              <Text style={styles.statValue}>{allQuizStats.totalQuestions}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Correct Answers</Text>
              <Text style={styles.statValue}>{allQuizStats.totalCorrectAnswers}</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Character Mastery Card */}
        <Card style={styles.card}>
          <Card.Title title="Character Mastery" titleStyle={styles.cardTitle} />
          <Card.Content>
            <View style={styles.masteryOverview}>
              <View style={styles.masteryCircle}>
                <Text style={styles.masteryNumber}>{characterStats.mastered}</Text>
                <Text style={styles.masteryTotal}>/ {characterStats.total}</Text>
                <Text style={styles.masteryLabel}>Mastered</Text>
              </View>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressLabelRow}>
                <Text style={styles.progressLabel}>Overall Progress</Text>
                <Text style={styles.progressPercent}>
                  {Math.round(characterStats.masteryPercentage)}%
                </Text>
              </View>
              <ProgressBar
                progress={characterStats.masteryPercentage / 100}
                color="#6200ee"
                style={styles.progressBar}
              />
            </View>

            <View style={styles.masteryBreakdown}>
              <View style={styles.masteryItem}>
                <Chip mode="flat" style={[styles.chip, { backgroundColor: '#4caf50' }]} textStyle={styles.chipText}>
                  {characterStats.mastered}
                </Chip>
                <Text style={styles.masteryItemLabel}>Mastered</Text>
              </View>
              <View style={styles.masteryItem}>
                <Chip mode="flat" style={[styles.chip, { backgroundColor: '#ff9800' }]} textStyle={styles.chipText}>
                  {characterStats.learning}
                </Chip>
                <Text style={styles.masteryItemLabel}>Learning</Text>
              </View>
              <View style={styles.masteryItem}>
                <Chip mode="flat" style={[styles.chip, { backgroundColor: '#9e9e9e' }]} textStyle={styles.chipText}>
                  {characterStats.notStarted}
                </Chip>
                <Text style={styles.masteryItemLabel}>Not Started</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quiz Type Statistics */}
        <Card style={styles.card}>
          <Card.Title title="Quiz Statistics by Type" titleStyle={styles.cardTitle} />
          <Card.Content>
            {/* Character Quiz Stats */}
            <View style={styles.quizTypeSection}>
              <Text style={styles.quizTypeTitle}>Character Recognition</Text>
              <View style={styles.quizTypeStats}>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Attempts</Text>
                  <Text style={styles.quizTypeStatValue}>{characterQuizStats.totalQuizzesTaken}</Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Best Score</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(bestScores.character) }]}>
                    {bestScores.character}%
                  </Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Average</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(characterQuizStats.averageScore) }]}>
                    {characterQuizStats.averageScore}%
                  </Text>
                </View>
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Combination Quiz Stats */}
            <View style={styles.quizTypeSection}>
              <Text style={styles.quizTypeTitle}>Combination Practice</Text>
              <View style={styles.quizTypeStats}>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Attempts</Text>
                  <Text style={styles.quizTypeStatValue}>{combinationQuizStats.totalQuizzesTaken}</Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Best Score</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(bestScores.combination) }]}>
                    {bestScores.combination}%
                  </Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Average</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(combinationQuizStats.averageScore) }]}>
                    {combinationQuizStats.averageScore}%
                  </Text>
                </View>
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Word Matching Stats */}
            <View style={styles.quizTypeSection}>
              <Text style={styles.quizTypeTitle}>Word Matching</Text>
              <View style={styles.quizTypeStats}>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Attempts</Text>
                  <Text style={styles.quizTypeStatValue}>{wordMatchingQuizStats.totalQuizzesTaken}</Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Best Score</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(bestScores.wordMatching) }]}>
                    {bestScores.wordMatching}%
                  </Text>
                </View>
                <View style={styles.quizTypeStat}>
                  <Text style={styles.quizTypeStatLabel}>Average</Text>
                  <Text style={[styles.quizTypeStatValue, { color: getScoreColor(wordMatchingQuizStats.averageScore) }]}>
                    {wordMatchingQuizStats.averageScore}%
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Recent Activity */}
        {recentResults.length > 0 && (
          <Card style={styles.card}>
            <Card.Title title="Recent Activity" titleStyle={styles.cardTitle} />
            <Card.Content>
              {recentResults.map((result, index) => (
                <View key={result.id}>
                  <List.Item
                    title={getQuizTypeLabel(result.quizType)}
                    description={formatDate(result.timestamp)}
                    right={() => (
                      <View style={styles.resultRight}>
                        <Text style={[styles.resultScore, { color: getScoreColor(result.score) }]}>
                          {result.score}%
                        </Text>
                        <Text style={styles.resultDetails}>
                          {result.correctAnswers}/{result.totalQuestions}
                        </Text>
                      </View>
                    )}
                    titleStyle={styles.listItemTitle}
                    descriptionStyle={styles.listItemDescription}
                  />
                  {index < recentResults.length - 1 && <Divider />}
                </View>
              ))}
            </Card.Content>
          </Card>
        )}

        {/* Empty state if no quizzes taken */}
        {allQuizStats.totalQuizzesTaken === 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.emptyStateText}>
                No quiz data yet. Start learning to see your progress!
              </Text>
            </Card.Content>
          </Card>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    marginVertical: 12,
  },
  masteryOverview: {
    alignItems: 'center',
    marginVertical: 16,
  },
  masteryCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  masteryNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  masteryTotal: {
    fontSize: 24,
    color: '#666',
    marginTop: -8,
  },
  masteryLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  progressSection: {
    marginVertical: 16,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#666',
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6200ee',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  masteryBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  masteryItem: {
    alignItems: 'center',
  },
  chip: {
    marginBottom: 8,
  },
  chipText: {
    color: '#fff',
    fontWeight: '600',
  },
  masteryItemLabel: {
    fontSize: 12,
    color: '#666',
  },
  quizTypeSection: {
    marginVertical: 8,
  },
  quizTypeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  quizTypeStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quizTypeStat: {
    alignItems: 'center',
  },
  quizTypeStatLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  quizTypeStatValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  listItemTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  listItemDescription: {
    fontSize: 12,
  },
  resultRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  resultScore: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultDetails: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingVertical: 32,
  },
});
