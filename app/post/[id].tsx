import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import RenderHTML from 'react-native-render-html';

import { Text, View } from '@/components/Themed';
import { getDeviceLanguage, t } from '@/lib/i18n';
import { fetchPostById } from '@/lib/wordpress';
import type { Post } from '@/types/wordpress';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const postId = useMemo(() => (id ? Number(id) : NaN), [id]);
  const language = getDeviceLanguage();
  const { width } = useWindowDimensions();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadPost = async () => {
      setHasError(false);
      setLoading(true);
      try {
        if (!Number.isFinite(postId)) {
          throw new Error('Invalid post id');
        }
        const data = await fetchPostById(postId, language);
        if (isMounted) {
          setPost(data);
        }
      } catch (error) {
        if (isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    loadPost();
    return () => {
      isMounted = false;
    };
  }, [language, postId]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: post?.title ?? t('homeTitle', language) }} />
      {loading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.stateText}>{t('loading', language)}</Text>
        </View>
      ) : hasError || !post ? (
        <View style={styles.stateContainer}>
          <Text style={styles.stateText}>{t('loadError', language)}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{post.title}</Text>
          <RenderHTML contentWidth={width - 32} source={{ html: post.content }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  stateText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
