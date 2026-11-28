import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ShortItem } from '../types';

interface BookmarksModalProps {
  visible: boolean;
  onClose: () => void;
  bookmarkedItems: ShortItem[];
  onSelectShort: (item: ShortItem) => void;
  onRemoveBookmark: (id: string) => void;
}

export const BookmarksModal: React.FC<BookmarksModalProps> = ({
  visible,
  onClose,
  bookmarkedItems,
  onSelectShort,
  onRemoveBookmark,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Saved Shorts ({bookmarkedItems.length})</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#fafafa" />
          </TouchableOpacity>
        </View>

        {bookmarkedItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="bookmark-outline" size={48} color="#3f3f46" />
            <Text style={styles.emptyText}>No saved shorts yet.</Text>
            <Text style={styles.emptySubText}>
              Tap the bookmark icon on any short to save it for offline reading.
            </Text>
          </View>
        ) : (
          <FlatList
            data={bookmarkedItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.cardItem}
                onPress={() => {
                  onSelectShort(item);
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <View style={styles.cardTextContainer}>
                  <Text style={styles.categoryBadgeText}>
                    {item.category.toUpperCase()}
                  </Text>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardSnippet} numberOfLines={2}>
                    {item.what_actually_changed}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => onRemoveBookmark(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        )}
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fafafa',
  },
  closeButton: {
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e4e4e7',
    marginTop: 12,
  },
  emptySubText: {
    fontSize: 13,
    color: '#71717a',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  cardItem: {
    backgroundColor: '#18181b',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#27272a',
  },
  cardTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#38bdf8',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f4f4f5',
    lineHeight: 18,
    marginBottom: 4,
  },
  cardSnippet: {
    fontSize: 12,
    color: '#a1a1aa',
    lineHeight: 16,
  },
  removeButton: {
    padding: 8,
  },
});
