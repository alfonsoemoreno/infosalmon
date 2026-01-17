import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import PostCard from '@/components/posts/PostCard';
import { Text, View } from '@/components/Themed';
import { getDeviceLanguage, t } from '@/lib/i18n';
import { fetchPosts } from '@/lib/wordpress';
import type { Post } from '@/types/wordpress';

export default function TabOneScreen() {
  const router = useRouter();
  const language = getDeviceLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);

  const loadPosts = async (isRefresh = false) => {
    setHasError(false);
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const data = await fetchPosts({ language });
      setPosts(data);
    } catch (error) {
      setHasError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePress = (post: Post) => {
    router.push(`/post/${post.id}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <PostCard post={item} onPress={handlePress} />}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={() => loadPosts(true)}
        ListHeaderComponent={<Text style={styles.sectionTitle}>{t('latestPosts', language)}</Text>}
        ListEmptyComponent={
          loading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="large" />
              <Text style={styles.stateText}>{t('loading', language)}</Text>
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
              <Text style={styles.stateText}>{t('noPosts', language)}</Text>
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  stateContainer: {
    paddingTop: 48,
    alignItems: 'center',
    gap: 12,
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
