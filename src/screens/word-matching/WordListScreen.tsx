import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Searchbar, Chip, SegmentedButtons, Modal, Portal, Button, IconButton } from 'react-native-paper';
import { BASIC_WORDS } from '@/data/zhuyin/words';
import type { ChineseWord } from '@/types/zhuyin';
import AudioButton from '@/components/common/AudioButton';

type FilterType = 'all' | 'numbers' | 'family' | 'common' | 'verbs';

export default function WordListScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Get all unique categories
  const allCategories = useMemo(() => {
    const categoriesSet = new Set<string>();
    BASIC_WORDS.forEach((word) => {
      word.category?.forEach((cat) => categoriesSet.add(cat));
    });
    return Array.from(categoriesSet);
  }, []);

  // Filter words based on search, category, and difficulty
  const filteredWords = useMemo(() => {
    return BASIC_WORDS.filter((word) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        word.traditional.includes(searchQuery) ||
        word.zhuyin.includes(searchQuery) ||
        word.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.english.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory =
        selectedFilter === 'all' || word.category?.includes(selectedFilter);

      // Difficulty filter
      const matchesDifficulty =
        selectedDifficulty === 'all' ||
        word.difficulty === parseInt(selectedDifficulty);

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, selectedFilter, selectedDifficulty]);

  const renderWordCard = ({ item }: { item: ChineseWord }) => (
    <Card style={styles.wordCard}>
      <Card.Content>
        {/* Chinese word and audio button */}
        <View style={styles.wordHeader}>
          <Text style={styles.chineseText}>{item.traditional}</Text>
          <AudioButton text={item.traditional} size={24} />
        </View>

        {/* Details and badges in the same row */}
        <View style={styles.contentRow}>
          <View style={styles.wordDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Zhuyin:</Text>
              <Text style={styles.zhuyinText}>{item.zhuyin}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Pinyin:</Text>
              <Text style={styles.pinyinText}>{item.pinyin}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>English:</Text>
              <Text style={styles.englishText}>{item.english}</Text>
            </View>
          </View>

          <View style={styles.badges}>
            {item.hskLevel && (
              <Chip mode="outlined" style={styles.hskChip}>
                HSK {item.hskLevel}
              </Chip>
            )}
            {item.tocflLevel && (
              <Chip mode="outlined" style={styles.tocflChip}>
                TOCFL {item.tocflLevel}
              </Chip>
            )}
            <Chip
              mode="flat"
              style={[
                styles.difficultyChip,
                { backgroundColor: getDifficultyColor(item.difficulty) },
              ]}
              textStyle={{ color: '#fff', fontSize: 12 }}
            >
              Level {item.difficulty}
            </Chip>
          </View>
        </View>

        {/* Category chips at bottom */}
        {item.category && item.category.length > 0 && (
          <View style={styles.categories}>
            {item.category.map((cat, index) => (
              <Chip key={index} mode="outlined" style={styles.categoryChip}>
                {cat}
              </Chip>
            ))}
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1:
        return '#4caf50'; // Green - Easy
      case 2:
        return '#8bc34a'; // Light Green
      case 3:
        return '#ff9800'; // Orange - Medium
      case 4:
        return '#ff5722'; // Deep Orange
      case 5:
        return '#f44336'; // Red - Hard
      default:
        return '#9e9e9e'; // Grey
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchRow}>
          <Searchbar
            placeholder="Search words..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchbar}
          />
          <IconButton
            icon="filter-variant"
            size={24}
            mode="contained"
            onPress={() => setFilterModalVisible(true)}
            style={styles.filterButton}
          />
        </View>
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredWords.length} word{filteredWords.length !== 1 ? 's' : ''} found
        </Text>
        {(selectedDifficulty !== 'all' || selectedFilter !== 'all') && (
          <Chip
            icon="close"
            onPress={() => {
              setSelectedDifficulty('all');
              setSelectedFilter('all');
            }}
            style={styles.clearFilterChip}
          >
            Clear filters
          </Chip>
        )}
      </View>

      <FlatList
        data={filteredWords}
        renderItem={renderWordCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <Portal>
        <Modal
          visible={filterModalVisible}
          onDismiss={() => setFilterModalVisible(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Card>
            <Card.Title title="Filters" />
            <Card.Content>
              <Text style={styles.filterTitle}>Difficulty:</Text>
              <SegmentedButtons
                value={selectedDifficulty}
                onValueChange={setSelectedDifficulty}
                buttons={[
                  { value: 'all', label: 'All' },
                  { value: '1', label: '1' },
                  { value: '2', label: '2' },
                  { value: '3', label: '3' },
                ]}
                style={styles.segmentedButtons}
              />

              <Text style={styles.filterTitle}>Category:</Text>
              <View style={styles.filterChips}>
                <Chip
                  mode={selectedFilter === 'all' ? 'flat' : 'outlined'}
                  selected={selectedFilter === 'all'}
                  onPress={() => setSelectedFilter('all')}
                  style={styles.filterChip}
                >
                  All
                </Chip>
                {allCategories.slice(0, 6).map((category) => (
                  <Chip
                    key={category}
                    mode={selectedFilter === category ? 'flat' : 'outlined'}
                    selected={selectedFilter === category}
                    onPress={() => setSelectedFilter(category as FilterType)}
                    style={styles.filterChip}
                  >
                    {category}
                  </Chip>
                ))}
              </View>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => setFilterModalVisible(false)}>Done</Button>
            </Card.Actions>
          </Card>
        </Modal>
      </Portal>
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchbar: {
    flex: 1,
    elevation: 0,
    backgroundColor: '#f5f5f5',
  },
  filterButton: {
    margin: 0,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    marginTop: 8,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  filterChip: {
    marginRight: 4,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  wordCard: {
    marginBottom: 12,
    elevation: 2,
  },
  wordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  contentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  chineseText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
  },
  badges: {
    flexDirection: 'column',
    gap: 8,
    alignItems: 'flex-end',
  },
  hskChip: {
    marginVertical: 2,
  },
  tocflChip: {
    marginVertical: 2,
  },
  difficultyChip: {
    marginVertical: 2,
  },
  wordDetails: {
    flex: 1,
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 70,
  },
  zhuyinText: {
    fontSize: 20,
    color: '#333',
    fontWeight: '500',
  },
  pinyinText: {
    fontSize: 16,
    color: '#333',
  },
  englishText: {
    fontSize: 16,
    color: '#333',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
    marginBottom: 4,
  },
  categoryChip: {
    marginVertical: 4,
  },
  clearFilterChip: {
    marginVertical: 4,
  },
  modalContent: {
    margin: 20,
  },
});
