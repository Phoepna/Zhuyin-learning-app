import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { audioService } from '@/services/audio/AudioService';

interface AudioButtonProps {
  text: string;
  speed?: number;
  size?: number;
  color?: string;
  disabled?: boolean;
}

export default function AudioButton({
  text,
  speed = 1.0,
  size = 24,
  color = '#6200ee',
  disabled = false,
}: AudioButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePress = async () => {
    if (disabled || isPlaying) return;

    try {
      setIsPlaying(true);

      // Log what we're trying to speak
      console.log('AudioButton: Attempting to speak:', text);

      if (!audioService) {
        throw new Error('AudioService is not initialized');
      }

      await audioService.speak(text, speed);
      console.log('AudioButton: Speech completed successfully');
    } catch (error) {
      console.error('Error playing audio:', error);
      console.error('AudioService available:', !!audioService);
      console.error('Text to speak:', text);

      // Show user-friendly error
      alert(`Cannot play audio. The TTS engine may not support Zhuyin symbols directly. Text: ${text}`);
    } finally {
      // Add a small delay to show the playing state
      setTimeout(() => setIsPlaying(false), 500);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={handlePress}
      disabled={disabled || isPlaying}
      activeOpacity={0.7}
    >
      {isPlaying ? (
        <ActivityIndicator size={size} color={color} />
      ) : (
        <MaterialCommunityIcons
          name="volume-high"
          size={size}
          color={disabled ? '#ccc' : color}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
