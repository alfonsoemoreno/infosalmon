import { Image, Pressable, StyleSheet } from 'react-native';

import { Text, View, useThemeColor } from '@/components/Themed';
import { formatDate } from '@/lib/date';
import { getDeviceLanguage, t } from '@/lib/i18n';
import { useSettings } from '@/lib/settings';
import type { Post } from '@/types/wordpress';

type PostCardProps = {
  post: Post;
  onPress: (post: Post) => void;
  onTagPress?: (tag: string) => void;
};

export default function PostCard({ post, onPress, onTagPress }: PostCardProps) {
  const language = getDeviceLanguage();
  const { fontScale } = useSettings();
  const cardColor = useThemeColor({}, 'card');
  const mutedColor = useThemeColor({}, 'muted');
  const tagBackground = useThemeColor({}, 'tagBackground');
  const tagText = useThemeColor({}, 'tagText');

  return (
    <Pressable onPress={() => onPress(post)} style={[styles.container, { backgroundColor: cardColor }]}>
      {post.featuredMediaUrl ? (
        <Image source={{ uri: post.featuredMediaUrl }} style={styles.image} />
      ) : null}
      <View style={styles.body}>
        <Text style={[styles.title, { fontSize: 18 * fontScale }]}>{post.title}</Text>
        <View style={styles.metaRow}>
          {post.authorName ? (
            <Text style={[styles.metaText, { color: mutedColor }]}>
              {t('byline', language, { name: post.authorName })}
            </Text>
          ) : null}
          <Text style={[styles.metaText, { color: mutedColor }]}>{formatDate(post.date, language)}</Text>
        </View>
        {post.excerpt ? (
          <Text style={[styles.excerpt, { color: mutedColor, fontSize: 14 * fontScale }]}>
            {post.excerpt}
          </Text>
        ) : null}
        {post.tagNames.length > 0 ? (
          <View style={styles.tagsRow}>
            {post.tagNames.slice(0, 3).map((tag) => (
              <Pressable
                key={tag}
                onPress={() => onTagPress?.(tag)}
                style={[styles.tagChip, { backgroundColor: tagBackground }]}>
                <Text style={[styles.tagText, { color: tagText }]}>{tag}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },
  body: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metaText: {
    fontSize: 12,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  excerpt: {
    lineHeight: 20,
  },
});
