import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import type { LearnStackParamList } from '@/types/navigation';
import ZhuyinKeyboard from '@/components/zhuyin/ZhuyinKeyboard';
import AudioButton from '@/components/common/AudioButton';
import { isValidCombination } from '@/utils/zhuyinUtils';
import { COMMON_COMBINATIONS } from '@/data/zhuyin/combinations';
import type { ZhuyinCombination } from '@/types/zhuyin';

const TONE_MARKS = ['ˉ', 'ˊ', 'ˇ', 'ˋ', '˙'];

export default function CombinationBuilderScreen() {
  const navigation = useNavigation<NavigationProp<LearnStackParamList>>();
  const [selectedInitial, setSelectedInitial] = useState<string | undefined>();
  const [selectedMedial, setSelectedMedial] = useState<string | undefined>();
  const [selectedFinal, setSelectedFinal] = useState<string | undefined>();
  const [selectedTone, setSelectedTone] = useState<number | undefined>();
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [matchingCombination, setMatchingCombination] = useState<ZhuyinCombination | null>(null);

  // Check validity and find matching combination
  useEffect(() => {
    // Need at least a medial or final, and a tone
    if ((!selectedMedial && !selectedFinal) || !selectedTone) {
      setMatchingCombination(null);
      return;
    }

    // Check if valid
    const valid = isValidCombination(selectedInitial, selectedMedial, selectedFinal);

    if (!valid) {
      setMatchingCombination(null);
      return;
    }

    // Build syllable
    const syllable = `${selectedInitial || ''}${selectedMedial || ''}${selectedFinal || ''}`;

    // Find matching combination in data
    const match = COMMON_COMBINATIONS.find(
      (combo) =>
        combo.initial === selectedInitial &&
        combo.medial === selectedMedial &&
        combo.final === selectedFinal &&
        combo.tone === selectedTone
    );

    setMatchingCombination(match || null);
  }, [selectedInitial, selectedMedial, selectedFinal, selectedTone]);

  const handleClear = () => {
    setSelectedInitial(undefined);
    setSelectedMedial(undefined);
    setSelectedFinal(undefined);
    setSelectedTone(undefined);
    setMatchingCombination(null);
  };

  const handleValidate = () => {
    if (!selectedTone) {
      setSnackbarMessage('Please select a tone!');
      setSnackbarVisible(true);
      return;
    }

    if (!selectedMedial && !selectedFinal) {
      setSnackbarMessage('Please select at least a medial or final!');
      setSnackbarVisible(true);
      return;
    }

    const valid = isValidCombination(selectedInitial, selectedMedial, selectedFinal);

    if (valid) {
      if (matchingCombination) {
        setSnackbarMessage(`✓ Valid! This is "${matchingCombination.pinyin}"`);
      } else {
        setSnackbarMessage('✓ Valid combination!');
      }
    } else {
      setSnackbarMessage('✗ Invalid combination - check Zhuyin rules!');
    }
    setSnackbarVisible(true);
  };

  const isValid = selectedTone && (selectedMedial || selectedFinal) &&
                  isValidCombination(selectedInitial, selectedMedial, selectedFinal);

  const syllable = `${selectedInitial || ''}${selectedMedial || ''}${selectedFinal || ''}`;
  const syllableWithTone = selectedTone ? `${syllable}${TONE_MARKS[selectedTone - 1]}` : syllable;

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Preview Card */}
        <Card style={styles.previewCard}>
          <Card.Content>
            <Text style={styles.previewTitle}>Your Syllable:</Text>
            <View style={styles.previewRow}>
              <Text style={styles.syllableDisplay}>
                {syllableWithTone || '(empty)'}
              </Text>
              {isValid && syllable && (
                <AudioButton text={syllable} size={32} />
              )}
            </View>

            {matchingCombination && (
              <View style={styles.matchInfo}>
                <Text style={styles.matchLabel}>Pinyin:</Text>
                <Text style={styles.matchValue}>
                  {matchingCombination.pinyin}{matchingCombination.tone}
                </Text>
              </View>
            )}

            {matchingCombination?.exampleWords && matchingCombination.exampleWords.length > 0 && (
              <View style={styles.matchInfo}>
                <Text style={styles.matchLabel}>Example Words:</Text>
                <Text style={styles.matchValue}>
                  {matchingCombination.exampleWords.join(', ')}
                </Text>
              </View>
            )}

            <View style={styles.statusRow}>
              {isValid ? (
                <Text style={styles.validText}>✓ Valid combination</Text>
              ) : selectedTone && (selectedMedial || selectedFinal) ? (
                <Text style={styles.invalidText}>✗ Invalid combination</Text>
              ) : (
                <Text style={styles.helpText}>
                  Select components to build a syllable
                </Text>
              )}
            </View>
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            mode="outlined"
            onPress={handleClear}
            style={styles.actionButton}
          >
            Clear All
          </Button>
          <Button
            mode="contained"
            onPress={handleValidate}
            style={styles.actionButton}
            disabled={!selectedTone || (!selectedMedial && !selectedFinal)}
          >
            Validate
          </Button>
        </View>

        {/* Quiz Button */}
        <View style={styles.quizButtonContainer}>
          <Button
            mode="contained"
            icon="brain"
            onPress={() => navigation.navigate('CombinationQuiz')}
            style={styles.quizButton}
          >
            Take Combination Quiz
          </Button>
        </View>

        {/* Keyboard */}
        <ZhuyinKeyboard
          selectedInitial={selectedInitial}
          selectedMedial={selectedMedial}
          selectedFinal={selectedFinal}
          selectedTone={selectedTone}
          onSelectInitial={setSelectedInitial}
          onSelectMedial={setSelectedMedial}
          onSelectFinal={setSelectedFinal}
          onSelectTone={setSelectedTone}
        />

        {/* Help Card */}
        <Card style={styles.helpCard}>
          <Card.Title title="How to Build Syllables" />
          <Card.Content>
            <Text style={styles.helpText}>
              • <Text style={styles.bold}>Initial</Text> (聲母): Optional consonant at the start{'\n'}
              • <Text style={styles.bold}>Medial</Text> (介音): ㄧ ㄨ ㄩ - Optional glide{'\n'}
              • <Text style={styles.bold}>Final</Text> (韻母): Main vowel sound{'\n'}
              • <Text style={styles.bold}>Tone</Text> (聲調): Required! (1-5){'\n\n'}
              At minimum, you need a medial OR final, plus a tone.{'\n'}
              Not all combinations are valid - experiment and learn!
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  previewCard: {
    margin: 16,
    elevation: 4,
  },
  previewTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginVertical: 16,
  },
  syllableDisplay: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#333',
  },
  matchInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  matchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginRight: 8,
  },
  matchValue: {
    fontSize: 14,
    color: '#333',
  },
  statusRow: {
    marginTop: 16,
    alignItems: 'center',
  },
  validText: {
    fontSize: 16,
    color: '#4caf50',
    fontWeight: '600',
  },
  invalidText: {
    fontSize: 16,
    color: '#f44336',
    fontWeight: '600',
  },
  helpText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  bold: {
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  quizButtonContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  quizButton: {
    paddingVertical: 6,
  },
  helpCard: {
    margin: 16,
    marginTop: 8,
    marginBottom: 32,
    elevation: 2,
  },
});
