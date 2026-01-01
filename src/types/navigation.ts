// Navigation types for React Navigation

import type { StackScreenProps } from '@react-navigation/stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

/**
 * Root stack navigator param list
 */
export type RootStackParamList = {
  MainTabs: undefined;
};

/**
 * Main bottom tab navigator param list
 */
export type MainTabsParamList = {
  Home: undefined;
  Learn: undefined;
  Practice: undefined;
  Progress: undefined;
};

/**
 * Learn stack navigator param list
 */
export type LearnStackParamList = {
  CharacterList: undefined;
  CharacterDetail: { characterId: string };
  CharacterQuiz: { characterIds?: string[] };
  CombinationBuilder: undefined;
  CombinationQuiz: undefined;
};

/**
 * Practice stack navigator param list
 */
export type PracticeStackParamList = {
  WordMatching: undefined;
  WordList: undefined;
};

/**
 * Progress stack navigator param list
 */
export type ProgressStackParamList = {
  ProgressOverview: undefined;
  Settings: undefined;
};

/**
 * Screen props type helpers
 */
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

export type MainTabsScreenProps<T extends keyof MainTabsParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabsParamList, T>,
    StackScreenProps<RootStackParamList>
  >;

export type LearnStackScreenProps<T extends keyof LearnStackParamList> =
  StackScreenProps<LearnStackParamList, T>;

export type PracticeStackScreenProps<T extends keyof PracticeStackParamList> =
  StackScreenProps<PracticeStackParamList, T>;

export type ProgressStackScreenProps<T extends keyof ProgressStackParamList> =
  StackScreenProps<ProgressStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
