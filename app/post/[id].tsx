import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import RenderHTML from 'react-native-render-html';

import { Text, View, useThemeColor } from '@/components/Themed';
import { formatDate } from '@/lib/date';
import { getDeviceLanguage, t } from '@/lib/i18n';
import { useSettings } from '@/lib/settings';
import { fetchPostById } from '@/lib/wordpress';
import type { Post } from '@/types/wordpress';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const postId = useMemo(() => (id ? Number(id) : NaN), [id]);
  const language = getDeviceLanguage();
  const { width } = useWindowDimensions();
  const { fontScale } = useSettings();
  const textColor = useThemeColor({}, 'text');
  const mutedColor = useThemeColor({}, 'muted');
  const borderColor = useThemeColor({}, 'border');

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const normalizedHtml = useMemo(() => {
    if (!post?.content) {
      return '';
    }
    return post.content
      .replace(/data-src=/g, 'src=')
      .replace(/data-lazy-src=/g, 'src=')
      .replace(/data-original=/g, 'src=');
  }, [post?.content]);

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
          {post.featuredMediaUrl ? (
            <View>
              <Image source={{ uri: post.featuredMediaUrl }} style={styles.heroImage} />
              {post.featuredMediaCaption || post.featuredMediaAlt ? (
                <Text style={[styles.imageCaption, { color: mutedColor }]}>
                  {post.featuredMediaCaption ?? post.featuredMediaAlt}
                </Text>
              ) : null}
            </View>
          ) : null}
          <Text style={[styles.title, { fontSize: 24 * fontScale }]}>{post.title}</Text>
          <View style={[styles.metaRow, { borderColor }]}>
            {post.authorName ? (
              <Text style={[styles.metaText, { color: mutedColor }]}>
                {t('byline', language, { name: post.authorName })}
              </Text>
            ) : null}
            <Text style={[styles.metaText, { color: mutedColor }]}>
              {formatDate(post.date, language)}
            </Text>
          </View>
          <RenderHTML
            contentWidth={width - 32}
            source={{ html: normalizedHtml, baseUrl: 'https://infosalmon.cl' }}
            baseStyle={{ color: textColor, fontSize: 16 * fontScale, lineHeight: 24 * fontScale }}
            tagsStyles={{
              p: { marginBottom: 12 },
              h1: { fontSize: 28 * fontScale, marginBottom: 12 },
              h2: { fontSize: 24 * fontScale, marginBottom: 12 },
              h3: { fontSize: 20 * fontScale, marginBottom: 10 },
              ul: { marginBottom: 12, paddingLeft: 18 },
              ol: { marginBottom: 12, paddingLeft: 18 },
              li: { marginBottom: 6 },
              figure: { marginBottom: 12 },
              figcaption: { fontSize: 12 * fontScale, color: mutedColor, marginTop: 6 },
              blockquote: {
                borderLeftWidth: 3,
                borderLeftColor: mutedColor,
                paddingLeft: 12,
                marginBottom: 12,
                opacity: 0.9,
              },
              img: { marginVertical: 12, borderRadius: 12 },
            }}
            renderersProps={{
              img: {
                enableExperimentalPercentWidth: true,
              },
            }}
          />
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
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
  },
  imageCaption: {
    marginTop: 8,
    fontSize: 12,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
  },
  metaText: {
    fontSize: 13,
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
