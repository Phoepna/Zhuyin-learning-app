import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { ZHUYIN_INITIALS, ZHUYIN_FINALS } from '@/data/zhuyin/characters';
import AudioButton from '@/components/common/AudioButton';
import { useProgressStore } from '@/store/useProgressStore';
import type { LearnStackParamList } from '@/types/navigation';

type CharacterDetailRouteProp = RouteProp<LearnStackParamList, 'CharacterDetail'>;
type NavigationProp = StackNavigationProp<LearnStackParamList, 'CharacterDetail'>;

export default function CharacterDetailScreen() {
  const route = useRoute<CharacterDetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { characterId } = route.params;
  const { characters, updateCharacterProgress } = useProgressStore();

  // Find the character in either initials or finals
  const character = [...ZHUYIN_INITIALS, ...ZHUYIN_FINALS].find(
    (char) => char.id === characterId
  );

  const progress = characters[characterId];

  useEffect(() => {
    // Track that user viewed this character
    if (character) {
      updateCharacterProgress(characterId, {
        exposureCount: (progress?.exposureCount || 0) + 1,
      });
    }
  }, [characterId]);

  if (!character) {
    return (
      <View style={styles.container}>
        <Text>Character not found</Text>
      </View>
    );
  }

  const handlePractice = () => {
    navigation.navigate('CharacterQuiz', { characterIds: [characterId] });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {/* Large character display */}
        <View style={styles.characterDisplay}>
          <Text style={styles.largeSymbol}>{character.symbol}</Text>
          <AudioButton text={character.symbol} size={40} color="#6200ee" />
        </View>

        {/* Romanization */}
        <Text style={styles.romanization}>{character.romanization}</Text>

        {/* Speed controls */}
        <View style={styles.speedControls}>
          <Text style={styles.speedLabel}>Listen at different speeds:</Text>
          <View style={styles.speedButtons}>
            <Button
              mode="outlined"
              compact
              onPress={() => {}}
              icon={(props) => <AudioButton text={character.symbol} speed={0.5} size={20} />}
            >
              Slow (0.5x)
            </Button>
            <Button
              mode="outlined"
              compact
              onPress={() => {}}
              icon={(props) => <AudioButton text={character.symbol} speed={1.0} size={20} />}
            >
              Normal
            </Button>
            <Button
              mode="outlined"
              compact
              onPress={() => {}}
              icon={(props) => <AudioButton text={character.symbol} speed={1.5} size={20} />}
            >
              Fast (1.5x)
            </Button>
          </View>
        </View>
      </View>

      {/* Character Information */}
      <Card style={styles.card}>
        <Card.Title title="Character Information" />
        <Card.Content>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Type:</Text>
            <Text style={styles.infoValue}>{character.type}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Category:</Text>
            <Text style={styles.infoValue}>{character.category}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Romanization:</Text>
            <Text style={styles.infoValue}>{character.romanization}</Text>
          </View>
          <View style={styles.descriptionContainer}>
            <Text style={styles.infoLabel}>Description:</Text>
            <Text style={styles.description}>{character.description}</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Progress Information */}
      {progress && (
        <Card style={styles.card}>
          <Card.Title title="Your Progress" />
          <Card.Content>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Mastery Level:</Text>
              <Text style={styles.infoValue}>
                {progress.masteryLevel || 0} / 5
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Times Seen:</Text>
              <Text style={styles.infoValue}>{progress.exposureCount || 0}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Correct Answers:</Text>
              <Text style={styles.infoValue}>
                {progress.correctCount || 0} / {progress.totalAttempts || 0}
              </Text>
            </View>
            {progress.totalAttempts > 0 && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Accuracy:</Text>
                <Text style={styles.infoValue}>
                  {Math.round((progress.correctCount / progress.totalAttempts) * 100)}%
                </Text>
              </View>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Practice Button */}
      <Button
        mode="contained"
        onPress={handlePractice}
        style={styles.practiceButton}
        icon="gamepad-variant"
      >
        Practice This Character
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    elevation: 2,
  },
  characterDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  largeSymbol: {
    fontSize: 120,
    fontWeight: 'bold',
    color: '#333',
  },
  romanization: {
    fontSize: 32,
    color: '#666',
    marginTop: 8,
  },
  speedControls: {
    marginTop: 24,
    width: '100%',
  },
  speedLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  speedButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 8,
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: 6,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 140,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  descriptionContainer: {
    marginTop: 8,
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginTop: 4,
    fontStyle: 'italic',
  },
  practiceButton: {
    margin: 16,
    marginBottom: 32,
  },
});
