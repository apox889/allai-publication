import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderBarProps {
  onPressBookmarks: () => void;
  onRefresh: () => void;
  bookmarksCount: number;
  isRefreshing: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onPressBookmarks,
  onRefresh,
  bookmarksCount,
  isRefreshing,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.logoRow}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandTitle}>ALL AI</Text>
        </View>
        <Text style={styles.subTitle}>SHORTS</Text>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onRefresh}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isRefreshing ? 'sync-circle' : 'refresh-outline'}
            size={22}
            color="#a1a1aa"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onPressBookmarks}
          activeOpacity={0.7}
        >
          <Ionicons name="bookmarks-outline" size={21} color="#a1a1aa" />
          {bookmarksCount > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{bookmarksCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 50,
    backgroundColor: '#09090b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#18181b',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandBadge: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    marginRight: 6,
  },
  brandTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  subTitle: {
    color: '#e4e4e7',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 6,
    position: 'relative',
  },
  countBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#f59e0b',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  countText: {
    color: '#000000',
    fontSize: 10,
    fontWeight: '800',
  },
});
