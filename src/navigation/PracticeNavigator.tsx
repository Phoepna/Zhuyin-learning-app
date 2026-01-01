import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import type { PracticeStackParamList } from '@/types/navigation';

// Screens
import WordMatchingGameScreen from '@/screens/word-matching/WordMatchingGameScreen';
import WordListScreen from '@/screens/word-matching/WordListScreen';

const Stack = createStackNavigator<PracticeStackParamList>();

export default function PracticeNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="WordMatching"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6200ee',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="WordMatching"
        component={WordMatchingGameScreen}
        options={{ title: 'Word Matching Game' }}
      />
      <Stack.Screen
        name="WordList"
        component={WordListScreen}
        options={{ title: 'Word List' }}
      />
    </Stack.Navigator>
  );
}
