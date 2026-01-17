import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import PostCard from '@/components/posts/PostCard';
import { ShimmerBlock } from '@/components/Skeleton';
import { Text, View, useThemeColor } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { CONTENT_CATEGORIES, CONTENT_CATEGORY_IDS } from '@/constants/content';
import { t } from '@/lib/i18n';
import { useAppLanguage } from '@/lib/settings';
import { fetchPosts } from '@/lib/wordpress';
import type { Post } from '@/types/wordpress';

export default function TabOneScreen() {
  const router = useRouter();
  const language = useAppLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [switchingCategory, setSwitchingCategory] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const colorScheme = useColorScheme();
  const buttonColor = useThemeColor({}, 'chipSelected');
  const buttonTextColor = colorScheme === 'dark' ? '#0f172a' : '#ffffff';
  const chipBorder = useThemeColor({}, 'border');
  const chipText = useThemeColor({}, 'text');
  const chipMuted = useThemeColor({}, 'muted');
  const skeletonAlt = useThemeColor({}, 'skeletonAlt');

  const loadPosts = async (isRefresh = false) => {
    setHasError(false);
    if (isRefresh) {
      setRefreshing(true);
      setPage(1);
      setHasMore(true);
    } else {
      setLoading(true);
    }
    try {
      const data = await fetchPosts({
        language,
        page: 1,
        categoryIds: selectedCategoryId ? [selectedCategoryId] : CONTENT_CATEGORY_IDS,
      });
      setPosts(data);
      setPage(1);
      setHasMore(data.length > 0);
    } catch (error) {
      setHasError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setSwitchingCategory(false);
    }
  };

  useEffect(() => {
    setSwitchingCategory(true);
    setPosts([]);
    setPage(1);
    setHasMore(true);
    loadPosts();
  }, [selectedCategoryId]);

  const handlePress = (post: Post) => {
    router.push(`/post/${post.id}`);
  };

  const loadMore = async () => {
    if (loadingMore || loading || refreshing || !hasMore) {
      return;
    }
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const data = await fetchPosts({
        language,
        page: nextPage,
        categoryIds: selectedCategoryId ? [selectedCategoryId] : CONTENT_CATEGORY_IDS,
      });
      setPosts((prev) => [...prev, ...data]);
      setPage(nextPage);
      setHasMore(data.length > 0);
    } catch (error) {
      setHasError(true);
    } finally {
      setLoadingMore(false);
    }
  };

  const filteredPosts = useMemo(() => {
    let result = posts;
    if (selectedTag) {
      result = result.filter((post) => post.tagNames.includes(selectedTag));
    }
    return result;
  }, [posts, selectedTag]);

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PostCard post={item} onPress={handlePress} onTagPress={setSelectedTag} />
        )}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={() => loadPosts(true)}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.sectionTitle}>{t('latestPosts', language)}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryRow}>
              <Pressable
                onPress={() => {
                  setSelectedCategoryId(null);
                  setSelectedTag(null);
                }}
                style={[
                  styles.categoryChip,
                  { borderColor: chipBorder },
                  selectedCategoryId === null && { backgroundColor: buttonColor, borderColor: buttonColor },
                ]}>
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: selectedCategoryId === null ? buttonTextColor : chipText,
                    },
                  ]}>
                  {t('allCategories', language)}
                </Text>
              </Pressable>
              {CONTENT_CATEGORIES.map((category) => (
                <Pressable
                  key={category.id}
                  onPress={() => {
                    setSelectedCategoryId(category.id);
                    setSelectedTag(null);
                  }}
                  style={[
                    styles.categoryChip,
                    { borderColor: chipBorder },
                    selectedCategoryId === category.id && {
                      backgroundColor: buttonColor,
                      borderColor: buttonColor,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.categoryText,
                      {
                        color: selectedCategoryId === category.id ? buttonTextColor : chipText,
                      },
                    ]}>
                    {category.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
            {selectedTag ? (
              <View style={styles.filterRow}>
                <Text style={styles.filterLabel}>
                  {t('filterLabel', language, { tag: selectedTag })}
                </Text>
                <Pressable
                  onPress={() => setSelectedTag(null)}
                  style={[styles.clearButton, { backgroundColor: buttonColor }]}>
                  <Text style={[styles.clearText, { color: buttonTextColor }]}>
                    {t('clearFilter', language)}
                  </Text>
                </Pressable>
              </View>
            ) : null}
            {selectedCategoryId ? (
              <Text style={[styles.filterLabel, { color: chipMuted }]}>
                {t('categoryLabel', language, {
                  name: CONTENT_CATEGORIES.find((item) => item.id === selectedCategoryId)?.name ?? '',
                })}
              </Text>
            ) : null}
          </View>
        }
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator />
            </View>
          ) : null
        }
        ListEmptyComponent={
          loading || switchingCategory ? (
            <View style={styles.skeletonContainer}>
              {Array.from({ length: 3 }).map((_, index) => (
                <View key={index} style={[styles.skeletonCard, { backgroundColor: skeletonAlt }]}>
                  <ShimmerBlock height={180} />
                  <View style={styles.skeletonBody}>
                    <ShimmerBlock height={14} style={styles.skeletonLine} />
                    <ShimmerBlock height={14} style={styles.skeletonLineShort} />
                    <ShimmerBlock height={14} style={styles.skeletonLine} />
                  </View>
                </View>
              ))}
            </View>
          ) : hasError ? (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>{t('loadError', language)}</Text>
              <Pressable onPress={() => loadPosts()} style={styles.retryButton}>
                <Text style={styles.retryText}>{t('retry', language)}</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>
                {selectedTag ? t('noPostsForTag', language) : t('noPosts', language)}
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
    gap: 8,
  },
  header: {
    gap: 8,
    marginBottom: 16,
  },
  categoryRow: {
    gap: 10,
    paddingVertical: 4,
  },
  categoryChip: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center',
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  skeletonContainer: {
    gap: 16,
    paddingTop: 8,
  },
  skeletonCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  skeletonImage: {
    height: 180,
  },
  skeletonBody: {
    padding: 16,
    gap: 10,
  },
  skeletonLine: {
    height: 14,
    borderRadius: 8,
    width: '100%',
  },
  skeletonLineShort: {
    height: 14,
    borderRadius: 8,
    width: '70%',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#0f172a',
  },
  clearText: {
    fontWeight: '600',
    fontSize: 12,
  },
  stateContainer: {
    paddingTop: 48,
    alignItems: 'center',
    gap: 12,
  },
  footer: {
    paddingVertical: 16,
  },
  stateText: {
    fontSize: 16,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#0f172a',
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
