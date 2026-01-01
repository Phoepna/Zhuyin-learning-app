import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
import type { MainTabsScreenProps } from '@/types/navigation';
import { audioService } from '@/services/audio/AudioService';

type Props = MainTabsScreenProps<'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [testing, setTesting] = useState(false);

  const testAudio = async () => {
    setTesting(true);
    try {
      console.log('Running TTS test...');
      const result = await audioService.testTTS();
      if (result) {
        Alert.alert('Success', 'Audio is working! You should have heard "你好" (hello)');
      } else {
        Alert.alert('Failed', 'TTS test failed. Check your device volume and ensure TTS voices are installed.');
      }
    } catch (error) {
      console.error('Test error:', error);
      Alert.alert('Error', `TTS test error: ${error}`);
    } finally {
      setTesting(false);
    }
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>歡迎! Welcome to Learn Zhuyin</Title>
            <Paragraph style={styles.subtitle}>
              Master Taiwan's phonetic system (BoPoMoFo)
            </Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Quick Start</Title>
            <Paragraph style={styles.description}>
              Learn 37 Zhuyin characters, practice combinations, and master word pronunciation.
            </Paragraph>
          </Card.Content>
          <Card.Actions>
            <Button mode="contained" onPress={() => navigation.navigate('Learn')}>
              Start Learning
            </Button>
          </Card.Actions>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Today's Progress</Title>
            <Paragraph>Characters mastered: 0/37</Paragraph>
            <Paragraph>Study time: 0 minutes</Paragraph>
            <Paragraph>Current streak: 0 days</Paragraph>
          </Card.Content>
          <Card.Actions>
            <Button mode="outlined" onPress={() => navigation.navigate('Progress')}>
              View Details
            </Button>
          </Card.Actions>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Audio Test</Title>
            <Paragraph style={styles.description}>
              If you're not hearing audio, tap the button below to test if TTS is working on your device.
            </Paragraph>
          </Card.Content>
          <Card.Actions>
            <Button
              mode="contained"
              onPress={testAudio}
              loading={testing}
              disabled={testing}
            >
              Test Audio (Should say "你好")
            </Button>
          </Card.Actions>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Features</Title>
            <View style={styles.featureList}>
              <Paragraph>✓ Character Recognition</Paragraph>
              <Paragraph>✓ Combination Practice</Paragraph>
              <Paragraph>✓ Word Matching Games</Paragraph>
              <Paragraph>✓ Audio Pronunciation (TTS)</Paragraph>
              <Paragraph>✓ Progress Tracking</Paragraph>
            </View>
          </Card.Content>
        </Card>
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
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  description: {
    marginTop: 8,
    marginBottom: 12,
  },
  featureList: {
    marginTop: 8,
  },
});
