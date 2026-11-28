import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  useWindowDimensions,
  Platform,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  ViewToken,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { ShortItem, Category } from './src/types';
import { fetchShorts, getBookmarks, toggleBookmark } from './src/services/api';
import { ShortCard } from './src/components/ShortCard';
import { HeaderBar } from './src/components/HeaderBar';
import { CategoryFilter } from './src/components/CategoryFilter';
import { BookmarksModal } from './src/components/BookmarksModal';

export default function App() {
  const { height: windowHeight } = useWindowDimensions();
  const [allShorts, setAllShorts] = useState<ShortItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);

  const flatListRef = useRef<FlatList>(null);

  // Height available for the ShortCard
  // Header is 50, CategoryFilter is 44 -> Available card height
  const cardHeight = windowHeight - 94;

  const loadData = async () => {
    try {
      const [shorts, bookmarks] = await Promise.all([
        fetchShorts(),
        getBookmarks(),
      ]);
      setAllShorts(shorts);
      setBookmarkedIds(bookmarks);
    } catch {
      // handled inside fetchShorts
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    await loadData();
  };

  const handleToggleBookmark = async (id: string) => {
    const updated = await toggleBookmark(id);
    setBookmarkedIds(updated);
  };

  const filteredShorts = useMemo(() => {
    if (selectedCategory === 'all') {
      return allShorts;
    }
    return allShorts.filter((item) => item.category === selectedCategory);
  }, [allShorts, selectedCategory]);

  const bookmarkedItems = useMemo(() => {
    return allShorts.filter((item) => bookmarkedIds.includes(item.id));
  }, [allShorts, bookmarkedIds]);

  const onViewableItemsChanged = useRef(
    ({ changed }: { changed: ViewToken[] }) => {
      if (changed.length > 0 && changed[0].isViewable) {
        if (Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 70,
  }).current;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="light" backgroundColor="#09090b" />
      <StatusBar barStyle="light-content" backgroundColor="#09090b" />

      {/* Top Header Bar */}
      <HeaderBar
        onPressBookmarks={() => setIsBookmarksOpen(true)}
        onRefresh={handleRefresh}
        bookmarksCount={bookmarkedIds.length}
        isRefreshing={refreshing}
      />

      {/* Horizontal Category Pill Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          if (flatListRef.current) {
            flatListRef.current.scrollToOffset({ offset: 0, animated: false });
          }
        }}
      />

      {/* Main Full-Screen Vertical Swipe Deck */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#38bdf8" />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={filteredShorts}
          keyExtractor={(item) => item.id}
          pagingEnabled
          decelerationRate="fast"
          snapToInterval={cardHeight}
          snapToAlignment="start"
          showsVerticalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          getItemLayout={(_, index) => ({
            length: cardHeight,
            offset: cardHeight * index,
            index,
          })}
          renderItem={({ item }) => (
            <ShortCard
              item={item}
              height={cardHeight}
              isBookmarked={bookmarkedIds.includes(item.id)}
              onToggleBookmark={handleToggleBookmark}
            />
          )}
        />
      )}

      {/* Saved Bookmarks Modal */}
      <BookmarksModal
        visible={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedItems={bookmarkedItems}
        onRemoveBookmark={handleToggleBookmark}
        onSelectShort={(selected) => {
          const idx = filteredShorts.findIndex((s) => s.id === selected.id);
          if (idx !== -1 && flatListRef.current) {
            flatListRef.current.scrollToIndex({ index: idx, animated: true });
          }
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#09090b',
  },
});
