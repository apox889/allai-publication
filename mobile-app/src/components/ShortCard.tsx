import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Share,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Haptics from 'expo-haptics';
import { ShortItem, Category } from '../types';

interface ShortCardProps {
  item: ShortItem;
  height: number;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

const CATEGORY_COLORS: Record<Category, { bg: string; text: string; border: string }> = {
  all: { bg: '#27272a', text: '#f4f4f5', border: '#3f3f46' },
  antigravity: { bg: 'rgba(16, 185, 129, 0.15)', text: '#34d399', border: '#059669' },
  claude: { bg: 'rgba(249, 115, 22, 0.15)', text: '#fb923c', border: '#ea580c' },
  codex: { bg: 'rgba(6, 182, 212, 0.15)', text: '#22d3ee', border: '#0891b2' },
  'quiet-releases': { bg: 'rgba(139, 92, 246, 0.15)', text: '#a78bfa', border: '#7c3aed' },
  'viral-audit': { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171', border: '#dc2626' },
  'reddit-hypes': { bg: 'rgba(234, 179, 8, 0.15)', text: '#facc15', border: '#ca8a04' },
  skills: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: '#2563eb' },
  'deep-dive': { bg: 'rgba(236, 72, 153, 0.15)', text: '#f472b6', border: '#db2777' },
  news: { bg: 'rgba(161, 161, 170, 0.15)', text: '#e4e4e7', border: '#71717a' },
};

export const ShortCard: React.FC<ShortCardProps> = ({
  item,
  height,
  isBookmarked,
  onToggleBookmark,
}) => {
  const categoryStyle = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.news;

  const handleOpenSource = async () => {
    try {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      const targetUrl = item.original_reporting?.url || item.article_url;
      await WebBrowser.openBrowserAsync(targetUrl);
    } catch {
      // fallback
    }
  };

  const handleShare = async () => {
    try {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      await Share.share({
        title: item.title,
        message: `${item.title}\n\n${item.what_actually_changed}\n\nRead more: ${item.article_url}`,
      });
    } catch {
      // ignore
    }
  };

  const handleBookmarkPress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onToggleBookmark(item.id);
  };

  // Format date
  const dateFormatted = new Date(item.published_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={[styles.container, { height }]}>
      {/* Top Hero Image with Gradient */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(9, 9, 11, 0.2)', 'rgba(9, 9, 11, 0.85)', '#09090b']}
          style={styles.gradient}
        />

        {/* Floating Category Pill & Date */}
        <View style={styles.badgeRow}>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: categoryStyle.bg, borderColor: categoryStyle.border },
            ]}
          >
            <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
              {item.category.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.dateText}>{dateFormatted}</Text>
        </View>
      </View>

      {/* Card Content Section */}
      <View style={styles.contentSection}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Main Technical Headline */}
          <Text style={styles.headline} numberOfLines={3}>
            {item.title}
          </Text>

          {/* What Actually Changed (Inshorts core summary) */}
          <View style={styles.deltaBox}>
            <View style={styles.deltaHeaderRow}>
              <Ionicons name="flash" size={14} color="#10b981" />
              <Text style={styles.deltaTitle}>WHAT ACTUALLY CHANGED</Text>
            </View>
            <Text style={styles.deltaBody}>{item.what_actually_changed}</Text>
          </View>

          {/* Key Takeaways */}
          {item.key_takeaways && item.key_takeaways.length > 0 && (
            <View style={styles.takeawaysContainer}>
              {item.key_takeaways.map((takeaway, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.bulletText}>{takeaway}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Artifact Snippet / Command */}
          {item.artifacts && item.artifacts.length > 0 && item.artifacts[0].code && (
            <View style={styles.artifactBox}>
              <View style={styles.artifactHeader}>
                <Ionicons name="terminal-outline" size={13} color="#a1a1aa" />
                <Text style={styles.artifactLabel}>
                  {item.artifacts[0].label}
                </Text>
              </View>
              <Text style={styles.artifactCode} numberOfLines={1}>
                {item.artifacts[0].code}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Bottom Sticky Action Footer */}
      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={styles.sourceButton}
          onPress={handleOpenSource}
          activeOpacity={0.7}
        >
          <Ionicons name="open-outline" size={14} color="#94a3b8" />
          <Text style={styles.sourceText} numberOfLines={1}>
            {item.original_reporting?.credit_prefix || 'Via'}{' '}
            <Text style={styles.sourceOutlet}>
              {item.original_reporting?.outlet_name || 'All AI'}
            </Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleBookmarkPress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isBookmarked ? '#f59e0b' : '#a1a1aa'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleShare}
            activeOpacity={0.7}
          >
            <Ionicons name="share-social-outline" size={20} color="#a1a1aa" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#09090b',
    justifyContent: 'space-between',
  },
  imageContainer: {
    height: '34%',
    width: '100%',
    position: 'relative',
    backgroundColor: '#18181b',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  badgeRow: {
    position: 'absolute',
    bottom: 12,
    left: 18,
    right: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#a1a1aa',
    fontWeight: '500',
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 6,
  },
  scrollContent: {
    paddingBottom: 8,
  },
  headline: {
    fontSize: 19,
    fontWeight: '800',
    color: '#fafafa',
    lineHeight: 26,
    marginBottom: 12,
  },
  deltaBox: {
    backgroundColor: 'rgba(24, 24, 27, 0.85)',
    borderLeftWidth: 3,
    borderLeftColor: '#10b981',
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
  },
  deltaHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  deltaTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#10b981',
    letterSpacing: 0.8,
    marginLeft: 5,
  },
  deltaBody: {
    fontSize: 13.5,
    color: '#e4e4e7',
    lineHeight: 20,
    fontWeight: '400',
  },
  takeawaysContainer: {
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 7,
  },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#38bdf8',
    marginTop: 7,
    marginRight: 9,
  },
  bulletText: {
    flex: 1,
    fontSize: 12.5,
    color: '#d4d4d8',
    lineHeight: 18,
  },
  artifactBox: {
    backgroundColor: '#121215',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
  },
  artifactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  artifactLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#a1a1aa',
    marginLeft: 5,
  },
  artifactCode: {
    fontSize: 11.5,
    color: '#34d399',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  footerContainer: {
    height: 56,
    borderTopWidth: 1,
    borderTopColor: '#27272a',
    backgroundColor: '#0c0c0e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  sourceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '65%',
  },
  sourceText: {
    fontSize: 12,
    color: '#94a3b8',
    marginLeft: 6,
  },
  sourceOutlet: {
    color: '#38bdf8',
    fontWeight: '600',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginLeft: 6,
  },
});
