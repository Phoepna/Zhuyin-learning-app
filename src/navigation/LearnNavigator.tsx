import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CharacterListScreen from '@/screens/character-recognition/CharacterListScreen';
import CharacterDetailScreen from '@/screens/character-recognition/CharacterDetailScreen';
import CharacterQuizScreen from '@/screens/character-recognition/CharacterQuizScreen';
import CombinationBuilderScreen from '@/screens/combination-practice/CombinationBuilderScreen';
import CombinationQuizScreen from '@/screens/combination-practice/CombinationQuizScreen';
import type { LearnStackParamList } from '@/types/navigation';

const Stack = createStackNavigator<LearnStackParamList>();

export default function LearnNavigator() {
  return (
    <Stack.Navigator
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
        name="CharacterList"
        component={CharacterListScreen}
        options={{ title: 'Learn Characters' }}
      />
      <Stack.Screen
        name="CharacterDetail"
        component={CharacterDetailScreen}
        options={{ title: 'Character Detail' }}
      />
      <Stack.Screen
        name="CharacterQuiz"
        component={CharacterQuizScreen}
        options={{ title: 'Character Quiz' }}
      />
      <Stack.Screen
        name="CombinationBuilder"
        component={CombinationBuilderScreen}
        options={{ title: 'Build Syllables' }}
      />
      <Stack.Screen
        name="CombinationQuiz"
        component={CombinationQuizScreen}
        options={{ title: 'Combination Quiz' }}
      />
    </Stack.Navigator>
  );
}
