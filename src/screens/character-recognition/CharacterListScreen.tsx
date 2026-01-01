import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Button, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import ZhuyinCharacter from '@/components/zhuyin/ZhuyinCharacter';
import { useProgressStore } from '@/store/useProgressStore';
import type { LearnStackParamList } from '@/types/navigation';

type NavigationProp = StackNavigationProp<LearnStackParamList, 'CharacterList'>;

export default function CharacterListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { characters } = useProgressStore();
  const [showInitials, setShowInitials] = useState(true);
  const [showFinals, setShowFinals] = useState(true);

  const totalCharacters = ZHUYIN_INITIALS.length + ZHUYIN_FINALS.length;
  const masteredCount = Object.values(characters).filter(p => p.masteryLevel >= 5).length;

  const handleCharacterPress = (characterId: string) => {
    navigation.navigate('CharacterDetail', { characterId });
  };

  const handleStartQuiz = () => {
    navigation.navigate('CharacterQuiz');
  };

  const handlePracticeCombinations = () => {
    navigation.navigate('CombinationBuilder');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn Zhuyin Characters</Text>
        <Text style={styles.subtitle}>
          Progress: {masteredCount} / {totalCharacters} mastered
        </Text>
        <Button
          mode="contained"
          onPress={handleStartQuiz}
          style={styles.quizButton}
          icon="gamepad-variant"
        >
          Start Quiz
        </Button>
        <Button
          mode="outlined"
          onPress={handlePracticeCombinations}
          style={styles.quizButton}
          icon="creation"
        >
          Practice Combinations
        </Button>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Initials Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Initials (聲母) - {ZHUYIN_INITIALS.length} characters
            </Text>
            <Button
              mode="text"
              compact
              onPress={() => setShowInitials(!showInitials)}
            >
              {showInitials ? 'Hide' : 'Show'}
            </Button>
          </View>

          {showInitials && (
            <View style={styles.characterGrid}>
              {ZHUYIN_INITIALS.map((character) => (
                <ZhuyinCharacter
                  key={character.id}
                  character={character}
                  onPress={() => handleCharacterPress(character.id)}
                  masteryLevel={characters[character.id]?.masteryLevel}
                />
              ))}
            </View>
          )}
        </View>

        <Divider style={styles.divider} />

        {/* Finals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Finals (韻母) - {ZHUYIN_FINALS.length} characters
            </Text>
            <Button
              mode="text"
              compact
              onPress={() => setShowFinals(!showFinals)}
            >
              {showFinals ? 'Hide' : 'Show'}
            </Button>
          </View>

          {showFinals && (
            <View style={styles.characterGrid}>
              {ZHUYIN_FINALS.map((character) => (
                <ZhuyinCharacter
                  key={character.id}
                  character={character}
                  onPress={() => handleCharacterPress(character.id)}
                  masteryLevel={characters[character.id]?.masteryLevel}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.legend}>
          <Text style={styles.legendTitle}>Mastery Levels:</Text>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#e0e0e0' }]} />
            <Text style={styles.legendText}>New (0)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#2196f3' }]} />
            <Text style={styles.legendText}>Started (1-2)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#ff9800' }]} />
            <Text style={styles.legendText}>Learning (3-4)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#4caf50' }]} />
            <Text style={styles.legendText}>Mastered (5)</Text>
          </View>
        </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  quizButton: {
    marginTop: 12,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginVertical: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  characterGrid: {
    padding: 8,
  },
  divider: {
    marginVertical: 8,
  },
  legend: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 16,
    marginBottom: 32,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#666',
  },
});
