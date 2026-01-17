import { Image, Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import type { Post } from '@/types/wordpress';

type PostCardProps = {
  post: Post;
  onPress: (post: Post) => void;
};

export default function PostCard({ post, onPress }: PostCardProps) {
  return (
    <Pressable onPress={() => onPress(post)} style={styles.container}>
      {post.featuredMediaUrl ? (
        <Image source={{ uri: post.featuredMediaUrl }} style={styles.image} />
      ) : null}
      <View style={styles.body}>
        <Text style={styles.title}>{post.title}</Text>
        {post.excerpt ? <Text style={styles.excerpt}>{post.excerpt}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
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
    fontSize: 18,
    fontWeight: '600',
  },
  excerpt: {
    color: '#4b5563',
    lineHeight: 20,
  },
});
