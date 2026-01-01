import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Share } from 'react-native';
import { Text, Card, Switch, Button, List, Divider, SegmentedButtons } from 'react-native-paper';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useProgressStore } from '@/store/useProgressStore';
import { useQuizStore } from '@/store/useQuizStore';
import AudioService from '@/services/audio/AudioService';

export default function SettingsScreen() {
  const showPinyin = useSettingsStore((state) => state.showPinyin);
  const autoPlayAudio = useSettingsStore((state) => state.autoPlayAudio);
  const ttsSpeed = useSettingsStore((state) => state.ttsSpeed);
  const dailyGoal = useSettingsStore((state) => state.dailyGoal);

  const setShowPinyin = useSettingsStore((state) => state.setShowPinyin);
  const setAutoPlayAudio = useSettingsStore((state) => state.setAutoPlayAudio);
  const setTTSSpeed = useSettingsStore((state) => state.setTTSSpeed);
  const setDailyGoal = useSettingsStore((state) => state.setDailyGoal);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  const resetProgress = useProgressStore((state) => state.resetProgress);
  const clearQuizHistory = useQuizStore((state) => state.clearHistory);

  const characters = useProgressStore((state) => state.characters);
  const quizResults = useQuizStore((state) => state.quizResults);

  const [isExporting, setIsExporting] = useState(false);

  // Handle toggle switches
  const handleToggleAutoPlay = (value: boolean) => {
    setAutoPlayAudio(value);
  };

  const handleToggleShowPinyin = (value: boolean) => {
    setShowPinyin(value);
  };

  // Handle TTS speed change
  const handleSpeedChange = (value: string) => {
    const speed = parseFloat(value);
    setTTSSpeed(speed);
  };

  // Export progress data
  const handleExportProgress = async () => {
    try {
      setIsExporting(true);

      const exportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        settings: {
          showPinyin,
          autoPlayAudio,
          ttsSpeed,
          dailyGoal,
        },
        characters,
        quizResults,
      };

      const jsonString = JSON.stringify(exportData, null, 2);

      // Share the data
      await Share.share({
        message: jsonString,
        title: 'Zhuyin Learning Progress Export',
      });
    } catch (error) {
      console.error('Error exporting progress:', error);
      Alert.alert('Error', 'Failed to export progress data');
    } finally {
      setIsExporting(false);
    }
  };

  // Clear all progress
  const handleClearProgress = () => {
    Alert.alert(
      'Clear All Progress',
      'Are you sure you want to clear all your learning progress? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            clearQuizHistory();
            Alert.alert('Success', 'All progress has been cleared');
          },
        },
      ]
    );
  };

  // Reset settings
  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default values?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetSettings();
            Alert.alert('Success', 'Settings have been reset to defaults');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Audio Settings */}
        <Card style={styles.card}>
          <Card.Title title="Audio Settings" titleStyle={styles.cardTitle} />
          <Card.Content>
            <List.Item
              title="Auto-play Audio"
              description="Automatically play audio when viewing characters"
              right={() => (
                <Switch
                  value={autoPlayAudio}
                  onValueChange={handleToggleAutoPlay}
                />
              )}
            />
            <Divider />
            <View style={styles.settingSection}>
              <Text style={styles.settingLabel}>Speech Speed</Text>
              <Text style={styles.settingDescription}>
                Adjust the speed of pronunciation audio
              </Text>
              <SegmentedButtons
                value={ttsSpeed.toString()}
                onValueChange={handleSpeedChange}
                buttons={[
                  { value: '0.5', label: 'Slow' },
                  { value: '0.75', label: 'Medium' },
                  { value: '1.0', label: 'Normal' },
                  { value: '1.25', label: 'Fast' },
                ]}
                style={styles.speedButtons}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Display Settings */}
        <Card style={styles.card}>
          <Card.Title title="Display Settings" titleStyle={styles.cardTitle} />
          <Card.Content>
            <List.Item
              title="Show Pinyin"
              description="Display Pinyin romanization alongside Zhuyin"
              right={() => (
                <Switch
                  value={showPinyin}
                  onValueChange={handleToggleShowPinyin}
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* Learning Settings */}
        <Card style={styles.card}>
          <Card.Title title="Learning Settings" titleStyle={styles.cardTitle} />
          <Card.Content>
            <View style={styles.settingSection}>
              <Text style={styles.settingLabel}>Daily Goal</Text>
              <Text style={styles.settingDescription}>
                Number of new characters to learn per day
              </Text>
              <SegmentedButtons
                value={dailyGoal.toString()}
                onValueChange={(value) => setDailyGoal(parseInt(value))}
                buttons={[
                  { value: '5', label: '5' },
                  { value: '10', label: '10' },
                  { value: '15', label: '15' },
                  { value: '20', label: '20' },
                ]}
                style={styles.speedButtons}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Data Management */}
        <Card style={styles.card}>
          <Card.Title title="Data Management" titleStyle={styles.cardTitle} />
          <Card.Content>
            <View style={styles.dataStats}>
              <View style={styles.dataStat}>
                <Text style={styles.dataStatValue}>{Object.keys(characters).length}</Text>
                <Text style={styles.dataStatLabel}>Characters Learned</Text>
              </View>
              <View style={styles.dataStat}>
                <Text style={styles.dataStatValue}>{quizResults.length}</Text>
                <Text style={styles.dataStatLabel}>Quiz Results</Text>
              </View>
            </View>

            <Button
              mode="outlined"
              onPress={handleExportProgress}
              loading={isExporting}
              disabled={isExporting}
              icon="export"
              style={styles.actionButton}
            >
              Export Progress
            </Button>

            <Button
              mode="outlined"
              onPress={handleResetSettings}
              icon="restore"
              style={styles.actionButton}
            >
              Reset Settings
            </Button>

            <Button
              mode="outlined"
              onPress={handleClearProgress}
              icon="delete-forever"
              textColor="#f44336"
              style={styles.actionButton}
            >
              Clear All Progress
            </Button>
          </Card.Content>
        </Card>

        {/* About */}
        <Card style={styles.card}>
          <Card.Title title="About" titleStyle={styles.cardTitle} />
          <Card.Content>
            <Text style={styles.aboutText}>
              Zhuyin Learning App
            </Text>
            <Text style={styles.aboutVersion}>Version 1.0.0</Text>
            <Text style={styles.aboutDescription}>
              A mobile application designed to help you learn Zhuyin (Bopomofo),
              Taiwan's phonetic system for Mandarin Chinese.
            </Text>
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
  settingSection: {
    paddingVertical: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  speedButtons: {
    marginTop: 8,
  },
  dataStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
    paddingVertical: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  dataStat: {
    alignItems: 'center',
  },
  dataStatValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  dataStatLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actionButton: {
    marginVertical: 8,
  },
  aboutText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  aboutDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
