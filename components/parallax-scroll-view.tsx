import { ThemedView } from '@/components/themed-view';
import { type PropsWithChildren } from 'react';
import { ScrollView, type ScrollViewProps, StyleSheet } from 'react-native';

export type ParallaxScrollViewProps = PropsWithChildren<{
  headerBackgroundColor?: { light: string; dark: string };
  headerImage?: React.ReactElement;
}> & ScrollViewProps;

export default function ParallaxScrollView({
  children,
  headerBackgroundColor,
  headerImage,
  ...otherProps
}: ParallaxScrollViewProps) {
  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        {...otherProps}>
        {headerImage && (
          <ThemedView style={[styles.header, { backgroundColor: headerBackgroundColor?.light }]}>
            {headerImage}
          </ThemedView>
        )}
        <ThemedView style={styles.content}>{children}</ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  header: {
    height: 250,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 16,
  },
});
